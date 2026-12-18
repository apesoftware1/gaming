import { CheckCircle2, Lock } from 'lucide-react';
import { getStationTypePresentation } from '../stations/stationPresentation';
import { getStationBookingEligibility } from '../../lib/booking/stationEligibility';

const CARD_CLASS_NAME = (isSelected, isEligible) => {
  if (isSelected) return 'bg-[#E10600]/15 border-[#E10600] shadow-[0_0_15px_rgba(225,6,0,0.3)]';
  if (isEligible) return 'bg-black/60 border-white/10 hover:border-white/30';
  return 'bg-white/5 border-white/5';
};

/**
 * Live station directory. Every published station stays visible so customers can
 * browse the floor, but a station missing its online booking configuration is shown
 * as not bookable with the reason, instead of being hidden or falsely offered.
 */
export const StationSelector = ({ stations, selectedStationId, onSelectStation }) => (
  <div className="space-y-3">
    <label className="block text-[10px] font-heading font-bold text-gray-400 uppercase tracking-wider">
      SELECT YOUR STATION *
    </label>

    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-64 overflow-y-auto pr-1">
      {stations.map((station) => {
        const { eligible, reason } = getStationBookingEligibility(station);
        const { label: typeLabel } = getStationTypePresentation(station.type);
        const isSelected = selectedStationId === station.id;

        return (
          <button
            key={station.id}
            type="button"
            disabled={!eligible}
            title={eligible ? undefined : reason}
            onClick={() => onSelectStation(station.id)}
            className={`p-3 rounded-xl border text-left transition-all flex items-start justify-between gap-2 ${
              CARD_CLASS_NAME(isSelected, eligible)
            } ${eligible ? 'cursor-pointer' : 'cursor-not-allowed opacity-70'}`}
          >
            <div className="space-y-1 overflow-hidden">
              <span className={`font-heading font-extrabold text-xs uppercase truncate block ${eligible ? 'text-white' : 'text-gray-400'}`}>
                {station.name}
              </span>
              <p className="text-[10px] text-gray-400 truncate">
                {station.code} • {typeLabel}
              </p>
              {!eligible && (
                <p className="text-[10px] text-amber-400/90 line-clamp-2 flex items-start gap-1">
                  <Lock className="w-3 h-3 mt-0.5 shrink-0" />
                  <span>{reason}</span>
                </p>
              )}
            </div>

            {isSelected && <CheckCircle2 className="w-4 h-4 text-[#E10600] shrink-0" />}
          </button>
        );
      })}
    </div>
  </div>
);
