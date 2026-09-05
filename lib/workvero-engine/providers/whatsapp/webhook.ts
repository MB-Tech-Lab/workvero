import type { WorkveroConnectionContext, ProviderWebhookEvent } from '@/lib/workvero-engine/core/types';
import { normalizePhone } from '@/lib/whatsapp/phone-utils';

export async function parseWhatsAppWebhook(
  context: WorkveroConnectionContext,
  change: any
): Promise<ProviderWebhookEvent[]> {
  const events: ProviderWebhookEvent[] = [];
  const value = change?.value;

  if (!value) return events;

  if (value.statuses) {
    for (const status of value.statuses) {
      events.push({
        providerEventId: status.id, // Usually the message id is used for status tracking
        timestamp: new Date(parseInt(status.timestamp) * 1000).toISOString(),
        type: 'status',
        status: {
          messageId: status.id,
          state: status.status as "sent" | "delivered" | "read" | "failed"
        },
        raw: status
      });
    }
  }

  if (value.messages && value.contacts) {
    const accessToken = context.credentials?.accessToken || '';

    for (let i = 0; i < value.messages.length; i++) {
      const message = value.messages[i];
      const contact = value.contacts[i] || value.contacts[0];

      const senderPhone = normalizePhone(message.from);
      const contactName = contact.profile.name;
      const { contentText, mediaUrl, mediaType, interactiveReplyId } = await parseMessageContent(message, accessToken);

      const media = mediaUrl ? [{ url: mediaUrl, type: mediaType || 'unknown' }] : undefined;

      events.push({
        providerEventId: message.id,
        timestamp: new Date(parseInt(message.timestamp) * 1000).toISOString(),
        type: 'message',
        message: {
          id: message.id,
          from: senderPhone,
          senderName: contactName,
          text: contentText || undefined,
          media,
          interactivePayload: interactiveReplyId || undefined,
          replyToMessageId: message.context?.id,
        },
        raw: message
      });
    }
  }

  return events;
}

// Media parsing logic (simplified since mirroring is now disabled at parser level)
// We will return the API proxy URL. The actual mirroring can be re-integrated in webhook processor if needed,
// but proxy works for now as it did before.
async function parseMessageContent(
  message: any,
  accessToken: string
): Promise<{
  contentText: string | null
  mediaUrl: string | null
  mediaType: string | null
  interactiveReplyId: string | null
}> {
  const verifyAndBuildUrl = async (mediaId: string): Promise<string | null> => {
    return `/api/whatsapp/media/${mediaId}`;
  };

  const empty = { contentText: null, mediaUrl: null, mediaType: null, interactiveReplyId: null };

  switch (message.type) {
    case 'text':
      return { ...empty, contentText: message.text?.body || null };
    case 'image':
      if (message.image?.id) return { ...empty, contentText: message.image.caption || null, mediaUrl: await verifyAndBuildUrl(message.image.id), mediaType: message.image.mime_type };
      return empty;
    case 'video':
      if (message.video?.id) return { ...empty, contentText: message.video.caption || null, mediaUrl: await verifyAndBuildUrl(message.video.id), mediaType: message.video.mime_type };
      return empty;
    case 'document':
      if (message.document?.id) return { ...empty, contentText: message.document.caption || message.document.filename || null, mediaUrl: await verifyAndBuildUrl(message.document.id), mediaType: message.document.mime_type };
      return empty;
    case 'audio':
      if (message.audio?.id) return { ...empty, mediaUrl: await verifyAndBuildUrl(message.audio.id), mediaType: message.audio.mime_type };
      return empty;
    case 'sticker':
      if (message.sticker?.id) return { ...empty, mediaUrl: await verifyAndBuildUrl(message.sticker.id), mediaType: message.sticker.mime_type };
      return empty;
    case 'location':
      if (message.location) return { ...empty, contentText: [message.location.name, message.location.address, `${message.location.latitude},${message.location.longitude}`].filter(Boolean).join(' - ') };
      return empty;
    case 'reaction':
      return { ...empty, contentText: message.reaction?.emoji || null };
    case 'interactive': {
      const reply = message.interactive?.button_reply ?? message.interactive?.list_reply;
      if (reply?.id) return { ...empty, contentText: reply.title || reply.id, interactiveReplyId: reply.id };
      return { ...empty, contentText: '[Interactive reply]' };
    }
    case 'button': {
      const payload = message.button?.payload || null;
      const label = message.button?.text || null;
      return { ...empty, contentText: label || payload, interactiveReplyId: payload || label };
    }
    default:
      return { ...empty, contentText: `[Unsupported message type: ${message.type}]` };
  }
}
