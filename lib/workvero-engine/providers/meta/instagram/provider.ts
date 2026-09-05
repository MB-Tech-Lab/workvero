import { ProviderAdapter } from "../../../core/provider";
import {
  WorkveroConnectionContext,
  WorkveroMessage,
  WorkveroProviderAccount,
  WorkveroProfile,
  WorkveroConversation,
  WorkveroPaginatedResult,
} from "../../../core/types";
import { ProviderError, UnsupportedCapabilityError } from "../../../core/errors";
import { createServiceClient } from "@/lib/supabase/server";
import {
  sendInstagramMessage,
  sendInstagramPrivateReplyToComment,
  replyToInstagramPost,
  InstagramMessagingError,
} from "./messaging";

export class InstagramProvider implements ProviderAdapter {
  public providerName = "instagram";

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

    // Fetch from instagram_config for this workspace.
    const { data: configs, error } = await supabase
      .from("instagram_config")
      .select("*")
      .eq("workspace_id", context.workspaceId);

    if (error) {
      throw new ProviderError("Failed to list Instagram accounts", "DB_ERROR");
    }

    return (configs || []).map((c) => ({
      id: c.id,
      name: c.ig_user_id, // Fallback name
      platform: "meta_instagram",
      status: "active",
      metadata: {
        page_id: c.page_id,
        ig_user_id: c.ig_user_id,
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
      const result = await sendInstagramMessage(
        supabase,
        context,
        accountId, // maps to channel_id for now
        conversationId,
        message,
        options
      );
      return { messageId: result.messageId };
    } catch (err: any) {
      if (err instanceof InstagramMessagingError) {
        throw new ProviderError(err.message, err.code);
      }
      throw new ProviderError(err.message || "Failed to send message", "INSTAGRAM_SEND_ERROR");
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

  async sendPrivateReplyToComment(
    context: WorkveroConnectionContext,
    accountId: string,
    commentId: string,
    message: string
  ): Promise<{ success: boolean }> {
    try {
      const supabase = await createServiceClient();
      return await sendInstagramPrivateReplyToComment(
        supabase,
        context,
        accountId,
        commentId,
        message
      );
    } catch (err: any) {
      throw new ProviderError(err.message, err.code || "INSTAGRAM_API_ERROR");
    }
  }

  async replyToPost(
    context: WorkveroConnectionContext,
    accountId: string,
    postId: string,
    message: string,
    commentId?: string
  ): Promise<{ success: boolean }> {
    try {
      const supabase = await createServiceClient();
      return await replyToInstagramPost(
        supabase,
        context,
        accountId,
        postId,
        message,
        commentId
      );
    } catch (err: any) {
      throw new ProviderError(err.message, err.code || "INSTAGRAM_API_ERROR");
    }
  }

  async registerWebhook(
    context: WorkveroConnectionContext,
    endpoint: string,
    secret: string,
    events: string[]
  ): Promise<void> {
    throw new UnsupportedCapabilityError("registerWebhook", this.providerName);
  }

  async parseWebhookEvent(
    context: WorkveroConnectionContext,
    event: any
  ): Promise<any[]> {
    const { parseInstagramWebhook } = await import("./webhook");
    return parseInstagramWebhook(context, event);
  }
}
