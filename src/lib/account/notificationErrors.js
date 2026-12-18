import { ApiError } from '../api/ApiError';

/**
 * Refusals from the notification endpoints mapped to what the customer can act on. The
 * non-markable case is the documented broadcast behaviour, not an error the customer caused.
 */
export const NOTIFICATION_ERROR_MESSAGES = {
  UNAUTHENTICATED: 'Your session has expired — please sign in again.',
  NOTIFICATION_NOT_FOUND: 'That notification is no longer on your account.',
  NOTIFICATION_NOT_MARKABLE: 'This is a venue announcement, so there is nothing to mark as read.',
  RATE_LIMITED: 'Too many attempts — please wait a moment and try again.',
};

/** Falls back to the backend's own message so a refusal is never silently swallowed. */
export const describeNotificationError = (
  error,
  fallback = 'We could not update your notifications right now. Please try again.',
) => {
  if (error instanceof ApiError) {
    if (error.statusCode === 429) return NOTIFICATION_ERROR_MESSAGES.RATE_LIMITED;
    return NOTIFICATION_ERROR_MESSAGES[error.code] ?? error.message;
  }
  return fallback;
};
