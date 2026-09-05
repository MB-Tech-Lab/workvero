import { MetaGraphClient } from '../client';
import { MetaOAuthConfig } from '../oauth';
import { MetaDebugTokenResponse, MetaOAuthTokenResponse } from '../types';

/**
 * Exchanges a short-lived access token for a long-lived access token.
 */
export async function getLongLivedToken(
  config: Pick<MetaOAuthConfig, 'clientId' | 'clientSecret'>,
  shortLivedToken: string
): Promise<MetaOAuthTokenResponse> {
  const client = new MetaGraphClient();

  return client.get<MetaOAuthTokenResponse>('/oauth/access_token', {
    grant_type: 'fb_exchange_token',
    client_id: config.clientId,
    client_secret: config.clientSecret,
    fb_exchange_token: shortLivedToken,
  });
}

/**
 * Inspects a token to verify its scopes, expiration, and associated app/user.
 */
export async function debugToken(
  inputToken: string,
  appAccessToken: string // Typically clientId|clientSecret
): Promise<MetaDebugTokenResponse> {
  const client = new MetaGraphClient({ accessToken: appAccessToken });

  return client.get<MetaDebugTokenResponse>('/debug_token', {
    input_token: inputToken,
  });
}
