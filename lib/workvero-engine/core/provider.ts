import { WorkveroConnectionContext, WorkveroProviderAccount, WorkveroProfile, WorkveroMessage, WorkveroConversation, WorkveroPaginatedResult, ProviderWebhookEvent } from "./types";

export interface ProviderAdapter {
  providerName: string;

  // Connection / Accounts
  getConnectUrl?(context: WorkveroConnectionContext, platform: string, redirectUrl: string): Promise<string>;
  createProfile?(context: WorkveroConnectionContext, name: string): Promise<WorkveroProfile>;
  listAccounts?(context: WorkveroConnectionContext): Promise<WorkveroProviderAccount[]>;
  deleteAccount?(context: WorkveroConnectionContext, accountId: string): Promise<void>;

  // Messaging
  sendMessage?(context: WorkveroConnectionContext, accountId: string, conversationId: string, message: string, options?: any): Promise<{ messageId: string }>;
  getMessages?(context: WorkveroConnectionContext, accountId: string, conversationId: string): Promise<WorkveroMessage[]>;
  getConversations?(context: WorkveroConnectionContext, accountId: string, limit?: number, cursor?: string): Promise<WorkveroPaginatedResult<WorkveroConversation>>;

  // Comments
  sendPrivateReplyToComment?(context: WorkveroConnectionContext, accountId: string, commentId: string, message: string): Promise<{ success: boolean }>;
  replyToPost?(context: WorkveroConnectionContext, accountId: string, postId: string, message: string, commentId?: string): Promise<{ success: boolean }>;

  // Webhooks
  registerWebhook?(context: WorkveroConnectionContext, endpoint: string, secret: string, events: string[]): Promise<void>;
  parseWebhookEvent?(context: WorkveroConnectionContext, event: any): Promise<ProviderWebhookEvent[]>;
}
