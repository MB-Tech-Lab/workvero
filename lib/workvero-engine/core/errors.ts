export class ProviderError extends Error {
  public code: string;
  public details?: any;
  constructor(message: string, code: string, details?: any) {
    super(message);
    this.name = 'ProviderError';
    this.code = code;
    this.details = details;
  }
}

export class UnsupportedCapabilityError extends ProviderError {
  constructor(capability: string, provider: string) {
    super(`Capability '${capability}' is not supported by provider '${provider}'.`, 'UNSUPPORTED_CAPABILITY');
    this.name = 'UnsupportedCapabilityError';
  }
}

export class AccountNotFoundError extends ProviderError {
  constructor(message: string = 'Account not found') {
    super(message, 'ACCOUNT_NOT_FOUND');
    this.name = 'AccountNotFoundError';
  }
}
