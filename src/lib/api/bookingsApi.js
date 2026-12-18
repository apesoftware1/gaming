import { apiRequest } from './client';
import { startCheckout } from '../payments/startCheckout';

const BOOKINGS_PATH = '/bookings';
const bookingPath = (bookingId) => `${BOOKINGS_PATH}/${encodeURIComponent(bookingId)}`;

/**
 * Creates a booking. The backend requires an Idempotency-Key so a retry of the same
 * intent cannot create a second booking, and it snapshots the price itself — the
 * client must never send an amount.
 */
export const createBooking = ({ stationId, startAt, endAt, idempotencyKey }) =>
  apiRequest(BOOKINGS_PATH, {
    method: 'POST',
    idempotencyKey,
    body: { stationId, startAt, endAt },
  });

export const getBooking = (bookingId) => apiRequest(bookingPath(bookingId));

export const listMyBookings = ({ page = 1, pageSize = 10 } = {}) =>
  apiRequest(`${BOOKINGS_PATH}?page=${page}&pageSize=${pageSize}`);

/**
 * Delegates to the shared checkout helper so the hosted-checkout call and the stored
 * pending-payment context are identical to every other payable type. Checkout never
 * proves payment — the booking must be re-read afterwards.
 */
export const startBookingCheckout = (bookingId) =>
  startCheckout({ payableType: 'BOOKING', payableId: bookingId });

/**
 * Service only. Cancellation is not surfaced in the customer UI until the
 * cancellation/refund policy is confirmed, but the endpoint is kept ready.
 */
export const cancelBooking = ({ bookingId, reason }) =>
  apiRequest(`${bookingPath(bookingId)}/cancel`, {
    method: 'POST',
    body: reason ? { reason } : {},
  });
