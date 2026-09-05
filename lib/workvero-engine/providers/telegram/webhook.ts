import type { WorkveroConnectionContext, ProviderWebhookEvent } from '../../core/types';

export async function parseTelegramWebhook(
  context: WorkveroConnectionContext,
  update: any
): Promise<ProviderWebhookEvent[]> {
  const events: ProviderWebhookEvent[] = [];

  if (!update.message) {
    return events;
  }

  const message = update.message;
  const senderId = String(message.from?.id);
  const text = message.text;
  let mediaUrl = null;
  let mediaType = "text";

  if (message.photo && message.photo.length > 0) {
    mediaType = "image";
    mediaUrl = message.photo[message.photo.length - 1].file_id;
  } else if (message.video) {
    mediaType = "video";
    mediaUrl = message.video.file_id;
  } else if (message.audio) {
    mediaType = "audio";
    mediaUrl = message.audio.file_id;
  } else if (message.document) {
    mediaType = "file";
    mediaUrl = message.document.file_id;
  }

  const actualText = text || message.caption || null;
  const contactName = message.from?.first_name
    ? `${message.from.first_name} ${message.from.last_name || ""}`.trim()
    : message.from?.username || "Telegram User";

  const messageId = String(message.message_id);
  const timestamp = new Date(message.date * 1000).toISOString();

  const media = mediaUrl ? [{ url: mediaUrl, type: mediaType }] : undefined;

  events.push({
    providerEventId: messageId,
    timestamp,
    type: 'message',
    message: {
      id: messageId,
      from: senderId,
      senderName: contactName,
      text: actualText || undefined,
      media
    },
    raw: message
  });

  return events;
}
