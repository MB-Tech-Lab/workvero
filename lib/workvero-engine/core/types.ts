export interface WorkveroConnectionContext {
  workspaceId: string;
  connectionId?: string; // e.g. channels.id
  provider?: string;     // e.g. 'meta', 'whatsapp', 'meta'
  providerAccountId?: string;

  credentials?: any;
}

export interface WorkveroMessage {
  id: string;
  direction: "inbound" | "outbound";
  text: string | null;
  attachments?: any[] | null;
  platformMessageId?: string | null;
  sentAt: string;
}

export interface WorkveroConversation {
  id: string;
  updatedAt: string;
  participantId?: string;
  participantName?: string;
  participantPicture?: string | null;
  lastMessage?: string;
  status?: "active" | "archived";
  unreadCount?: number | null;
}

export interface WorkveroPaginatedResult<T> {
  data: T[];
  pagination: {
    hasMore: boolean;
    nextCursor?: string;
  };
}

export interface WorkveroProviderAccount {
  id: string;
  name: string;
  username?: string;
  avatarUrl?: string;
  platform: string;
  status: string;
  metadata?: any;
}

export interface WorkveroProfile {
  id: string;
  name: string;
}

export interface ProviderWebhookEvent {
  // Common
  providerEventId: string; // Enforce idempotency (e.g. Meta message ID or entry ID)
  timestamp: string; // ISO 8601 string
  type: "message" | "status" | "template_update" | "other";

  // When type === "message"
  message?: {
    id: string;
    from: string; // Sender identifier (e.g. phone number, IG username)
    senderName?: string;
    senderPicture?: string;
    text?: string;
    media?: Array<{
      url?: string;
      id?: string;
      mimeType?: string;
      type?: string;
      caption?: string;
      filename?: string;
    }>;
    interactivePayload?: any; // E.g. button reply data
    replyToMessageId?: string; // If it's a reply
  };

  // When type === "status"
  status?: {
    messageId: string;
    state: "sent" | "delivered" | "read" | "failed";
  };

  raw?: any; // The original payload (optional, for debugging)
}
