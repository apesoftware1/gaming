import { SectionStateMessage } from '../ui/SectionStateMessage';
import { StationCard } from './StationCard';

export const StationGrid = ({ stations, availabilityIndex, onReserve }) => {
  if (stations.length === 0) {
    return (
      <SectionStateMessage
        tone="empty"
        title="Nothing in this setup"
        message="No stations of this type are published right now."
      />
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {stations.map((station) => (
        <StationCard
          key={station.id}
          station={station}
          availability={availabilityIndex.get(station.id)}
          onReserve={onReserve}
        />
      ))}
    </div>
  );
};
