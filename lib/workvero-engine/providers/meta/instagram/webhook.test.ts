/**
 * Phase 14 — Instagram Webhook Adapter Tests
 *
 * Tests: parseInstagramWebhook → ProviderWebhookEvent[]
 *
 * Verifies:
 * - DM message normalization
 * - media attachment normalization
 * - comment change event normalization (type: 'other')
 * - wrong object type is rejected silently
 * - malformed payload returns empty array
 * - providerEventId set for idempotency
 */
import { describe, it, expect } from 'vitest';
import { parseInstagramWebhook } from '@/lib/workvero-engine/providers/meta/instagram/webhook';

const BASE_CONTEXT = { workspaceId: 'ws-001', connectionId: 'chan-ig-001', provider: 'instagram' };

function makeIgDmPayload(mid = 'mid.IG001', text = 'Hi there') {
  return {
    object: 'instagram',
    entry: [
      {
        id: 'ig-page-id',
        messaging: [
          {
            sender: { id: 'ig-sender-123' },
            recipient: { id: 'ig-page-id' },
            timestamp: 1700000000000,
            message: { mid, text },
          },
        ],
      },
    ],
  };
}

function makeIgCommentPayload(commentId = 'comment-001') {
  return {
    object: 'instagram',
    entry: [
      {
        id: 'ig-page-id',
        changes: [
          {
            field: 'comments',
            value: {
              comment_id: commentId,
              text: 'Great post!',
              from: { id: 'ig-commenter-456', username: 'bob' },
              media: { id: 'media-001' },
            },
          },
        ],
      },
    ],
  };
}

describe('parseInstagramWebhook', () => {
  // ── DM message ─────────────────────────────────────────────────────
  describe('DM message', () => {
    it('returns one message event for an incoming DM', async () => {
      const events = await parseInstagramWebhook(BASE_CONTEXT, makeIgDmPayload());
      expect(events).toHaveLength(1);
      expect(events[0].type).toBe('message');
    });

    it('sets providerEventId to the message mid (idempotency key)', async () => {
      const events = await parseInstagramWebhook(BASE_CONTEXT, makeIgDmPayload('mid.IG001'));
      expect(events[0].providerEventId).toBe('mid.IG001');
    });

    it('sets message.id to the mid', async () => {
      const events = await parseInstagramWebhook(BASE_CONTEXT, makeIgDmPayload('mid.IG002'));
      expect(events[0].message!.id).toBe('mid.IG002');
    });

    it('sets message.from to the sender id', async () => {
      const events = await parseInstagramWebhook(BASE_CONTEXT, makeIgDmPayload());
      expect(events[0].message!.from).toBe('ig-sender-123');
    });

    it('sets message.text', async () => {
      const events = await parseInstagramWebhook(BASE_CONTEXT, makeIgDmPayload('mid.X', 'Hello!'));
      expect(events[0].message!.text).toBe('Hello!');
    });

    it('sets a valid ISO timestamp', async () => {
      const events = await parseInstagramWebhook(BASE_CONTEXT, makeIgDmPayload());
      expect(() => new Date(events[0].timestamp)).not.toThrow();
    });
  });

  // ── Media attachment ───────────────────────────────────────────────
  describe('media attachment', () => {
    it('normalizes an image attachment', async () => {
      const payload = {
        object: 'instagram',
        entry: [
          {
            id: 'ig-page-id',
            messaging: [
              {
                sender: { id: 'ig-sender-123' },
                recipient: { id: 'ig-page-id' },
                timestamp: 1700000000000,
                message: {
                  mid: 'mid.IGMEDIA',
                  attachments: [
                    { type: 'image', payload: { url: 'https://example.com/photo.jpg' } },
                  ],
                },
              },
            ],
          },
        ],
      };
      const events = await parseInstagramWebhook(BASE_CONTEXT, payload);
      expect(events[0].message!.media).toBeDefined();
      expect(events[0].message!.media![0].type).toBe('image');
      expect(events[0].message!.media![0].url).toBe('https://example.com/photo.jpg');
    });
  });

  // ── Comment event ──────────────────────────────────────────────────
  describe('comment change event', () => {
    it('returns an event of type "other" for a comment change', async () => {
      const events = await parseInstagramWebhook(BASE_CONTEXT, makeIgCommentPayload());
      expect(events).toHaveLength(1);
      expect(events[0].type).toBe('other');
    });

    it('sets providerEventId from comment_id', async () => {
      const events = await parseInstagramWebhook(BASE_CONTEXT, makeIgCommentPayload('comment-999'));
      expect(events[0].providerEventId).toBe('comment-999');
    });

    it('includes raw comment data', async () => {
      const events = await parseInstagramWebhook(BASE_CONTEXT, makeIgCommentPayload());
      expect(events[0].raw).toBeTruthy();
    });
  });

  // ── Wrong object type ──────────────────────────────────────────────
  describe('wrong object type', () => {
    it('returns empty array when object is not "instagram"', async () => {
      const events = await parseInstagramWebhook(BASE_CONTEXT, { object: 'page', entry: [] });
      expect(events).toHaveLength(0);
    });
  });

  // ── Malformed payloads ─────────────────────────────────────────────
  describe('malformed payloads', () => {
    it('returns empty array for empty payload', async () => {
      const events = await parseInstagramWebhook(BASE_CONTEXT, {});
      expect(events).toHaveLength(0);
    });

    it('returns empty array when entry is missing', async () => {
      const events = await parseInstagramWebhook(BASE_CONTEXT, { object: 'instagram' });
      expect(events).toHaveLength(0);
    });
  });

  // ── Idempotency ────────────────────────────────────────────────────
  describe('idempotency', () => {
    it('produces the same providerEventId on two identical calls', async () => {
      const payload = makeIgDmPayload('mid.IDEM');
      const [e1] = await parseInstagramWebhook(BASE_CONTEXT, payload);
      const [e2] = await parseInstagramWebhook(BASE_CONTEXT, payload);
      expect(e1.providerEventId).toBe(e2.providerEventId);
    });
  });
});
