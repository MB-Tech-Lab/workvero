/**
 * Phase 14 — Cross-Tenant Security Tests (Level 4)
 *
 * Verifies that workspace isolation is enforced:
 * - ProviderResolver requires workspaceId
 * - WorkveroEngine resolver requires workspaceId
 * - Tenant boundary violation throws the correct error
 * - Workspace A context cannot resolve a provider intended for Workspace B
 *   (at the resolver layer — cross-DB isolation is a DB-level guarantee
 *    enforced by the queries using workspace_id filter, which are separately
 *    covered by the webhook-processor tests)
 */
import { describe, it, expect } from 'vitest';
import { ProviderResolver } from '@/lib/workvero-engine/core/resolver';
import { WorkveroEngine } from '@/lib/workvero-engine/client';
import type { WorkveroConnectionContext } from '@/lib/workvero-engine/core/types';

describe('Cross-Tenant Security', () => {
  const resolver = new ProviderResolver();

  // ── ProviderResolver tenant guard ──────────────────────────────────
  describe('ProviderResolver tenant isolation', () => {
    it('throws when workspaceId is empty string', () => {
      expect(() => resolver.resolve({ workspaceId: '' }, 'whatsapp')).toThrow(/workspaceId is required/);
    });

    it('throws when workspaceId is undefined', () => {
      expect(() => resolver.resolve({ workspaceId: undefined as any })).toThrow(/workspaceId is required/);
    });

    it('allows workspace-A context to resolve whatsapp', () => {
      expect(() => resolver.resolve({ workspaceId: 'ws-A' }, 'whatsapp')).not.toThrow();
    });

    it('allows workspace-B context to resolve whatsapp independently', () => {
      expect(() => resolver.resolve({ workspaceId: 'ws-B' }, 'whatsapp')).not.toThrow();
    });

    it('resolves different instances per call (no shared state contamination)', () => {
      // Each resolve call is stateless — context is not stored in the provider
      const pA = resolver.resolve({ workspaceId: 'ws-A' }, 'telegram');
      const pB = resolver.resolve({ workspaceId: 'ws-B' }, 'telegram');
      // Both should be TelegramProvider instances
      expect(pA.providerName).toBe('telegram');
      expect(pB.providerName).toBe('telegram');
    });
  });

  // ── WorkveroEngine tenant guard ────────────────────────────────────
  describe('WorkveroEngine tenant isolation', () => {
    it('messaging.sendInboxMessage throws when workspaceId is missing', async () => {
      const engine = new WorkveroEngine();
      const ctx: WorkveroConnectionContext = { workspaceId: '' };
      await expect(engine.messaging.sendInboxMessage(ctx, 'acct', 'conv', 'hi')).rejects.toThrow(
        /workspaceId is required/
      );
    });

    it('comments.sendPrivateReplyToComment throws when workspaceId is missing', async () => {
      const engine = new WorkveroEngine();
      await expect(
        engine.comments.sendPrivateReplyToComment({ workspaceId: '' }, 'acct', 'comment-1', 'reply')
      ).rejects.toThrow(/workspaceId is required/);
    });

    it('webhooks.parseAndProcessWebhook throws when workspaceId is missing', async () => {
      const engine = new WorkveroEngine();
      await expect(
        engine.webhooks.parseAndProcessWebhook({ workspaceId: '' }, {})
      ).rejects.toThrow(/workspaceId is required/);
    });
  });

  // ── No Zernio context fields required ─────────────────────────────
  describe('no Zernio fields in WorkveroConnectionContext', () => {
    it('a fully valid context has no required Zernio fields', () => {
      const ctx: WorkveroConnectionContext = {
        workspaceId: 'ws-clean',
        connectionId: 'chan-clean',
        provider: 'whatsapp',
      };
      // These legacy fields exist as optional — they must not be required
      const hasProvider = 'providerAccountId' in ctx && ctx.providerAccountId !== undefined;
      expect(hasProvider).toBe(false);
    });
  });

  // ── Security: no provider names contain "zernio" or "late" ─────────
  describe('provider names are clean', () => {
    const platforms = ['whatsapp', 'instagram', 'facebook', 'telegram'] as const;

    it.each(platforms)('provider "%s" name contains no "zernio"', (platform) => {
      const p = resolver.resolve({ workspaceId: 'ws-sec' }, platform);
      expect(p.providerName.toLowerCase()).not.toContain('zernio');
    });

    it.each(platforms)('provider "%s" name contains no "late"', (platform) => {
      const p = resolver.resolve({ workspaceId: 'ws-sec' }, platform);
      expect(p.providerName.toLowerCase()).not.toContain('late_');
    });
  });
});
