import { MetaGraphClient } from '../client';
import { META_API_VERSION, MetaOAuthTokenResponse } from '../types';
import { ProviderError } from '../../../core/errors';
import crypto from 'crypto';

export interface MetaOAuthConfig {
  clientId: string;
  clientSecret: string;
  redirectUri: string;
}

/**
 * Generates a Meta OAuth authorization URL.
 */
export function getAuthorizationUrl(
  config: Omit<MetaOAuthConfig, 'clientSecret'>,
  scopes: string[],
  state: string
): string {
  const params = new URLSearchParams({
    client_id: config.clientId,
    redirect_uri: config.redirectUri,
    state,
    scope: scopes.join(','),
    response_type: 'code',
  });

  return `https://www.facebook.com/${META_API_VERSION}/dialog/oauth?${params.toString()}`;
}

/**
 * Exchanges an authorization code for a short-lived access token.
 */
export async function exchangeCodeForToken(
  config: MetaOAuthConfig,
  code: string
): Promise<MetaOAuthTokenResponse> {
  const client = new MetaGraphClient();

  return client.get<MetaOAuthTokenResponse>('/oauth/access_token', {
    client_id: config.clientId,
    redirect_uri: config.redirectUri,
    client_secret: config.clientSecret,
    code,
  });
}

/**
 * Utility to generate a secure random state for CSRF protection.
 */
export function generateOAuthState(): string {
  return crypto.randomBytes(32).toString('hex');
}
