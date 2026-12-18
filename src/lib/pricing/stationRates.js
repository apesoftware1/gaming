/**
 * Groups stations by type and reports the distinct configured hourly rates for each type.
 * The backend is the pricing authority: this helper only surfaces `hourlyRateMinor` values
 * the API actually returned, and never derives, estimates or invents a price. Types with no
 * configured rate are reported with an empty `rates` array so the UI can say so honestly.
 */
export const groupStationRates = (stations = []) => {
  const grouped = new Map();

  for (const station of stations) {
    const type = station.type ?? 'UNKNOWN';
    if (!grouped.has(type)) grouped.set(type, new Set());
    if (Number.isInteger(station.hourlyRateMinor)) {
      grouped.get(type).add(station.hourlyRateMinor);
    }
  }

  return [...grouped.entries()].map(([type, rates]) => ({
    type,
    rates: [...rates].sort((a, b) => a - b),
  }));
};
