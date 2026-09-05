import { ProviderAdapter } from "../../core/provider";
import {
  WorkveroConnectionContext,
  WorkveroMessage,
  WorkveroProviderAccount,
  WorkveroProfile,
  WorkveroConversation,
  WorkveroPaginatedResult,
} from "../../core/types";
import { ProviderError, UnsupportedCapabilityError } from "../../core/errors";
import { createServiceClient } from "@/lib/supabase/server";
import { sendTelegramMessage, TelegramMessagingError } from "./messaging";

export class TelegramProvider implements ProviderAdapter {
  public providerName = "telegram";

  async getConnectUrl(
    context: WorkveroConnectionContext,
    platform: string,
    redirectUrl: string
  ): Promise<string> {
    throw new UnsupportedCapabilityError("getConnectUrl", this.providerName);
  }

  async createProfile(
    context: WorkveroConnectionContext,
    name: string
  ): Promise<WorkveroProfile> {
    throw new UnsupportedCapabilityError("createProfile", this.providerName);
  }

  async listAccounts(
    context: WorkveroConnectionContext
  ): Promise<WorkveroProviderAccount[]> {
    const supabase = await createServiceClient();

    // Fetch from telegram_config for this workspace.
    const { data: configs, error } = await supabase
      .from("telegram_config")
      .select("*")
      .eq("workspace_id", context.workspaceId);

    if (error) {
      throw new ProviderError("Failed to list Telegram accounts", "DB_ERROR");
    }

    return (configs || []).map((c) => ({
      id: c.channel_id!,
      name: c.username || c.bot_id,
      platform: "telegram",
      status: "active",
      metadata: {
        bot_id: c.bot_id,
        username: c.username,
      },
    }));
  }

  async deleteAccount(
    context: WorkveroConnectionContext,
    accountId: string
  ): Promise<void> {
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
      const result = await sendTelegramMessage(
        supabase,
        context,
        accountId, // maps to channel_id
        conversationId,
        message,
        options
      );
      return { messageId: result.messageId };
    } catch (err: any) {
      if (err instanceof TelegramMessagingError) {
        throw new ProviderError(err.message, err.code);
      }
      throw new ProviderError(err.message || "Failed to send message", "TELEGRAM_SEND_ERROR");
    }
  }

  async getMessages(
    context: WorkveroConnectionContext,
    accountId: string,
    conversationId: string
  ): Promise<WorkveroMessage[]> {
    throw new UnsupportedCapabilityError("getMessages", this.providerName);
  }

  async getConversations(
    context: WorkveroConnectionContext,
    accountId: string,
    limit?: number,
    cursor?: string
  ): Promise<WorkveroPaginatedResult<WorkveroConversation>> {
    throw new UnsupportedCapabilityError("getConversations", this.providerName);
  }

  async registerWebhook(
    context: WorkveroConnectionContext,
    endpoint: string,
    secret: string,
    events: string[]
  ): Promise<void> {
    throw new UnsupportedCapabilityError("registerWebhook", this.providerName);
  }

  async parseWebhookEvent(context: WorkveroConnectionContext, event: any): Promise<any[]> {
    const { parseTelegramWebhook } = await import("./webhook");
    return parseTelegramWebhook(context, event);
  }
}
