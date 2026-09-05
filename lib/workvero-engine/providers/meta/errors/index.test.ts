import { normalizeMetaError } from './index';
import { describe, it, expect } from 'vitest';

describe('normalizeMetaError', () => {
  it('maps OAuth error (190) correctly', () => {
    const payload = {
      error: {
        message: 'Invalid OAuth access token.',
        type: 'OAuthException',
        code: 190,
        fbtrace_id: 'Axyz123'
      }
    };

    const err = normalizeMetaError(payload);
    expect(err.code).toBe('AUTH_ERROR');
    expect(err.details?.statusCode).toBe(401);
    expect(err.message).toContain('Trace: Axyz123');
  });

  it('maps Rate Limit error (17) correctly', () => {
    const payload = {
      error: {
        message: 'User request limit reached',
        code: 17
      }
    };

    const err = normalizeMetaError(payload);
    expect(err.code).toBe('RATE_LIMIT_EXCEEDED');
    expect(err.details?.statusCode).toBe(429);
  });

  it('handles unknown payload gracefully', () => {
    const err = normalizeMetaError(null);
    expect(err.code).toBe('UNKNOWN_META_ERROR');
    expect(err.details?.statusCode).toBe(500);
  });
});
