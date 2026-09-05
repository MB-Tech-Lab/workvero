import { ProviderAdapter } from "./provider";
import { WorkveroConnectionContext } from "./types";
import { WhatsAppProvider } from "../providers/whatsapp/provider";
import { InstagramProvider } from "../providers/meta/instagram/provider";
import { FacebookProvider } from "../providers/meta/facebook/provider";
import { TelegramProvider } from "../providers/telegram/provider";

export class ProviderResolver {
  private providers: Map<string, ProviderAdapter> = new Map();

  constructor() {
    // Register built-in providers
    this.register(new WhatsAppProvider());
    this.register(new InstagramProvider());
    this.register(new FacebookProvider());
    this.register(new TelegramProvider());
  }

  private register(adapter: ProviderAdapter) {
    this.providers.set(adapter.providerName, adapter);
  }

  public resolve(context: WorkveroConnectionContext, platform?: string): ProviderAdapter {
    // IMPORTANT: Context MUST contain workspaceId to prevent cross-tenant issues.
    if (!context.workspaceId) {
      throw new Error("Provider resolution failed: workspaceId is required in connection context to ensure tenant isolation.");
    }

    const targetProvider = platform || context.provider;

    if (targetProvider === 'whatsapp' || targetProvider === 'meta_whatsapp') {
      return this.providers.get('whatsapp')!;
    }
    if (targetProvider === 'instagram' || targetProvider === 'meta_instagram') {
      return this.providers.get('instagram')!;
    }
    if (targetProvider === 'facebook' || targetProvider === 'meta_facebook') {
      return this.providers.get('facebook')!;
    }
    if (targetProvider === 'telegram') {
      return this.providers.get('telegram')!;
    }

    throw new Error(`Provider resolution failed: Unsupported provider '${targetProvider}'`);
  }
}
