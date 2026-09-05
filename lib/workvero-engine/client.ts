import { ProviderResolver } from "./core/resolver";
import { WorkveroConnectionContext } from "./core/types";
import { UnsupportedCapabilityError } from "./core/errors";

export class WorkveroEngine {
  public resolver: ProviderResolver;

  constructor() {
    this.resolver = new ProviderResolver();
  }

  public connections = {
    getConnectUrl: async (context: WorkveroConnectionContext, platform: string, redirectUrl: string) => {
      const provider = this.resolver.resolve(context, platform);
      if (!provider.getConnectUrl) throw new UnsupportedCapabilityError("getConnectUrl", provider.providerName);
      return provider.getConnectUrl(context, platform, redirectUrl);
    }
  };

  public profiles = {
    createProfile: async (context: WorkveroConnectionContext, name: string) => {
      const provider = this.resolver.resolve(context);
      if (!provider.createProfile) throw new UnsupportedCapabilityError("createProfile", provider.providerName);
      return provider.createProfile(context, name);
    }
  };

  public accounts = {
    listAccounts: async (context: WorkveroConnectionContext) => {
      const provider = this.resolver.resolve(context);
      if (!provider.listAccounts) throw new UnsupportedCapabilityError("listAccounts", provider.providerName);
      return provider.listAccounts(context);
    },
    deleteAccount: async (context: WorkveroConnectionContext, accountId: string) => {
      const provider = this.resolver.resolve(context);
      if (!provider.deleteAccount) throw new UnsupportedCapabilityError("deleteAccount", provider.providerName);
      return provider.deleteAccount(context, accountId);
    }
  };

  public messaging = {
    sendInboxMessage: async (context: WorkveroConnectionContext, accountId: string, conversationId: string, message: string, options?: any) => {
      const provider = this.resolver.resolve(context);
      if (!provider.sendMessage) throw new UnsupportedCapabilityError("sendMessage", provider.providerName);
      return provider.sendMessage(context, accountId, conversationId, message, options);
    },
    getInboxConversationMessages: async (context: WorkveroConnectionContext, accountId: string, conversationId: string) => {
      const provider = this.resolver.resolve(context);
      if (!provider.getMessages) throw new UnsupportedCapabilityError("getMessages", provider.providerName);
      return provider.getMessages(context, accountId, conversationId);
    },
    listInboxConversations: async (context: WorkveroConnectionContext, accountId: string, limit?: number, cursor?: string) => {
      const provider = this.resolver.resolve(context);
      if (!provider.getConversations) throw new UnsupportedCapabilityError("getConversations", provider.providerName);
      return provider.getConversations(context, accountId, limit, cursor);
    }
  };

  public comments = {
    sendPrivateReplyToComment: async (context: WorkveroConnectionContext, accountId: string, commentId: string, message: string) => {
      const provider = this.resolver.resolve(context);
      if (!provider.sendPrivateReplyToComment) throw new UnsupportedCapabilityError("sendPrivateReplyToComment", provider.providerName);
      return provider.sendPrivateReplyToComment(context, accountId, commentId, message);
    },
    replyToPost: async (context: WorkveroConnectionContext, accountId: string, postId: string, message: string, commentId?: string) => {
      const provider = this.resolver.resolve(context);
      if (!provider.replyToPost) throw new UnsupportedCapabilityError("replyToPost", provider.providerName);
      return provider.replyToPost(context, accountId, postId, message, commentId);
    }
  };

  public webhooks = {
    ensureWebhookRegistered: async (context: WorkveroConnectionContext, endpoint: string, secret: string, events: string[]) => {
      const provider = this.resolver.resolve(context);
      if (!provider.registerWebhook) throw new UnsupportedCapabilityError("registerWebhook", provider.providerName);
      return provider.registerWebhook(context, endpoint, secret, events);
    },
    parseAndProcessWebhook: async (context: WorkveroConnectionContext, event: any) => {
      const provider = this.resolver.resolve(context);
      if (!provider.parseWebhookEvent) throw new UnsupportedCapabilityError("parseWebhookEvent", provider.providerName);
      const parsedEvents = await provider.parseWebhookEvent(context, event);
      if (parsedEvents && parsedEvents.length > 0) {
        const { processIncomingWebhookEvent } = await import('./core/webhook-processor');
        for (const e of parsedEvents) {
          await processIncomingWebhookEvent(context, e);
        }
      }
    }
  }
}

export function createWorkveroEngine(): WorkveroEngine {
  return new WorkveroEngine();
}
