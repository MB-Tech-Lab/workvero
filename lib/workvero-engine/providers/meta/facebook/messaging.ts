import { SupabaseClient } from "@supabase/supabase-js";
import { getFacebookCredentials } from "../../../core/credentials";
import { MetaGraphClient } from "../client";
import { ProviderError } from "../../../core/errors";
import { WorkveroConnectionContext } from "../../../core/types";

export class FacebookMessagingError extends Error {
  readonly code: string;
  readonly status: number;
  constructor(code: string, message: string, status: number) {
    super(message);
    this.name = "FacebookMessagingError";
    this.code = code;
    this.status = status;
  }
}

/**
 * Send an Facebook Direct Message.
 */
export async function sendFacebookMessage(
  supabase: SupabaseClient,
  context: WorkveroConnectionContext,
  channelId: string, // accountId maps to channelId in Workvero Engine for now
  conversationId: string,
  text: string,
  options?: any
): Promise<{ messageId: string }> {
  // 1. Fetch conversation to get recipient ID (platform_sender_id)
  const { data: conversation, error: convError } = await supabase
    .from("conversations")
    .select("*, contact:contacts(*)")
    .eq("id", conversationId)
    .eq("workspace_id", context.workspaceId)
    .single();

  if (convError || !conversation) {
    throw new FacebookMessagingError("not_found", "Conversation not found", 404);
  }

  // Find the platform_sender_id in contact_channels
  const { data: contactChannel } = await supabase
    .from("contact_channels")
    .select("platform_sender_id")
    .eq("contact_id", conversation.contact_id)
    .eq("channel_id", channelId)
    .single();

  if (!contactChannel?.platform_sender_id) {
    throw new FacebookMessagingError("bad_request", "Contact Facebook ID not found", 400);
  }

  const recipientId = contactChannel.platform_sender_id;

  // 2. Fetch credentials
  const credentials = await getFacebookCredentials(channelId, context.workspaceId);
  if (!credentials || !credentials.accessToken) {
    throw new FacebookMessagingError(
      "facebook_not_configured",
      "Facebook not configured properly.",
      400
    );
  }

  const client = new MetaGraphClient({ accessToken: credentials.accessToken });

  // 3. Build payload
  const payload: any = {
    recipient: {
      id: recipientId,
    },
    message: {},
  };

  if (options?.attachmentUrl) {
    payload.message.attachment = {
      type: options.attachmentType || "image",
      payload: {
        url: options.attachmentUrl,
      },
    };
  } else if (text) {
    payload.message.text = text;
  }

  // 4. Send via Meta API
  try {
    const result = await client.post<{ message_id: string }>(
      `/${credentials.pageId}/messages`,
      payload
    );

    // 5. Save message in DB
    const { data: messageRecord, error: msgError } = await supabase
      .from("messages")
      .insert({
        conversation_id: conversationId,
        direction: "outbound",
        text: text || null,
        attachments: options?.attachmentUrl
          ? [{ type: options.attachmentType || "image", url: options.attachmentUrl }]
          : null,
        platform_message_id: result.message_id,
        status: "sent",
      })
      .select()
      .single();

    if (msgError) {
      console.error("[facebook] Error inserting sent message:", msgError);
      throw new FacebookMessagingError("db_error", "Failed to save message to DB", 500);
    }

    // Update conversation preview
    await supabase
      .from("conversations")
      .update({
        last_message_preview: text || `[${options?.attachmentType || "media"}]`,
        last_message_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      })
      .eq("id", conversationId);

    return { messageId: messageRecord.id };
  } catch (err: any) {
    throw new ProviderError(err.message || "Meta API error", err.code || "META_API_ERROR");
  }
}

/**
 * Send a private reply (DM) to a public Facebook comment.
 */
export async function sendFacebookPrivateReplyToComment(
  supabase: SupabaseClient,
  context: WorkveroConnectionContext,
  channelId: string,
  commentId: string,
  text: string
): Promise<{ success: boolean }> {
  const credentials = await getFacebookCredentials(channelId, context.workspaceId);
  if (!credentials || !credentials.accessToken) {
    throw new ProviderError("Facebook not configured properly.", "FACEBOOK_NOT_CONFIGURED");
  }

  const client = new MetaGraphClient({ accessToken: credentials.accessToken });

  const payload = {
    recipient: {
      comment_id: commentId,
    },
    message: {
      text: text,
    },
  };

  try {
    await client.post(`/${credentials.pageId}/messages`, payload);
    return { success: true };
  } catch (err: any) {
    throw new ProviderError(err.message || "Meta API error", err.code || "META_API_ERROR");
  }
}

/**
 * Reply publicly to an Facebook comment.
 */
export async function replyToFacebookPost(
  supabase: SupabaseClient,
  context: WorkveroConnectionContext,
  channelId: string,
  postId: string,
  text: string,
  commentId?: string
): Promise<{ success: boolean; id: string }> {
  const credentials = await getFacebookCredentials(channelId, context.workspaceId);
  if (!credentials || !credentials.accessToken) {
    throw new ProviderError("Facebook not configured properly.", "FACEBOOK_NOT_CONFIGURED");
  }

  const client = new MetaGraphClient({ accessToken: credentials.accessToken });

  const targetId = commentId || postId;
  const payload = {
    message: text,
  };

  try {
    const result = await client.post<{ id: string }>(`/${targetId}/replies`, payload);
    return { success: true, id: result.id };
  } catch (err: any) {
    throw new ProviderError(err.message || "Meta API error", err.code || "META_API_ERROR");
  }
}
