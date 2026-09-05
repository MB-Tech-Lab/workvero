import type { WorkveroConnectionContext, ProviderWebhookEvent } from "../../../core/types";

export async function parseInstagramWebhook(
  context: WorkveroConnectionContext,
  body: any
): Promise<ProviderWebhookEvent[]> {
  const events: ProviderWebhookEvent[] = [];

  if (body.object !== "instagram" || !body.entry) {
    return events;
  }

  for (const entry of body.entry) {
    if (entry.messaging) {
      for (const event of entry.messaging) {
        if (event.message) {
          const senderId = event.sender?.id;
          const message = event.message;

          if (!senderId || !message) continue;

          const timestamp = new Date(event.timestamp).toISOString();
          const messageId = message.mid;
          const text = message.text;
          let mediaUrl = null;
          let mediaType = "text";

          if (message.attachments && message.attachments.length > 0) {
            const attachment = message.attachments[0];
            mediaType = attachment.type;
            mediaUrl = attachment.payload?.url || null;
          }

          const media = mediaUrl ? [{ url: mediaUrl, type: mediaType }] : undefined;

          events.push({
            providerEventId: messageId,
            timestamp,
            type: 'message',
            message: {
              id: messageId,
              from: senderId,
              senderName: "Instagram User", // Fetch via Meta API later if possible
              text: text || undefined,
              media
            },
            raw: event
          });
        }
      }
    }

    if (entry.changes) {
      for (const change of entry.changes) {
        if (change.field === "comments") {
          // Parse comments into ProviderWebhookEvent if supported in the future
          events.push({
            providerEventId: change.value?.comment_id || String(Date.now()),
            timestamp: new Date().toISOString(),
            type: 'other',
            raw: change.value
          });
        }
      }
    }
  }

  return events;
}
