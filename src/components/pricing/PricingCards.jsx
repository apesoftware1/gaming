'use client';

import { useMemo } from 'react';
import { useApiResource } from '../../lib/api/useApiResource';
import { listStations } from '../../lib/api/stationsApi';
import { groupStationRates } from '../../lib/pricing/stationRates';
import { SectionStateMessage } from '../ui/SectionStateMessage';
import { StationRateCard } from './StationRateCard';

// Rates come from the live station catalogue, so marketing pricing can never contradict the
// backend. When a station type has no configured rate, the card says so instead of guessing.
export const PricingCards = () => {
  const stationsResource = useApiResource(() => listStations(), []);
  const groups = useMemo(
    () => groupStationRates(stationsResource.data ?? []),
    [stationsResource.data],
  );

  if (stationsResource.status === 'loading') {
    return (
      <SectionStateMessage
        tone="loading"
        title="Loading rates"
        message="Fetching the venue's current hourly station rates."
      />
    );
  }

  if (stationsResource.status === 'error') {
    return (
      <SectionStateMessage
        tone="error"
        title="Rates unavailable"
        message="We could not load the current station rates. Please try again."
        onRetry={stationsResource.reload}
      />
    );
  }

  if (groups.length === 0) {
    return (
      <SectionStateMessage
        tone="empty"
        title="No stations published"
        message="Hourly rates will appear here once the venue publishes its station catalogue."
      />
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
      {groups.map((group, index) => (
        <StationRateCard key={group.type} type={group.type} rates={group.rates} index={index} />
      ))}
    </div>
  );
};
