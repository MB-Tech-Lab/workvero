import crypto from 'crypto';
import { ProviderError } from '../../../core/errors';

/**
 * Validates the hub.challenge GET request used by Meta to verify a webhook endpoint.
 */
export function verifyWebhookChallenge(
  query: Record<string, string | undefined>,
  verifyToken: string
): string {
  const mode = query['hub.mode'];
  const token = query['hub.verify_token'];
  const challenge = query['hub.challenge'];

  if (mode === 'subscribe' && token === verifyToken) {
    if (!challenge) {
      throw new ProviderError('Missing challenge', 'WEBHOOK_VERIFICATION_FAILED', 400);
    }
    return challenge;
  }

  throw new ProviderError('Verification token mismatch', 'WEBHOOK_VERIFICATION_FAILED', 403);
}

/**
 * Verifies the X-Hub-Signature-256 header sent by Meta in POST webhooks.
 */
export function verifyWebhookSignature(
  rawBody: Buffer | string,
  signatureHeader: string | undefined | null,
  appSecret: string
): boolean {
  if (!signatureHeader || typeof signatureHeader !== 'string') {
    return false;
  }

  const [method, signatureHash] = signatureHeader.split('=');

  if (method !== 'sha256' || !signatureHash) {
    return false;
  }

  const expectedHash = crypto
    .createHmac('sha256', appSecret)
    .update(rawBody)
    .digest('hex');

  const expectedBuffer = Buffer.from(expectedHash);
  const signatureBuffer = Buffer.from(signatureHash);

  if (expectedBuffer.length !== signatureBuffer.length) {
    return false;
  }

  return crypto.timingSafeEqual(expectedBuffer, signatureBuffer);
}

/**
 * Extracts all entry/messaging arrays from a raw Meta webhook payload safely.
 */
export function extractWebhookEntries(payload: any): any[] {
  if (!payload || !Array.isArray(payload.entry)) {
    return [];
  }
  return payload.entry;
}
