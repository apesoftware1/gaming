import { useMemo } from 'react';
import { useApiResource } from '../../lib/api/useApiResource';
import { listStations } from '../../lib/api/stationsApi';
import { SectionStateMessage } from '../ui/SectionStateMessage';
import { StatCounter } from '../ui/StatCounter';

// Only figures that can be derived from the backend station data are shown here, and
// each is labelled with exactly what it counts. Claims such as fibre speed or
// tournaments hosted have no backend source, so they are no longer displayed.
const STAT_DEFINITIONS = [
  { type: 'PC', label: 'Gaming PCs' },
  { type: 'CONSOLE', label: 'Console Stations' },
  { type: 'SIM_RACING', label: 'Sim Racing Rigs' },
  { type: 'VR', label: 'VR Stations' },
];

export const StatCountersBanner = () => {
  const { data, status, reload } = useApiResource(() => listStations(), []);

  const counts = useMemo(() => {
    const tally = {};
    for (const station of data ?? []) {
      tally[station.type] = (tally[station.type] ?? 0) + 1;
    }
    return tally;
  }, [data]);

  if (status === 'loading') {
    return (
      <div className="rounded-2xl border border-white/10 bg-[#171717]/80 p-8 text-center">
        <span className="text-xs font-heading font-bold text-gray-400 uppercase tracking-widest">
          Loading venue statistics…
        </span>
      </div>
    );
  }

  if (status === 'error') {
    return (
      <SectionStateMessage
        tone="error"
        title="Venue statistics unavailable"
        message="We could not load the venue's live station counts right now."
        onRetry={reload}
      />
    );
  }

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 bg-[#171717]/80 p-8 rounded-2xl border border-white/10 shadow-[0_10px_30px_rgba(0,0,0,0.8)] backdrop-blur-md">
      {STAT_DEFINITIONS.map((definition) => (
        <StatCounter
          key={definition.type}
          value={counts[definition.type] ?? 0}
          label={definition.label}
        />
      ))}
    </div>
  );
};
