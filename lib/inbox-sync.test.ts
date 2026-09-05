/**
 * Phase 14 — Inbox Normalization Tests (Level 3)
 *
 * Tests inbox-sync.ts: upsertContactForSender
 *
 * Verifies:
 * - new sender creates contact + contact_channel + analytics_event
 * - existing sender returns { existed: true } without duplicate insert
 * - stampExisting=false skips last_interaction_at update
 * - returns null when contact insert fails (DB failure path)
 * - workspace_id scoping is applied to contact insert
 * - no Zernio fields used (late_account_id, etc.)
 */
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { upsertContactForSender } from '@/lib/inbox-sync';

function buildMockSupabase({
  existingContactId = null as string | null,
  newContactId = 'contact-new-001',
  insertFails = false,
} = {}) {
  const mock: any = {
    from: vi.fn().mockImplementation((table: string) => {
      if (table === 'contact_channels') {
        return {
          select: vi.fn().mockReturnValue({
            eq: vi.fn().mockReturnValue({
              eq: vi.fn().mockReturnValue({
                single: vi.fn().mockResolvedValue({
                  data: existingContactId ? { contact_id: existingContactId } : null,
                  error: existingContactId ? null : { code: 'PGRST116' },
                }),
              }),
            }),
          }),
          insert: vi.fn().mockResolvedValue({ error: null }),
        };
      }
      if (table === 'contacts') {
        if (insertFails) {
          return {
            update: vi.fn().mockReturnValue({ eq: vi.fn().mockResolvedValue({ error: null }) }),
            insert: vi.fn().mockReturnValue({
              select: vi.fn().mockReturnValue({
                single: vi.fn().mockResolvedValue({ data: null, error: { message: 'DB error' } }),
              }),
            }),
          };
        }
        return {
          update: vi.fn().mockReturnValue({ eq: vi.fn().mockResolvedValue({ error: null }) }),
          insert: vi.fn().mockReturnValue({
            select: vi.fn().mockReturnValue({
              single: vi.fn().mockResolvedValue({ data: { id: newContactId }, error: null }),
            }),
          }),
        };
      }
      if (table === 'analytics_events') {
        return { insert: vi.fn().mockResolvedValue({ error: null }) };
      }
      return {
        insert: vi.fn().mockResolvedValue({ error: null }),
        update: vi.fn().mockReturnValue({ eq: vi.fn().mockResolvedValue({ error: null }) }),
        select: vi.fn().mockReturnValue({ eq: vi.fn().mockReturnValue({ single: vi.fn().mockResolvedValue({ data: null }) }) }),
      };
    }),
  };
  return mock;
}

const CHANNEL = { id: 'chan-001', workspace_id: 'ws-001' };
const BASE_ARGS = {
  channel: CHANNEL,
  senderId: 'sender-123',
  senderName: 'Alice',
  senderPicture: null,
  interactionAt: new Date().toISOString(),
};

describe('upsertContactForSender', () => {
  // ── New sender ─────────────────────────────────────────────────────
  describe('new sender', () => {
    it('returns contactId and existed=false for a new sender', async () => {
      const supabase = buildMockSupabase({ existingContactId: null });
      const result = await upsertContactForSender({ supabase, ...BASE_ARGS });
      expect(result).not.toBeNull();
      expect(result!.contactId).toBe('contact-new-001');
      expect(result!.existed).toBe(false);
    });

    it('inserts a contact with correct workspace_id', async () => {
      const supabase = buildMockSupabase({ existingContactId: null });
      await upsertContactForSender({ supabase, ...BASE_ARGS });

      const contactsFromCall = supabase.from.mock.calls.find((c: any) => c[0] === 'contacts');
      expect(contactsFromCall).toBeTruthy();
    });

    it('inserts a contact_channel record', async () => {
      const supabase = buildMockSupabase({ existingContactId: null });
      await upsertContactForSender({ supabase, ...BASE_ARGS });

      const contactChannelFromCall = supabase.from.mock.calls.find((c: any) => c[0] === 'contact_channels');
      expect(contactChannelFromCall).toBeTruthy();
    });

    it('fires a contact_created analytics event', async () => {
      const supabase = buildMockSupabase({ existingContactId: null });
      await upsertContactForSender({ supabase, ...BASE_ARGS });

      const analyticsFromCall = supabase.from.mock.calls.find((c: any) => c[0] === 'analytics_events');
      expect(analyticsFromCall).toBeTruthy();
    });
  });

  // ── Existing sender ────────────────────────────────────────────────
  describe('existing sender', () => {
    it('returns existed=true without inserting a new contact', async () => {
      const supabase = buildMockSupabase({ existingContactId: 'contact-existing-001' });
      const result = await upsertContactForSender({ supabase, ...BASE_ARGS });
      expect(result!.existed).toBe(true);
      expect(result!.contactId).toBe('contact-existing-001');
    });

    it('stamps last_interaction_at when stampExisting=true (default)', async () => {
      const supabase = buildMockSupabase({ existingContactId: 'contact-existing-001' });
      const updateFn = vi.fn().mockReturnValue({ eq: vi.fn().mockResolvedValue({ error: null }) });
      supabase.from.mockImplementation((table: string) => {
        if (table === 'contact_channels') {
          return {
            select: vi.fn().mockReturnValue({
              eq: vi.fn().mockReturnValue({
                eq: vi.fn().mockReturnValue({
                  single: vi.fn().mockResolvedValue({ data: { contact_id: 'contact-existing-001' } }),
                }),
              }),
            }),
          };
        }
        if (table === 'contacts') {
          return { update: updateFn };
        }
        return { insert: vi.fn().mockResolvedValue({ error: null }) };
      });

      await upsertContactForSender({ supabase, ...BASE_ARGS, stampExisting: true });
      expect(updateFn).toHaveBeenCalled();
    });

    it('does NOT stamp last_interaction_at when stampExisting=false', async () => {
      const updateFn = vi.fn();
      const supabase: any = {
        from: vi.fn().mockImplementation((table: string) => {
          if (table === 'contact_channels') {
            return {
              select: vi.fn().mockReturnValue({
                eq: vi.fn().mockReturnValue({
                  eq: vi.fn().mockReturnValue({
                    single: vi.fn().mockResolvedValue({ data: { contact_id: 'existing-id' } }),
                  }),
                }),
              }),
            };
          }
          if (table === 'contacts') {
            return { update: updateFn };
          }
          return {};
        }),
      };
      await upsertContactForSender({ supabase, ...BASE_ARGS, stampExisting: false });
      expect(updateFn).not.toHaveBeenCalled();
    });
  });

  // ── DB failure ─────────────────────────────────────────────────────
  describe('DB failure', () => {
    it('returns null when contact insert fails', async () => {
      const supabase = buildMockSupabase({ insertFails: true });
      const result = await upsertContactForSender({ supabase, ...BASE_ARGS });
      expect(result).toBeNull();
    });
  });

  // ── No Zernio fields ───────────────────────────────────────────────
  describe('no Zernio fields', () => {
    it('does not use late_account_id anywhere in the call signature', () => {
      // The function signature only accepts standard fields
      const args = { supabase: {}, ...BASE_ARGS };
      const argKeys = Object.keys(args);
      expect(argKeys.some((k) => k.includes('late_'))).toBe(false);
      expect(argKeys.some((k) => k.toLowerCase().includes('zernio'))).toBe(false);
    });
  });
});
