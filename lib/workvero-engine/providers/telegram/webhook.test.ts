/**
 * Phase 14 — Telegram Webhook Adapter Tests
 *
 * Tests: parseTelegramWebhook → ProviderWebhookEvent[]
 *
 * Verifies:
 * - text message normalization
 * - photo/video/audio/document media normalization
 * - sender name construction
 * - providerEventId = message_id (idempotency)
 * - empty update returns empty array
 * - non-message update (e.g. edited_message) returns empty array
 */
import { describe, it, expect } from 'vitest';
import { parseTelegramWebhook } from '@/lib/workvero-engine/providers/telegram/webhook';

const BASE_CONTEXT = { workspaceId: 'ws-001', connectionId: 'chan-tg-001', provider: 'telegram' };

function makeTextUpdate(messageId = 42, text = 'Hello Telegram') {
  return {
    update_id: 10000 + messageId,
    message: {
      message_id: messageId,
      from: { id: 111222333, first_name: 'Bob', last_name: 'Smith', username: 'bobsmith' },
      chat: { id: 111222333, type: 'private' },
      date: 1700000000,
      text,
    },
  };
}

describe('parseTelegramWebhook', () => {
  // ── Text message ───────────────────────────────────────────────────
  describe('text message', () => {
    it('returns one message event', async () => {
      const events = await parseTelegramWebhook(BASE_CONTEXT, makeTextUpdate());
      expect(events).toHaveLength(1);
      expect(events[0].type).toBe('message');
    });

    it('sets providerEventId to string(message_id) for idempotency', async () => {
      const events = await parseTelegramWebhook(BASE_CONTEXT, makeTextUpdate(99));
      expect(events[0].providerEventId).toBe('99');
    });

    it('sets message.id to string(message_id)', async () => {
      const events = await parseTelegramWebhook(BASE_CONTEXT, makeTextUpdate(99));
      expect(events[0].message!.id).toBe('99');
    });

    it('sets message.from to string(user_id)', async () => {
      const events = await parseTelegramWebhook(BASE_CONTEXT, makeTextUpdate());
      expect(events[0].message!.from).toBe('111222333');
    });

    it('sets message.text', async () => {
      const events = await parseTelegramWebhook(BASE_CONTEXT, makeTextUpdate(1, 'Hi there'));
      expect(events[0].message!.text).toBe('Hi there');
    });

    it('constructs senderName from first_name + last_name', async () => {
      const events = await parseTelegramWebhook(BASE_CONTEXT, makeTextUpdate());
      expect(events[0].message!.senderName).toBe('Bob Smith');
    });

    it('sets a valid ISO timestamp derived from unix epoch', async () => {
      const events = await parseTelegramWebhook(BASE_CONTEXT, makeTextUpdate());
      const ts = new Date(events[0].timestamp);
      expect(ts.getFullYear()).toBe(2023);
    });
  });

  // ── Photo message ──────────────────────────────────────────────────
  describe('photo message', () => {
    it('returns a message event with media type "image"', async () => {
      const update = {
        update_id: 20001,
        message: {
          message_id: 201,
          from: { id: 111, first_name: 'Alice' },
          chat: { id: 111, type: 'private' },
          date: 1700000000,
          photo: [
            { file_id: 'small-file-id', file_unique_id: 'u1', width: 100, height: 100 },
            { file_id: 'large-file-id', file_unique_id: 'u2', width: 800, height: 600 },
          ],
          caption: 'Look at this',
        },
      };
      const events = await parseTelegramWebhook(BASE_CONTEXT, update);
      expect(events).toHaveLength(1);
      expect(events[0].message!.media).toBeDefined();
      expect(events[0].message!.media![0].type).toBe('image');
      // Should use the last (largest) photo
      expect(events[0].message!.media![0].url).toBe('large-file-id');
    });

    it('uses caption as text when present', async () => {
      const update = {
        update_id: 20002,
        message: {
          message_id: 202,
          from: { id: 111, first_name: 'Alice' },
          chat: { id: 111, type: 'private' },
          date: 1700000000,
          photo: [{ file_id: 'file-id', file_unique_id: 'u3', width: 100, height: 100 }],
          caption: 'My caption',
        },
      };
      const events = await parseTelegramWebhook(BASE_CONTEXT, update);
      expect(events[0].message!.text).toBe('My caption');
    });
  });

  // ── Video message ──────────────────────────────────────────────────
  describe('video message', () => {
    it('returns a message event with media type "video"', async () => {
      const update = {
        update_id: 30001,
        message: {
          message_id: 301,
          from: { id: 222, first_name: 'Carol' },
          chat: { id: 222, type: 'private' },
          date: 1700000000,
          video: { file_id: 'video-file-id', file_unique_id: 'v1', width: 1280, height: 720, duration: 5 },
        },
      };
      const events = await parseTelegramWebhook(BASE_CONTEXT, update);
      expect(events[0].message!.media![0].type).toBe('video');
      expect(events[0].message!.media![0].url).toBe('video-file-id');
    });
  });

  // ── Document message ───────────────────────────────────────────────
  describe('document message', () => {
    it('returns a message event with media type "file"', async () => {
      const update = {
        update_id: 40001,
        message: {
          message_id: 401,
          from: { id: 333, first_name: 'Dave' },
          chat: { id: 333, type: 'private' },
          date: 1700000000,
          document: { file_id: 'doc-file-id', file_unique_id: 'd1', file_name: 'report.pdf' },
        },
      };
      const events = await parseTelegramWebhook(BASE_CONTEXT, update);
      expect(events[0].message!.media![0].type).toBe('file');
    });
  });

  // ── No message in update ───────────────────────────────────────────
  describe('non-message updates', () => {
    it('returns empty array when update has no message field', async () => {
      const update = { update_id: 50001, edited_message: { message_id: 1 } };
      const events = await parseTelegramWebhook(BASE_CONTEXT, update);
      expect(events).toHaveLength(0);
    });

    it('returns empty array for completely empty update', async () => {
      const events = await parseTelegramWebhook(BASE_CONTEXT, {});
      expect(events).toHaveLength(0);
    });
  });

  // ── Idempotency ────────────────────────────────────────────────────
  describe('idempotency', () => {
    it('produces the same providerEventId on two identical calls', async () => {
      const update = makeTextUpdate(77);
      const [e1] = await parseTelegramWebhook(BASE_CONTEXT, update);
      const [e2] = await parseTelegramWebhook(BASE_CONTEXT, update);
      expect(e1.providerEventId).toBe(e2.providerEventId);
    });
  });

  // ── Sane senderName fallback ───────────────────────────────────────
  describe('senderName fallback', () => {
    it('falls back to username when first_name is missing', async () => {
      const update = {
        update_id: 60001,
        message: {
          message_id: 601,
          from: { id: 444, username: 'ghostuser' },
          chat: { id: 444, type: 'private' },
          date: 1700000000,
          text: 'Hello',
        },
      };
      const events = await parseTelegramWebhook(BASE_CONTEXT, update);
      expect(events[0].message!.senderName).toBe('ghostuser');
    });

    it('falls back to "Telegram User" when no name or username', async () => {
      const update = {
        update_id: 60002,
        message: {
          message_id: 602,
          from: { id: 555 },
          chat: { id: 555, type: 'private' },
          date: 1700000000,
          text: 'Hello',
        },
      };
      const events = await parseTelegramWebhook(BASE_CONTEXT, update);
      expect(events[0].message!.senderName).toBe('Telegram User');
    });
  });
});
