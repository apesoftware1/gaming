const OPERATIONAL_STATUS_LABELS = {
  AVAILABLE: 'available',
  IN_USE: 'in use',
  MAINTENANCE: 'under maintenance',
  OUT_OF_SERVICE: 'out of service',
};

// A station rate is only usable when the backend actually published a positive
// integer amount; null or a non-positive value means pricing was never configured.
const isConfiguredRate = (hourlyRateMinor) =>
  Number.isInteger(hourlyRateMinor) && hourlyRateMinor > 0;

/**
 * A station may only be advertised as bookable online when the backend says it is
 * operational, its online flag is set, and a positive hourly rate exists. Creation
 * would otherwise be refused with 409 BOOKING_STATION_RATE_NOT_CONFIGURED, so
 * presenting it as bookable would be misleading. Returns the reason it is blocked.
 */
export const getStationBookingEligibility = (station) => {
  if (!station) {
    return { eligible: false, reason: 'Choose a station to see its bookable times.' };
  }
  if (station.status !== 'AVAILABLE') {
    const statusLabel = OPERATIONAL_STATUS_LABELS[station.status] ?? 'not available';
    return { eligible: false, reason: `This station is ${statusLabel} right now.` };
  }
  if (station.onlineBookable !== true) {
    return {
      eligible: false,
      reason: 'Online booking is switched off for this station — please book at the desk.',
    };
  }
  if (!isConfiguredRate(station.hourlyRateMinor)) {
    return {
      eligible: false,
      reason: 'This station has no hourly rate configured yet, so it cannot be booked online.',
    };
  }
  return { eligible: true, reason: null };
};
