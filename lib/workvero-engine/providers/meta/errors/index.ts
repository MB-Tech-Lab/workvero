import { ProviderError } from '../../../core/errors';
import { MetaGraphErrorPayload } from '../types';

export function normalizeMetaError(payload: any, defaultMessage: string = 'Meta API Error'): ProviderError {
  if (!payload || !payload.error) {
    return new ProviderError(defaultMessage, 'UNKNOWN_META_ERROR', { statusCode: 500 });
  }

  const err = payload as MetaGraphErrorPayload;
  const message = err.error.error_user_msg || err.error.message || defaultMessage;
  const code = err.error.code;
  const subcode = err.error.error_subcode;

  let workveroCode = 'META_ERROR';
  let httpStatus = 500;

  // Meta Error Codes Mapping
  // See: https://developers.facebook.com/docs/graph-api/guides/error-handling
  if (code === 190) {
    workveroCode = 'AUTH_ERROR';
    httpStatus = 401;
    if (subcode === 463) {
      workveroCode = 'TOKEN_EXPIRED';
    } else if (subcode === 460) {
      workveroCode = 'PASSWORD_CHANGED';
    }
  } else if (code === 10 || code === 200 || code === 210) {
    workveroCode = 'PERMISSION_DENIED';
    httpStatus = 403;
  } else if (code === 17) {
    workveroCode = 'RATE_LIMIT_EXCEEDED';
    httpStatus = 429;
  } else if (code === 2) {
    workveroCode = 'PROVIDER_UNAVAILABLE';
    httpStatus = 503;
  } else if (code === 100) {
    workveroCode = 'INVALID_REQUEST';
    httpStatus = 400;
  } else if (code >= 200 && code <= 299) {
    workveroCode = 'AUTHORIZATION_ERROR';
    httpStatus = 403;
  }

  // Preserve trace ID if available for diagnostic purposes
  const fullMessage = err.error.fbtrace_id ? `${message} (Trace: ${err.error.fbtrace_id})` : message;

  return new ProviderError(fullMessage, workveroCode, { statusCode: httpStatus });
}
