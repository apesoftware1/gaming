import { apiRequest } from '../client';
import { encodeId } from './staffQuery';

/**
 * Booking status operations (STAFF).
 *
 * CONTRACT LIMITATION — re-checked 2026-12-09 against the project's verified API contract and
 * confirmed against every reachable source: the ONLY documented staff booking endpoint is
 * `POST /api/v1/staff/bookings/{id}/status`. There is NO documented staff booking-LIST
 * endpoint, so no `GET /api/v1/staff/bookings` request is made here, and the customer
 * `GET /api/v1/bookings` (a customer's own history) is deliberately NOT substituted. Booking
 * status changes therefore take the booking id/reference supplied by the operator.
 *
 * `paymentStatus` is never changed or inferred by this operation, and no refund is promised —
 * the backend returns the updated booking, which the caller re-reads.
 */
export const changeBookingStatus = (bookingId, { status, reason } = {}) =>
  apiRequest(`/staff/bookings/${encodeId(bookingId)}/status`, {
    method: 'POST',
    body: reason ? { status, reason } : { status },
  });
