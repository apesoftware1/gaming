// Backend availability reason codes mapped to plain-language explanations, so a
// disabled slot says why rather than just appearing broken.
const REASON_LABELS = {
  STATION_NOT_OPERATIONAL: 'Station is not in service',
  ONLINE_BOOKING_DISABLED: 'Online booking is turned off',
  DURATION_NOT_SUPPORTED: 'This duration is not supported here',
  SLOT_IN_PAST: 'This time has already passed',
  INSUFFICIENT_TIME_BEFORE_CLOSING: 'Not enough time before closing',
  ALREADY_BOOKED: 'Already booked',
};

export const describeAvailabilityReason = (reason) =>
  reason ? REASON_LABELS[reason] ?? 'Unavailable' : null;
