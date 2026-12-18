/**
 * The booking status machine the backend enforces (verified M7 contract):
 * PENDING → CONFIRMED | CANCELLED, and CONFIRMED → COMPLETED | NO_SHOW | CANCELLED.
 * Anything else is refused with 409 BOOKING_STATUS_TRANSITION_INVALID, and repeating the
 * current status is refused with 409 BOOKING_STATUS_UNCHANGED. CANCELLED, COMPLETED and
 * NO_SHOW are terminal. A reason is required when cancelling.
 */
const TRANSITIONS = {
  PENDING: ['CONFIRMED', 'CANCELLED'],
  CONFIRMED: ['COMPLETED', 'NO_SHOW', 'CANCELLED'],
  CANCELLED: [],
  COMPLETED: [],
  NO_SHOW: [],
};

export const bookingTransitionsFor = (status) =>
  TRANSITIONS[String(status ?? '').toUpperCase()] ?? [];

export const isCancellation = (nextStatus) => String(nextStatus ?? '').toUpperCase() === 'CANCELLED';

/** The operator-facing label for a target status, reusing the customer status wording. */
export const BOOKING_ACTION_LABELS = {
  CONFIRMED: 'Confirm booking',
  COMPLETED: 'Mark completed',
  NO_SHOW: 'Mark no-show',
  CANCELLED: 'Cancel booking',
};
