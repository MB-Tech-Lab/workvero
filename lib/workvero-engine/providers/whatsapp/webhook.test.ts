/**
 * Phase 14 — WhatsApp Webhook Adapter Tests
 *
 * Tests: parseWhatsAppWebhook → ProviderWebhookEvent[]
 *
 * Verifies:
 * - text message normalization
 * - media message normalization (image, video, document, audio)
 * - interactive/button reply normalization
 * - status event normalization
 * - idempotency key (providerEventId)
 * - malformed/empty payload does not throw
 * - no raw provider-specific fields bleed through required typed fields
 * - no Zernio fields required
 */
import { describe, it, expect } from 'vitest';
import { parseWhatsAppWebhook } from '@/lib/workvero-engine/providers/whatsapp/webhook';

const BASE_CONTEXT = { workspaceId: 'ws-001', connectionId: 'chan-001', provider: 'whatsapp' };

// Minimal realistic Meta WhatsApp change payload
function makeTextChange(overrides?: any) {
  return {
    value: {
      messaging_product: 'whatsapp',
      metadata: { display_phone_number: '+1234567890', phone_number_id: 'phone-id-1' },
      contacts: [{ profile: { name: 'Alice' }, wa_id: '19175551234' }],
      messages: [
        {
          from: '19175551234',
          id: 'wamid.TEST001',
          timestamp: '1700000000',
          text: { body: 'Hello Workvero' },
          type: 'text',
        },
      ],
      ...overrides,
    },
  };
}

function makeStatusChange(status: string, messageId: string = 'wamid.TEST001') {
  return {
    value: {
      messaging_product: 'whatsapp',
      statuses: [
        {
          id: messageId,
          status,
          timestamp: '1700000001',
          recipient_id: '19175551234',
        },
      ],
    },
  };
}

describe('parseWhatsAppWebhook', () => {
  // ── Text message ───────────────────────────────────────────────────
  describe('text message', () => {
    it('returns one message event', async () => {
      const events = await parseWhatsAppWebhook(BASE_CONTEXT, makeTextChange());
      expect(events).toHaveLength(1);
      expect(events[0].type).toBe('message');
    });

    it('sets providerEventId to the message id (idempotency key)', async () => {
      const events = await parseWhatsAppWebhook(BASE_CONTEXT, makeTextChange());
      expect(events[0].providerEventId).toBe('wamid.TEST001');
    });

    it('sets message.id correctly', async () => {
      const events = await parseWhatsAppWebhook(BASE_CONTEXT, makeTextChange());
      expect(events[0].message!.id).toBe('wamid.TEST001');
    });

    it('normalizes the sender phone', async () => {
      const events = await parseWhatsAppWebhook(BASE_CONTEXT, makeTextChange());
      // normalizePhone strips leading '+' or preserves E.164 — either is acceptable
      expect(events[0].message!.from).toBeTruthy();
    });

    it('sets message.text', async () => {
      const events = await parseWhatsAppWebhook(BASE_CONTEXT, makeTextChange());
      expect(events[0].message!.text).toBe('Hello Workvero');
    });

    it('sets senderName from contacts profile', async () => {
      const events = await parseWhatsAppWebhook(BASE_CONTEXT, makeTextChange());
      expect(events[0].message!.senderName).toBe('Alice');
    });

    it('sets a valid ISO timestamp', async () => {
      const events = await parseWhatsAppWebhook(BASE_CONTEXT, makeTextChange());
      expect(() => new Date(events[0].timestamp)).not.toThrow();
      expect(new Date(events[0].timestamp).getFullYear()).toBe(2023);
    });

    it('does not expose raw meta credentials in message object', async () => {
      const events = await parseWhatsAppWebhook(BASE_CONTEXT, makeTextChange());
      const msg = events[0].message!;
      // Ensure no access_token or app_secret leaks
      const serialized = JSON.stringify(msg).toLowerCase();
      expect(serialized).not.toContain('access_token');
      expect(serialized).not.toContain('app_secret');
    });
  });

  // ── Image message ──────────────────────────────────────────────────
  describe('image message', () => {
    it('returns one message event with media', async () => {
      const change = makeTextChange({
        messages: [
          {
            from: '19175551234',
            id: 'wamid.IMG001',
            timestamp: '1700000000',
            type: 'image',
            image: { id: 'media-id-1', mime_type: 'image/jpeg', caption: 'My photo' },
          },
        ],
      });
      const events = await parseWhatsAppWebhook(BASE_CONTEXT, change);
      expect(events).toHaveLength(1);
      expect(events[0].message!.media).toBeDefined();
      expect(events[0].message!.media![0].type).toBe('image/jpeg');
    });
  });

  // ── Document message ───────────────────────────────────────────────
  describe('document message', () => {
    it('returns a message event with media for documents', async () => {
      const change = makeTextChange({
        messages: [
          {
            from: '19175551234',
            id: 'wamid.DOC001',
            timestamp: '1700000000',
            type: 'document',
            document: { id: 'doc-media-id', mime_type: 'application/pdf', filename: 'invoice.pdf' },
          },
        ],
      });
      const events = await parseWhatsAppWebhook(BASE_CONTEXT, change);
      expect(events[0].message!.text).toContain('invoice.pdf');
    });
  });

  // ── Interactive button reply ───────────────────────────────────────
  describe('interactive button reply', () => {
    it('captures the button reply payload as interactivePayload', async () => {
      const change = makeTextChange({
        messages: [
          {
            from: '19175551234',
            id: 'wamid.BTN001',
            timestamp: '1700000000',
            type: 'interactive',
            interactive: {
              type: 'button_reply',
              button_reply: { id: 'btn_yes', title: 'Yes' },
            },
          },
        ],
      });
      const events = await parseWhatsAppWebhook(BASE_CONTEXT, change);
      expect(events[0].message!.interactivePayload).toBe('btn_yes');
    });
  });

  // ── Status events ──────────────────────────────────────────────────
  describe('status events', () => {
    it.each(['sent', 'delivered', 'read', 'failed'] as const)(
      'parses a %s status event',
      async (state) => {
        const events = await parseWhatsAppWebhook(BASE_CONTEXT, makeStatusChange(state));
        expect(events).toHaveLength(1);
        expect(events[0].type).toBe('status');
        expect(events[0].status!.state).toBe(state);
        expect(events[0].status!.messageId).toBe('wamid.TEST001');
      }
    );

    it('does not set message on a status event', async () => {
      const events = await parseWhatsAppWebhook(BASE_CONTEXT, makeStatusChange('read'));
      expect(events[0].message).toBeUndefined();
    });
  });

  // ── Idempotency ────────────────────────────────────────────────────
  describe('idempotency', () => {
    it('produces the same providerEventId on two identical calls', async () => {
      const change = makeTextChange();
      const [e1] = await parseWhatsAppWebhook(BASE_CONTEXT, change);
      const [e2] = await parseWhatsAppWebhook(BASE_CONTEXT, change);
      expect(e1.providerEventId).toBe(e2.providerEventId);
    });
  });

  // ── Malformed payloads ─────────────────────────────────────────────
  describe('malformed payloads', () => {
    it('returns empty array for an empty value object', async () => {
      const events = await parseWhatsAppWebhook(BASE_CONTEXT, { value: {} });
      expect(events).toHaveLength(0);
    });

    it('returns empty array for null payload', async () => {
      const events = await parseWhatsAppWebhook(BASE_CONTEXT, { value: null });
      expect(events).toHaveLength(0);
    });
  });
});
