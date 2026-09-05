import { verifyWebhookChallenge, verifyWebhookSignature } from './index';
import crypto from 'crypto';
import { describe, it, expect } from 'vitest';

describe('Meta Webhooks Primitives', () => {
  describe('verifyWebhookChallenge', () => {
    it('returns challenge if token matches', () => {
      const challenge = verifyWebhookChallenge(
        { 'hub.mode': 'subscribe', 'hub.verify_token': 'mytoken', 'hub.challenge': '12345' },
        'mytoken'
      );
      expect(challenge).toBe('12345');
    });

    it('throws ProviderError if token mismatches', () => {
      expect(() => {
        verifyWebhookChallenge(
          { 'hub.mode': 'subscribe', 'hub.verify_token': 'wrong', 'hub.challenge': '12345' },
          'mytoken'
        );
      }).toThrow(/Verification token mismatch/);
    });
  });

  describe('verifyWebhookSignature', () => {
    it('returns true for a valid signature', () => {
      const body = '{"entry": []}';
      const secret = 'app_secret';
      const hash = crypto.createHmac('sha256', secret).update(body).digest('hex');

      const isValid = verifyWebhookSignature(body, `sha256=${hash}`, secret);
      expect(isValid).toBe(true);
    });

    it('returns false for invalid signature', () => {
      const isValid = verifyWebhookSignature('{"entry": []}', 'sha256=invalidhash', 'app_secret');
      expect(isValid).toBe(false);
    });
  });
});
