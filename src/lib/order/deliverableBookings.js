// The backend is the sole authority on whether a booking can receive station delivery.
// This only narrows the customer's own bookings down to those that could plausibly
// qualify (accepted by the venue and linked to a station) so an impossible delivery
// option is never offered. A booking the backend later refuses is still surfaced to the
// customer as FOOD_ORDER_BOOKING_NOT_DELIVERABLE.
const DELIVERABLE_BOOKING_STATUSES = new Set(['CONFIRMED']);

export const isBookingDeliverable = (booking) => {
  if (!booking?.id || !booking?.stationId) return false;
  return DELIVERABLE_BOOKING_STATUSES.has(String(booking.status).toUpperCase());
};

export const selectDeliverableBookings = (bookings = []) =>
  (Array.isArray(bookings) ? bookings : []).filter(isBookingDeliverable);
