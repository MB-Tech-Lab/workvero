import { META_API_VERSION } from '../types';
import { normalizeMetaError } from '../errors';

export interface MetaClientOptions {
  accessToken?: string;
  version?: string;
}

export class MetaGraphClient {
  private baseUrl: string;
  private accessToken?: string;

  constructor(options?: MetaClientOptions) {
    const version = options?.version || META_API_VERSION;
    this.baseUrl = `https://graph.facebook.com/${version}`;
    this.accessToken = options?.accessToken;
  }

  public async get<T>(path: string, params?: Record<string, any>): Promise<T> {
    const query = new URLSearchParams();
    if (params) {
      for (const [key, value] of Object.entries(params)) {
        if (value !== undefined && value !== null) {
          query.append(key, typeof value === 'object' ? JSON.stringify(value) : String(value));
        }
      }
    }

    return this.request<T>(`${path}?${query.toString()}`, { method: 'GET' });
  }

  public async post<T>(path: string, body?: any, isUrlEncoded = false): Promise<T> {
    const headers: Record<string, string> = {};
    let requestBody: any;

    if (body) {
      if (isUrlEncoded) {
        headers['Content-Type'] = 'application/x-www-form-urlencoded';
        const params = new URLSearchParams();
        for (const [key, value] of Object.entries(body)) {
          if (value !== undefined && value !== null) {
            params.append(key, String(value));
          }
        }
        requestBody = params.toString();
      } else {
        headers['Content-Type'] = 'application/json';
        requestBody = JSON.stringify(body);
      }
    }

    return this.request<T>(path, {
      method: 'POST',
      headers,
      body: requestBody,
    });
  }

  public async delete<T>(path: string): Promise<T> {
    return this.request<T>(path, { method: 'DELETE' });
  }

  private async request<T>(path: string, init: RequestInit): Promise<T> {
    const url = path.startsWith('http') ? path : `${this.baseUrl}${path.startsWith('/') ? path : `/${path}`}`;

    const headers = new Headers(init.headers);
    if (this.accessToken && !headers.has('Authorization')) {
      headers.set('Authorization', `Bearer ${this.accessToken}`);
    }

    try {
      const response = await fetch(url, {
        ...init,
        headers,
      });

      const data = await response.json().catch(() => null);

      if (!response.ok) {
        throw normalizeMetaError(data, `Meta API HTTP ${response.status}`);
      }

      return data as T;
    } catch (err: any) {
      // Re-throw ProviderError, otherwise wrap network errors
      if (err.code) {
        throw err;
      }
      throw normalizeMetaError(null, err.message || 'Network error connecting to Meta Graph API');
    }
  }
}
