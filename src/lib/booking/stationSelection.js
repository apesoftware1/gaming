import { getStationBookingEligibility } from './stationEligibility';

/**
 * Resolves what the booking modal should preselect from whatever the caller passed.
 * A caller may supply a station id (from the station directory) or a station type
 * (from the quick booking CTA). With no hint, prefer the first bookable station so
 * the form opens ready to use, and fall back to the first station so an unbookable
 * catalogue still opens with an explicit explanation rather than a blank form.
 */
export const resolveInitialStationId = (stations, preferredSelection) => {
  if (!stations.length) return null;

  if (preferredSelection) {
    const byId = stations.find((station) => station.id === preferredSelection);
    if (byId) return byId.id;
    const byType = stations.find((station) => station.type === preferredSelection);
    if (byType) return byType.id;
  }

  const firstBookable = stations.find(
    (station) => getStationBookingEligibility(station).eligible,
  );
  return (firstBookable ?? stations[0]).id;
};
