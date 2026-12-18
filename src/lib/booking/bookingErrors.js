import { ApiError } from '../api/ApiError';

// Codes raised when the station itself cannot be priced/created online. They are
// configuration problems, not input problems, so they share one message.
const STATION_ONLINE_BOOKING_BLOCKED_CODES = new Set([
  'BOOKING_STATION_RATE_NOT_CONFIGURED',
  'BOOKING_STATION_RATE_INVALID',
  'BOOKING_PRICE_NOT_POSITIVE',
  'BOOKING_PRICE_EXCEEDS_LIMIT',
]);

/**
 * Turns a failed booking creation into an actionable sentence, branching on the
 * backend error code — never the message. `needsAnotherSlot` tells the caller to
 * refresh availability instead of blaming the customer's input.
 */
export const describeBookingError = (error) => {
  if (!(error instanceof ApiError)) {
    return { message: 'We could not create your booking. Please try again.', needsAnotherSlot: false };
  }

  if (STATION_ONLINE_BOOKING_BLOCKED_CODES.has(error.code)) {
    return {
      message: 'Online booking is unavailable for this station right now. Please book at the desk.',
      needsAnotherSlot: false,
    };
  }

  switch (error.code) {
    case 'BOOKING_INTERVAL_UNAVAILABLE':
      return { message: 'That time was just taken. Please pick another slot.', needsAnotherSlot: true };
    case 'STATION_NOT_FOUND':
      return { message: 'That station is no longer available. Please choose another.', needsAnotherSlot: false };
    case 'UNAUTHENTICATED':
      return { message: 'Please sign in to complete your booking.', needsAnotherSlot: false };
    case 'RATE_LIMITED':
      return {
        message: `Too many attempts. Please wait ${error.details?.retryAfterSeconds ?? 'a few'} seconds and try again.`,
        needsAnotherSlot: false,
      };
    case 'VALIDATION_FAILED':
      return { message: 'Please review your selection and try again.', needsAnotherSlot: false };
    case 'IDEMPOTENCY_KEY_CONFLICT':
      return { message: 'This booking was already sent. Please refresh and try again.', needsAnotherSlot: false };
    default:
      return {
        message: error.message || 'We could not create your booking. Please try again.',
        needsAnotherSlot: false,
      };
  }
};
