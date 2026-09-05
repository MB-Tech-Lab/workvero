import { createServiceClient } from '@/lib/supabase/server';
import { upsertContactForSender } from '@/lib/inbox-sync';
import { matchTrigger } from '@/lib/flow-engine/trigger-matcher';
import { executeFlow } from '@/lib/flow-engine/engine';
import { WorkveroConnectionContext, ProviderWebhookEvent } from './types';

export async function processIncomingWebhookEvent(
  context: WorkveroConnectionContext,
  event: ProviderWebhookEvent
): Promise<void> {
  if (event.type === 'status' && event.status) {
    await handleStatusEvent(context, event);
  } else if (event.type === 'message' && event.message) {
    await handleMessageEvent(context, event);
  } else if (event.type === 'template_update') {
    // Handled previously or mapped differently if needed
  }
}

async function handleStatusEvent(context: WorkveroConnectionContext, event: ProviderWebhookEvent) {
  const status = event.status!;

  // 1) Update messages table
  const { error: msgErr } = await (await createServiceClient())
    .from('messages')
    .update({ status: status.state as any })
    .eq('platform_message_id', status.messageId);

  if (msgErr) {
    console.error('Error updating message status:', msgErr);
  }

  // 2) Update broadcast_recipients (if it was a WhatsApp/Meta broadcast)
  const tsIso = event.timestamp || new Date().toISOString();

  const { data: recipient, error: recFetchErr } = await (await createServiceClient())
    .from('broadcast_recipients')
    .select('id, status')
    .eq('whatsapp_message_id', status.messageId)
    .maybeSingle();

  if (recFetchErr) {
    console.error('Error fetching broadcast recipient:', recFetchErr);
  } else if (recipient && isValidStatusTransition(recipient.status, status.state)) {
    const update: Record<string, unknown> = { status: status.state };
    if (status.state === 'sent' && !('sent_at' in update)) update.sent_at = tsIso;
    if (status.state === 'delivered') update.delivered_at = tsIso;
    if (status.state === 'read') update.read_at = tsIso;

    const { error: recUpdateErr } = await (await createServiceClient())
      .from('broadcast_recipients')
      .update(update)
      .eq('id', recipient.id);

    if (recUpdateErr) {
      console.error('Error updating broadcast recipient status:', recUpdateErr);
    }
  }
}

