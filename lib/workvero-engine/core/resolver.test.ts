/**
 * Phase 14 — Level 1+2: Provider Resolver Tests
 *
 * Verifies:
 * - workspaceId is required (tenant isolation guard)
 * - correct provider adapter is returned for each platform alias
 * - unsupported providers throw a clear error
 * - no Zernio dependency exists in any resolved provider
 */
import { describe, it, expect } from 'vitest';
import { ProviderResolver } from './resolver';
import { WhatsAppProvider } from '../providers/whatsapp/provider';
import { InstagramProvider } from '../providers/meta/instagram/provider';
import { FacebookProvider } from '../providers/meta/facebook/provider';
import { TelegramProvider } from '../providers/telegram/provider';

describe('ProviderResolver', () => {
  const resolver = new ProviderResolver();

  // ── Tenant isolation guard ──────────────────────────────────────────
  describe('tenant isolation', () => {
    it('throws when workspaceId is missing', () => {
      expect(() =>
        resolver.resolve({ workspaceId: '' }, 'whatsapp')
      ).toThrow(/workspaceId is required/);
    });

    it('throws when workspaceId is undefined', () => {
      expect(() =>
        resolver.resolve({ workspaceId: undefined as any }, 'whatsapp')
      ).toThrow(/workspaceId is required/);
    });
  });

  // ── Provider selection ──────────────────────────────────────────────
  describe('provider selection', () => {
    it('resolves "whatsapp" to WhatsAppProvider', () => {
      const p = resolver.resolve({ workspaceId: 'ws-1' }, 'whatsapp');
      expect(p).toBeInstanceOf(WhatsAppProvider);
      expect(p.providerName).toBe('whatsapp');
    });

    it('resolves "meta_whatsapp" alias to WhatsAppProvider', () => {
      const p = resolver.resolve({ workspaceId: 'ws-1' }, 'meta_whatsapp');
      expect(p).toBeInstanceOf(WhatsAppProvider);
    });

    it('resolves "instagram" to InstagramProvider', () => {
      const p = resolver.resolve({ workspaceId: 'ws-1' }, 'instagram');
      expect(p).toBeInstanceOf(InstagramProvider);
      expect(p.providerName).toBe('instagram');
    });

    it('resolves "meta_instagram" alias to InstagramProvider', () => {
      const p = resolver.resolve({ workspaceId: 'ws-1' }, 'meta_instagram');
      expect(p).toBeInstanceOf(InstagramProvider);
    });

    it('resolves "facebook" to FacebookProvider', () => {
      const p = resolver.resolve({ workspaceId: 'ws-1' }, 'facebook');
      expect(p).toBeInstanceOf(FacebookProvider);
      expect(p.providerName).toBe('facebook');
    });

    it('resolves "meta_facebook" alias to FacebookProvider', () => {
      const p = resolver.resolve({ workspaceId: 'ws-1' }, 'meta_facebook');
      expect(p).toBeInstanceOf(FacebookProvider);
    });

    it('resolves "telegram" to TelegramProvider', () => {
      const p = resolver.resolve({ workspaceId: 'ws-1' }, 'telegram');
      expect(p).toBeInstanceOf(TelegramProvider);
      expect(p.providerName).toBe('telegram');
    });

    it('uses context.provider when no explicit platform is passed', () => {
      const p = resolver.resolve({ workspaceId: 'ws-1', provider: 'telegram' });
      expect(p).toBeInstanceOf(TelegramProvider);
    });

    it('throws for unsupported provider "zernio"', () => {
      expect(() =>
        resolver.resolve({ workspaceId: 'ws-1' }, 'zernio')
      ).toThrow(/Unsupported provider/);
    });

    it('throws for unsupported provider "late"', () => {
      expect(() =>
        resolver.resolve({ workspaceId: 'ws-1' }, 'late')
      ).toThrow(/Unsupported provider/);
    });

    it('throws for unknown provider', () => {
      expect(() =>
        resolver.resolve({ workspaceId: 'ws-1' }, 'tiktok')
      ).toThrow(/Unsupported provider/);
    });
  });

  // ── No Zernio dependency ───────────────────────────────────────────
  describe('no Zernio dependency', () => {
    it('WhatsApp provider has no zernio in providerName', () => {
      const p = resolver.resolve({ workspaceId: 'ws-1' }, 'whatsapp');
      expect(p.providerName.toLowerCase()).not.toContain('zernio');
    });

    it('Instagram provider has no zernio in providerName', () => {
      const p = resolver.resolve({ workspaceId: 'ws-1' }, 'instagram');
      expect(p.providerName.toLowerCase()).not.toContain('zernio');
    });

    it('Facebook provider has no zernio in providerName', () => {
      const p = resolver.resolve({ workspaceId: 'ws-1' }, 'facebook');
      expect(p.providerName.toLowerCase()).not.toContain('zernio');
    });

    it('Telegram provider has no zernio in providerName', () => {
      const p = resolver.resolve({ workspaceId: 'ws-1' }, 'telegram');
      expect(p.providerName.toLowerCase()).not.toContain('zernio');
    });
  });

  // ── Unsupported capabilities are clean errors ──────────────────────
  describe('UnsupportedCapabilityError handling', () => {
    it('WhatsApp provider throws UnsupportedCapabilityError for getConnectUrl', async () => {
      const p = resolver.resolve({ workspaceId: 'ws-1' }, 'whatsapp');
      await expect(p.getConnectUrl!({ workspaceId: 'ws-1' }, 'whatsapp', 'https://cb')).rejects.toThrow(/is not supported/);
    });

    it('Telegram provider throws UnsupportedCapabilityError for registerWebhook', async () => {
      const p = resolver.resolve({ workspaceId: 'ws-1' }, 'telegram');
      await expect(p.registerWebhook!({ workspaceId: 'ws-1' }, 'https://ep', 'secret', [])).rejects.toThrow(/is not supported/);
    });
  });
});
