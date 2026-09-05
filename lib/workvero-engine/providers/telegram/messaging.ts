import { SupabaseClient } from "@supabase/supabase-js";
import { getTelegramCredentials } from "../../core/credentials";
import { ProviderError } from "../../core/errors";
import { WorkveroConnectionContext } from "../../core/types";

export class TelegramMessagingError extends Error {
  readonly code: string;
  readonly status: number;
  constructor(code: string, message: string, status: number) {
    super(message);
    this.name = "TelegramMessagingError";
    this.code = code;
    this.status = status;
  }
}

/**
 * Send a Telegram Message.
 */
export async function sendTelegramMessage(
  supabase: SupabaseClient,
  context: WorkveroConnectionContext,
  channelId: string,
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
    throw new TelegramMessagingError("not_found", "Conversation not found", 404);
  }

  // Find the platform_sender_id in contact_channels
  const { data: contactChannel } = await supabase
    .from("contact_channels")
    .select("platform_sender_id")
    .eq("contact_id", conversation.contact_id)
    .eq("channel_id", channelId)
    .single();

  if (!contactChannel?.platform_sender_id) {
    throw new TelegramMessagingError("bad_request", "Contact Telegram ID not found", 400);
  }

  const chatId = contactChannel.platform_sender_id;

  // 2. Fetch credentials
  const credentials = await getTelegramCredentials(channelId, context.workspaceId);
  if (!credentials || !credentials.botToken) {
    throw new TelegramMessagingError(
      "telegram_not_configured",
      "Telegram not configured properly.",
      400
    );
  }

  // 3. Build Payload
  let endpoint = "sendMessage";
  const payload: any = {
    chat_id: chatId,
  };

  if (options?.attachmentUrl) {
    const type = options.attachmentType || "image";
    if (type === "image") {
      endpoint = "sendPhoto";
      payload.photo = options.attachmentUrl;
      if (text) payload.caption = text;
    } else if (type === "video") {
      endpoint = "sendVideo";
      payload.video = options.attachmentUrl;
      if (text) payload.caption = text;
    } else if (type === "audio") {
      endpoint = "sendAudio";
      payload.audio = options.attachmentUrl;
      if (text) payload.caption = text;
    } else {
      endpoint = "sendDocument";
      payload.document = options.attachmentUrl;
      if (text) payload.caption = text;
    }
  } else {
    payload.text = text;
  }

  // 4. Send via Telegram Bot API
  try {
    const res = await fetch(`https://api.telegram.org/bot${credentials.botToken}/${endpoint}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const data = await res.json();
    if (!data.ok) {
      console.error("[telegram] API Error:", data);
      throw new TelegramMessagingError("api_error", data.description || "Telegram API Error", res.status);
    }

    const platformMessageId = String(data.result.message_id);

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
        platform_message_id: platformMessageId,
        status: "sent",
      })
      .select()
      .single();

    if (msgError) {
      console.error("[telegram] Error inserting sent message:", msgError);
      throw new TelegramMessagingError("db_error", "Failed to save message to DB", 500);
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
    if (err instanceof TelegramMessagingError) throw err;
    throw new ProviderError(err.message || "Telegram API error", "TELEGRAM_API_ERROR");
  }
}