async function handleMessageEvent(context: WorkveroConnectionContext, event: ProviderWebhookEvent) {
  const message = event.message!;
  const supabase = await createServiceClient();

  const channelId = context.connectionId;
  const workspaceId = context.workspaceId;

  if (!channelId || !workspaceId) {
    console.error('[webhook-processor] Missing channelId or workspaceId in context', context);
    return;
  }

  // 1) Upsert Contact
  const contactOutcome = await upsertContactForSender({
    supabase,
    channel: { id: channelId, workspace_id: workspaceId },
    senderId: message.from,
    senderName: message.senderName || message.from,
    senderPicture: message.senderPicture || null,
    interactionAt: event.timestamp || new Date().toISOString(),
  });

  if (!contactOutcome) return;
  const contactId = contactOutcome.contactId;

  // Platform mapping based on provider context
  let platform: any = 'meta_whatsapp'; // Default
  if (context.provider === 'telegram') {
    platform = 'telegram';
  } else if (context.provider === 'instagram') {
    platform = 'instagram'; // Wait, let's just make it any to avoid strict DB types
  } else if (context.provider === 'facebook') {
    platform = 'facebook';
  }

  // 2) Upsert Conversation
  const { data: conversation } = await supabase
    .from('conversations')
    .upsert({
      workspace_id: workspaceId,
      channel_id: channelId,
      contact_id: contactId,
      platform,
      status: 'open',
      last_message_at: event.timestamp || new Date().toISOString(),
      unread_count: 1,
    }, { onConflict: 'channel_id,contact_id' })
    .select('*')
    .single();

  if (!conversation) return;

  // 3) Resolve replyToMessageId if present
  let replyToInternalId = null;
  if (message.replyToMessageId) {
    const { data, error } = await supabase
      .from('messages')
      .select('id')
      .eq('platform_message_id', message.replyToMessageId)
      .eq('conversation_id', conversation.id)
      .maybeSingle();

    if (data) {
      replyToInternalId = data.id;
    }
  }

  // Determine if it is the first inbound message before insert
  const { count: priorCustomerMsgCount } = await supabase
    .from('messages')
    .select('id', { count: 'exact', head: true })
    .eq('conversation_id', conversation.id)
    .eq('sender_type', 'customer');

  const isFirstInboundMessage = (priorCustomerMsgCount ?? 0) === 0;

  // Extract primary attachment/content type
  let primaryAttachment = null;
  let contentType = 'text';
  if (message.media && message.media.length > 0) {
    primaryAttachment = message.media[0];
    contentType = primaryAttachment.type || 'image'; // simplistic mapping
  }

  if (message.interactivePayload) {
    contentType = 'interactive';
  }

  // 4) Idempotent Insert Message
  const { data: insertedRows, error: msgError } = await supabase
    .from('messages')
    .upsert(
      {
        conversation_id: conversation.id,
        direction: 'inbound',
        text: message.text || null,
        attachments: primaryAttachment ? [primaryAttachment] : null,
        platform_message_id: message.id,
        status: 'delivered',
        created_at: event.timestamp || new Date().toISOString(),
        postback_payload: message.interactivePayload,
      },
      { onConflict: 'platform_message_id', ignoreDuplicates: true }
    )
    .select('id');

  if (msgError) {
    console.error('Error inserting message:', msgError);
    return;
  }

  if (!insertedRows || insertedRows.length === 0) {
    console.info('[webhook-processor] duplicate inbound message ignored (idempotent replay):', message.id);
    return;
  }

  // 5) Bump conversation on inbound (RPC)
  const { error: convError } = await supabase.rpc(
    'bump_conversation_on_inbound',
    {
      p_conversation_id: conversation.id,
      p_last_message_text: message.text || `[${contentType}]`,
    }
  );

  if (convError) {
    console.error('Error updating conversation via RPC:', convError);
  }

  // 6) Flow Engine Dispatch
  const incomingMessage = {
    text: message.text || undefined,
    postbackPayload: message.interactivePayload || undefined,
    quickReplyPayload: undefined,
    sender: {
      id: message.from,
      name: message.senderName || message.from,
    },
  };

  const trigger = await matchTrigger(supabase, {
    channelId: channelId,
    workspaceId: workspaceId,
    conversationId: conversation.id,
    message: incomingMessage,
    isFirstMessage: isFirstInboundMessage,
  });

  if (trigger) {
    try {
      await executeFlow(supabase, {
        triggerId: trigger.id,
        flowId: trigger.flow_id,
        channelId: channelId,
        contactId: contactId,
        conversationId: conversation.id,
        workspaceId: workspaceId,
        incomingMessage,
      });
    } catch (err) {
      console.error("Flow execution error:", err);
    }
  }
}

// Helpers
const RECIPIENT_STATUS_LADDER = [
  'pending',
  'sent',
  'delivered',
  'read',
  'replied',
] as const;

function ladderLevel(s: string): number {
  const idx = (RECIPIENT_STATUS_LADDER as readonly string[]).indexOf(s);
  return idx < 0 ? -1 : idx;
}

function isValidStatusTransition(current: string, incoming: string): boolean {
  if (incoming === 'failed') {
    return current === 'pending' || current === 'sent';
  }
  if (current === 'failed') {
    return false;
  }
  const ci = ladderLevel(current);
  const ii = ladderLevel(incoming);
  if (ii < 0) return false;
  if (ci < 0) return true;
  return ii > ci;
}
