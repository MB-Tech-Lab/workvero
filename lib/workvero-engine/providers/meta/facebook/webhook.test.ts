/**
 * Phase 14 — Facebook Webhook Adapter Tests
 *
 * Tests: parseFacebookWebhook → ProviderWebhookEvent[]
 *
 * Verifies:
 * - page messaging event normalization
 * - media attachment normalization
 * - comment change event (type: 'other')
 * - wrong object type returns empty array
 * - malformed payload returns empty array
 * - providerEventId for idempotency
 */
import { describe, it, expect } from 'vitest';
import { parseFacebookWebhook } from '@/lib/workvero-engine/providers/meta/facebook/webhook';

const BASE_CONTEXT = { workspaceId: 'ws-001', connectionId: 'chan-fb-001', provider: 'facebook' };

function makeFbMessagingPayload(mid = 'mid.FB001', text = 'Hello FB') {
  return {
    object: 'page',
    entry: [
      {
        id: 'fb-page-id',
        messaging: [
          {
            sender: { id: 'fb-sender-789' },
            recipient: { id: 'fb-page-id' },
            timestamp: 1700000000000,
            message: { mid, text },
          },
        ],
      },
    ],
  };
}

function makeFbCommentPayload(commentId = 'fb-comment-001') {
  return {
    object: 'page',
    entry: [
      {
        id: 'fb-page-id',
        changes: [
          {
            field: 'comments',
            value: {
              comment_id: commentId,
              message: 'Nice!',
              from: { id: 'commenter-001', name: 'Bob' },
            },
          },
        ],
      },
    ],
  };
}

describe('parseFacebookWebhook', () => {
  // ── Page messaging ─────────────────────────────────────────────────
  describe('page messaging event', () => {
    it('returns one message event', async () => {
      const events = await parseFacebookWebhook(BASE_CONTEXT, makeFbMessagingPayload());
      expect(events).toHaveLength(1);
      expect(events[0].type).toBe('message');
    });

    it('sets providerEventId to the message mid', async () => {
      const events = await parseFacebookWebhook(BASE_CONTEXT, makeFbMessagingPayload('mid.FB001'));
      expect(events[0].providerEventId).toBe('mid.FB001');
    });

    it('sets message.from to sender id', async () => {
      const events = await parseFacebookWebhook(BASE_CONTEXT, makeFbMessagingPayload());
      expect(events[0].message!.from).toBe('fb-sender-789');
    });

    it('sets message.text', async () => {
      const events = await parseFacebookWebhook(BASE_CONTEXT, makeFbMessagingPayload('mid.X', 'Test message'));
      expect(events[0].message!.text).toBe('Test message');
    });

    it('sets a valid ISO timestamp', async () => {
      const events = await parseFacebookWebhook(BASE_CONTEXT, makeFbMessagingPayload());
      expect(() => new Date(events[0].timestamp)).not.toThrow();
    });
  });

  // ── Media attachment ───────────────────────────────────────────────
  describe('media attachment', () => {
    it('normalizes an image attachment', async () => {
      const payload = {
        object: 'page',
        entry: [
          {
            id: 'fb-page-id',
            messaging: [
              {
                sender: { id: 'fb-sender-789' },
                recipient: { id: 'fb-page-id' },
                timestamp: 1700000000000,
                message: {
                  mid: 'mid.FBMEDIA',
                  attachments: [
                    { type: 'image', payload: { url: 'https://example.com/img.jpg' } },
                  ],
                },
              },
            ],
          },
        ],
      };
      const events = await parseFacebookWebhook(BASE_CONTEXT, payload);
      expect(events[0].message!.media).toBeDefined();
      expect(events[0].message!.media![0].type).toBe('image');
    });
  });

  // ── Comment change event ───────────────────────────────────────────
  describe('comment change event', () => {
    it('returns an event of type "other" for a comment change', async () => {
      const events = await parseFacebookWebhook(BASE_CONTEXT, makeFbCommentPayload());
      expect(events).toHaveLength(1);
      expect(events[0].type).toBe('other');
    });

    it('sets providerEventId from comment_id', async () => {
      const events = await parseFacebookWebhook(BASE_CONTEXT, makeFbCommentPayload('fb-comment-xyz'));
      expect(events[0].providerEventId).toBe('fb-comment-xyz');
    });
  });

  // ── Wrong object ───────────────────────────────────────────────────
  describe('wrong object type', () => {
    it('returns empty array when object is not "page"', async () => {
      const events = await parseFacebookWebhook(BASE_CONTEXT, { object: 'instagram', entry: [] });
      expect(events).toHaveLength(0);
    });
  });

  // ── Malformed payloads ─────────────────────────────────────────────
  describe('malformed payloads', () => {
    it('returns empty array for empty payload', async () => {
      const events = await parseFacebookWebhook(BASE_CONTEXT, {});
      expect(events).toHaveLength(0);
    });
  });

  // ── Idempotency ────────────────────────────────────────────────────
  describe('idempotency', () => {
    it('produces the same providerEventId on repeated calls', async () => {
      const payload = makeFbMessagingPayload('mid.IDEM');
      const [e1] = await parseFacebookWebhook(BASE_CONTEXT, payload);
      const [e2] = await parseFacebookWebhook(BASE_CONTEXT, payload);
      expect(e1.providerEventId).toBe(e2.providerEventId);
    });
  });
});
