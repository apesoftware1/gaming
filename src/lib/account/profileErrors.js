import { ApiError } from '../api/ApiError';

/**
 * Backend refusals mapped to what the customer can act on. `VALIDATION_FAILED` is handled field
 * by field via `ApiError.fieldErrors`, so this map only covers the refusals that have no field.
 */
export const PROFILE_ERROR_MESSAGES = {
  UNAUTHENTICATED: 'Your session has expired — please sign in again.',
  VALIDATION_FAILED: 'Some details were not accepted. Please check them and try again.',
  RATE_LIMITED: 'Too many attempts — please wait a moment and try again.',
};

const RATE_LIMIT_FALLBACK = 'Too many attempts — please wait a moment and try again.';

/** Falls back to the backend's own message so a refusal is never silently swallowed. */
export const describeProfileError = (
  error,
  fallback = 'We could not save your profile right now. Please try again.',
) => {
  if (error instanceof ApiError) {
    if (error.statusCode === 429) return PROFILE_ERROR_MESSAGES.RATE_LIMITED ?? RATE_LIMIT_FALLBACK;
    return PROFILE_ERROR_MESSAGES[error.code] ?? error.message;
  }
  return fallback;
};
