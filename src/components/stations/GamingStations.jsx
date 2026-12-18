import { useMemo, useState } from 'react';
import { Monitor, Sparkles } from 'lucide-react';
import { useApiResource } from '../../lib/api/useApiResource';
import { getStationAvailability, getVenueDate, listStations } from '../../lib/api/stationsApi';
import { SectionStateMessage } from '../ui/SectionStateMessage';
import { StationGrid } from './StationGrid';
import { StationTypeFilter } from './StationTypeFilter';
import { getStationTypePresentation, listStationTypes } from './stationPresentation';

const buildAvailabilityIndex = (availability) => {
  const index = new Map();
  for (const entry of availability?.stations ?? []) {
    const slots = entry.slots ?? [];
    index.set(entry.stationId, {
      total: slots.length,
      available: slots.filter((slot) => slot.available).length,
    });
  }
  return index;
};

export const GamingStations = ({ onSelectStation }) => {
  const [filterType, setFilterType] = useState('all');

  const stationsResource = useApiResource(() => listStations(), []);
  const availabilityResource = useApiResource(() => getStationAvailability(getVenueDate()), []);

  const stations = stationsResource.data ?? [];
  const availabilityIndex = useMemo(
    () => buildAvailabilityIndex(availabilityResource.data),
    [availabilityResource.data],
  );

  const filters = useMemo(
    () => [
      { id: 'all', label: 'All Setups', icon: Monitor },
      ...listStationTypes(stations).map((type) => ({ id: type, ...getStationTypePresentation(type) })),
    ],
    [stations],
  );

  const visibleStations =
    filterType === 'all' ? stations : stations.filter((station) => station.type === filterType);

  return (
    <section id="stations" className="py-24 bg-[#0A0A0A] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#171717] border border-[#E10600]/40 text-[#E10600] text-xs font-heading font-extrabold uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5 text-yellow-400" />
            <span>LIVE STATION DIRECTORY</span>
          </div>
          <h2 className="font-heading font-black text-3xl sm:text-4xl md:text-5xl text-white uppercase tracking-tight">
            GAMING <span className="text-[#E10600] text-glow-red">STATIONS</span>
          </h2>
          <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
            Browse every station on the floor with its live status and today's bookable slots.
          </p>
        </div>

        {stationsResource.status === 'loading' && (
          <SectionStateMessage tone="loading" title="Loading stations" />
        )}

        {stationsResource.status === 'error' && (
          <SectionStateMessage
            tone="error"
            title="Stations unavailable"
            message="We could not load the station list right now. Please try again in a moment."
            onRetry={stationsResource.reload}
          />
        )}

        {stationsResource.status === 'success' && stations.length === 0 && (
          <SectionStateMessage
            tone="empty"
            title="No stations published"
            message="No gaming stations are available to display at the moment."
          />
        )}

        {stationsResource.status === 'success' && stations.length > 0 && (
          <>
            <StationTypeFilter filters={filters} activeFilter={filterType} onSelect={setFilterType} />
            <StationGrid
              stations={visibleStations}
              availabilityIndex={availabilityIndex}
              onReserve={onSelectStation}
            />
          </>
        )}
      </div>
    </section>
  );
};
