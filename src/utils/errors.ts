import axios from 'axios';

/**
 * Canonical error categories surfaced to the UI.
 *
 * Keeping the set small lets the UI layer render copy without inspecting the
 * underlying HTTP status — components can branch on `code` if they need to,
 * but most just show `message`.
 */
export type ApiErrorCode =
  | 'NETWORK'
  | 'TIMEOUT'
  | 'CANCELLED'
  | 'NOT_FOUND'
  | 'RATE_LIMITED'
  | 'SERVER'
  | 'CLIENT'
  | 'UNKNOWN';

export class ApiError extends Error {
  public readonly code: ApiErrorCode;
  public readonly status?: number;
  public readonly cause?: unknown;

  constructor(code: ApiErrorCode, message: string, status?: number, cause?: unknown) {
    super(message);
    this.name = 'ApiError';
    this.code = code;
    this.status = status;
    this.cause = cause;
  }
}

const friendlyMessage = (code: ApiErrorCode, status?: number): string => {
  switch (code) {
    case 'NETWORK':
      return 'Looks like you are offline. Check your connection and try again.';
    case 'TIMEOUT':
      return 'The request took too long. Please try again.';
    case 'CANCELLED':
      return 'Request cancelled.';
    case 'NOT_FOUND':
      return 'We could not find what you were looking for.';
    case 'RATE_LIMITED':
      return 'You are doing that a bit too fast — give it a moment and retry.';
    case 'SERVER':
      return 'Open Library is having a rough moment. Please try again shortly.';
    case 'CLIENT':
      return status ? `Request failed (${status}).` : 'Request failed.';
    case 'UNKNOWN':
    default:
      return 'Something unexpected happened. Please try again.';
  }
};

/**
 * Normalizes any thrown value (axios error, plain Error, string, etc.) into
 * an {@link ApiError} with a stable shape. Components and stores should rely
 * on this rather than try/catch with type guards everywhere.
 */
export const normalizeError = (error: unknown): ApiError => {
  if (error instanceof ApiError) {
    return error;
  }

  if (axios.isCancel(error)) {
    return new ApiError('CANCELLED', friendlyMessage('CANCELLED'), undefined, error);
  }

  if (axios.isAxiosError(error)) {
    if (error.code === 'ECONNABORTED') {
      return new ApiError('TIMEOUT', friendlyMessage('TIMEOUT'), undefined, error);
    }

    if (error.code === 'ERR_CANCELED') {
      return new ApiError('CANCELLED', friendlyMessage('CANCELLED'), undefined, error);
    }

    if (!error.response) {
      return new ApiError('NETWORK', friendlyMessage('NETWORK'), undefined, error);
    }

    const status = error.response.status;
    if (status === 404) {
      return new ApiError('NOT_FOUND', friendlyMessage('NOT_FOUND'), status, error);
    }
    if (status === 429) {
      return new ApiError('RATE_LIMITED', friendlyMessage('RATE_LIMITED'), status, error);
    }
    if (status >= 500) {
      return new ApiError('SERVER', friendlyMessage('SERVER'), status, error);
    }
    if (status >= 400) {
      return new ApiError('CLIENT', friendlyMessage('CLIENT', status), status, error);
    }
  }

  if (error instanceof Error) {
    return new ApiError('UNKNOWN', error.message || friendlyMessage('UNKNOWN'), undefined, error);
  }

  return new ApiError('UNKNOWN', friendlyMessage('UNKNOWN'), undefined, error);
};

/** Convenience helper for UI layers that just need a string. */
export const getErrorMessage = (error: unknown): string => normalizeError(error).message;

/** Whether an error represents a user-cancelled request (not worth surfacing). */
export const isCancelledError = (error: unknown): boolean =>
  normalizeError(error).code === 'CANCELLED';
