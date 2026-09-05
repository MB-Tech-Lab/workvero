import { ProviderAdapter } from "../../core/provider";
import {
  WorkveroConnectionContext,
  WorkveroMessage,
  WorkveroProviderAccount,
  WorkveroProfile,
  WorkveroConversation,
  WorkveroPaginatedResult
} from "../../core/types";
import { ProviderError, UnsupportedCapabilityError } from "../../core/errors";
import { createServiceClient } from "@/lib/supabase/server";
import { sendMessageToConversation, SendMessageError } from "@/lib/whatsapp/send-message";

export class WhatsAppProvider implements ProviderAdapter {
  public providerName = "whatsapp";

  async getConnectUrl(context: WorkveroConnectionContext, platform: string, redirectUrl: string): Promise<string> {
    throw new UnsupportedCapabilityError("getConnectUrl", this.providerName);
  }

  async createProfile(context: WorkveroConnectionContext, name: string): Promise<WorkveroProfile> {
    throw new UnsupportedCapabilityError("createProfile", this.providerName);
  }

  async listAccounts(context: WorkveroConnectionContext): Promise<WorkveroProviderAccount[]> {
    const supabase = await createServiceClient();

    // We fetch from whatsapp_config for this workspace.
    // In native WhatsApp, the account is bound to the workspace directly.
    const { data: configs, error } = await supabase
      .from("whatsapp_config")
      .select("*")
      .eq("workspace_id", context.workspaceId);

    if (error) {
      throw new ProviderError("Failed to list WhatsApp accounts", "DB_ERROR");
    }

    return (configs || []).map(c => ({
      id: c.id,
      name: c.phone_number_id, // We use phone_number_id as a fallback name if needed
      platform: "meta_whatsapp",
      status: "active",
      metadata: {
        waba_id: c.waba_id,
        phone_number_id: c.phone_number_id
      }
    }));
  }

  async deleteAccount(context: WorkveroConnectionContext, accountId: string): Promise<void> {
    throw new UnsupportedCapabilityError("deleteAccount", this.providerName);
  }

  async sendMessage(
    context: WorkveroConnectionContext,
    accountId: string,
    conversationId: string,
    message: string,
    options?: any
  ): Promise<{ messageId: string }> {
    try {
      const supabase = await createServiceClient();

      const params: any = {
        conversationId,
        messageType: options?.messageType || 'text',
        contentText: message || null,
        mediaUrl: options?.mediaUrl || null,
        filename: options?.filename || null,
        templateName: options?.templateName || null,
        templateLanguage: options?.templateLanguage || null,
        templateParams: options?.templateParams || null,
        templateMessageParams: options?.templateMessageParams || null,
        interactivePayload: options?.interactivePayload || null,
        replyToMessageId: options?.replyToMessageId || null,
      };

      const result = await sendMessageToConversation(supabase, context.workspaceId, params);
      return { messageId: result.messageId };
    } catch (err: any) {
      if (err instanceof SendMessageError) {
        throw new ProviderError(err.message, err.code);
      }
      throw new ProviderError(err.message || "Failed to send message", "WHATSAPP_SEND_ERROR");
    }
  }

  async getMessages(context: WorkveroConnectionContext, accountId: string, conversationId: string): Promise<WorkveroMessage[]> {
    throw new UnsupportedCapabilityError("getMessages", this.providerName);
  }

  async getConversations(context: WorkveroConnectionContext, accountId: string, limit?: number, cursor?: string): Promise<WorkveroPaginatedResult<WorkveroConversation>> {
    throw new UnsupportedCapabilityError("getConversations", this.providerName);
  }

  async sendPrivateReplyToComment(context: WorkveroConnectionContext, accountId: string, commentId: string, message: string): Promise<{ success: boolean }> {
    throw new UnsupportedCapabilityError("sendPrivateReplyToComment", this.providerName);
  }

  async replyToPost(context: WorkveroConnectionContext, accountId: string, postId: string, message: string, commentId?: string): Promise<{ success: boolean }> {
    throw new UnsupportedCapabilityError("replyToPost", this.providerName);
  }

  async registerWebhook(context: WorkveroConnectionContext, endpoint: string, secret: string, events: string[]): Promise<void> {
    throw new UnsupportedCapabilityError("registerWebhook", this.providerName);
  }

  async parseWebhookEvent(context: WorkveroConnectionContext, event: any): Promise<any[]> {
    const { parseWhatsAppWebhook } = await import('./webhook');
    return parseWhatsAppWebhook(context, event);
  }
}
