import { MetaGraphClient } from './index';
import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';

// A simple global fetch mock for tests
const globalFetch = global.fetch;

describe('MetaGraphClient', () => {
  beforeEach(() => {
    global.fetch = vi.fn();
  });

  afterEach(() => {
    global.fetch = globalFetch;
  });

  it('constructs with default version v21.0', async () => {
    const client = new MetaGraphClient();
    (global.fetch as any).mockResolvedValueOnce({
      ok: true,
      json: async () => ({ id: '123' })
    });

    await client.get('/me');
    expect(global.fetch).toHaveBeenCalledWith(
      'https://graph.facebook.com/v21.0/me?',
      expect.any(Object)
    );
  });

  it('appends Bearer token if provided', async () => {
    const client = new MetaGraphClient({ accessToken: 'test-token' });
    (global.fetch as any).mockResolvedValueOnce({
      ok: true,
      json: async () => ({ id: '123' })
    });

    await client.get('/me');
    const callArgs = (global.fetch as any).mock.calls[0];
    const headers = callArgs[1].headers as Headers;
    expect(headers.get('Authorization')).toBe('Bearer test-token');
  });
});
