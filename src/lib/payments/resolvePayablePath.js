const RESOURCE_SEGMENT_BY_PAYABLE_TYPE = {
  BOOKING: 'bookings',
  FOOD_ORDER: 'food-orders',
  TOURNAMENT_REGISTRATION: 'tournament-registrations',
};

/**
 * Maps a payable type to its REST resource. Returns null for anything we do not
 * recognise so callers can render a "recover" state instead of guessing a URL.
 */
export const resolvePayablePath = (payableType, payableId) => {
  const resourceSegment = RESOURCE_SEGMENT_BY_PAYABLE_TYPE[String(payableType ?? '').toUpperCase()];
  if (!resourceSegment || !payableId) return null;
  return `/${resourceSegment}/${payableId}`;
};
