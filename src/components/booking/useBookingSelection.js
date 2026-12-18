'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useApiResource } from '../../lib/api/useApiResource';
import { getStationAvailability, getVenueDate, listStations } from '../../lib/api/stationsApi';
import { getStationBookingEligibility } from '../../lib/booking/stationEligibility';
import { resolveInitialStationId } from '../../lib/booking/stationSelection';
import { listDurationOptions } from '../../lib/booking/bookingTime';

/**
 * Owns what the customer has chosen — station, date, duration and start slot — plus the
 * live availability for that combination. Choosing anything new clears the selected slot
 * and tells the caller the previous booking intent no longer applies.
 */
export const useBookingSelection = ({ preferredSelection, onSelectionChanged }) => {
  const stationsResource = useApiResource(() => listStations(), []);
  const stations = stationsResource.data ?? [];

  const [stationId, setStationId] = useState(null);
  const [date, setDate] = useState(() => getVenueDate());
  const [requestedDuration, setRequestedDuration] = useState(null);
  const [slotStart, setSlotStart] = useState(null);
  const hasPreselected = useRef(false);

  // Preselect once the live catalogue arrives, without overwriting a later choice.
  useEffect(() => {
    if (hasPreselected.current || !stations.length) return;
    hasPreselected.current = true;
    setStationId(resolveInitialStationId(stations, preferredSelection));
  }, [stations, preferredSelection]);

  const station = stations.find((item) => item.id === stationId) ?? null;
  const eligibility = getStationBookingEligibility(station);
  const durationOptions = useMemo(
    () => (station ? listDurationOptions(station.minBookingMinutes, station.maxBookingMinutes) : []),
    [station],
  );
  // Fall back to the smallest supported duration when the requested one does not fit.
  const durationMinutes = durationOptions.includes(requestedDuration)
    ? requestedDuration
    : durationOptions[0] ?? null;

  const availabilityResource = useApiResource(
    () =>
      station && durationMinutes
        ? getStationAvailability(date, { stationId: station.id, durationMinutes })
        : Promise.resolve(null),
    [station?.id, date, durationMinutes],
  );

  const slots = useMemo(() => {
    const entry = availabilityResource.data?.stations?.find((item) => item.stationId === station?.id);
    return entry?.slots ?? [];
  }, [availabilityResource.data, station?.id]);

  const changeSelection = useCallback(
    (apply) => {
      apply();
      setSlotStart(null);
      onSelectionChanged();
    },
    [onSelectionChanged],
  );

  const selectStation = useCallback(
    (nextId) => changeSelection(() => setStationId(nextId)),
    [changeSelection],
  );
  const selectDate = useCallback((nextDate) => changeSelection(() => setDate(nextDate)), [changeSelection]);
  const selectDuration = useCallback(
    (nextDuration) => changeSelection(() => setRequestedDuration(nextDuration)),
    [changeSelection],
  );

  return {
    stations,
    stationsStatus: stationsResource.status,
    stationsError: stationsResource.error,
    reloadStations: stationsResource.reload,
    station,
    eligibility,
    selectStation,
    date,
    selectDate,
    durationMinutes,
    durationOptions,
    selectDuration,
    slots,
    availabilityStatus: availabilityResource.status,
    reloadAvailability: availabilityResource.reload,
    slotStart,
    selectSlot: setSlotStart,
    clearSlot: useCallback(() => setSlotStart(null), []),
  };
};
