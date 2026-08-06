import React from 'react';
import { GAMING_STATIONS } from '../../data/mockData';
import { GamingStation } from '../../types';
import { Cpu, CheckCircle2 } from 'lucide-react';

interface StationSelectorProps {
  selectedStationId: string;
  onSelectStation: (station: GamingStation) => void;
}

export const StationSelector: React.FC<StationSelectorProps> = ({
  selectedStationId,
  onSelectStation,
}) => {
  return (
    <div className="space-y-3">
      <label className="block text-[10px] font-heading font-bold text-gray-400 uppercase tracking-wider">
        SELECT YOUR BATTLE RIG OR LOUNGE *
      </label>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-64 overflow-y-auto pr-1">
        {GAMING_STATIONS.map((st) => {
          const isSelected = selectedStationId === st.id;
          const isAvailable = st.status === 'available';

          return (
            <div
              key={st.id}
              onClick={() => isAvailable && onSelectStation(st)}
              className={`p-3 rounded-xl border transition-all cursor-pointer flex items-center justify-between gap-2 ${
                isSelected
                  ? 'bg-[#E10600]/15 border-[#E10600] text-white shadow-[0_0_15px_rgba(225,6,0,0.3)]'
                  : isAvailable
                  ? 'bg-black/60 border-white/10 hover:border-white/30 text-gray-300'
                  : 'bg-white/5 border-white/5 text-gray-500 cursor-not-allowed'
              }`}
            >
              <div className="space-y-1 overflow-hidden">
                <div className="flex items-center gap-2">
                  <span className="font-heading font-extrabold text-xs uppercase truncate text-white">
                    {st.name}
                  </span>
                </div>
                <p className="text-[10px] text-gray-400 truncate">{st.gpu} • {st.monitor}</p>
              </div>

              <div className="shrink-0 text-right">
                <span className="text-xs font-heading font-black text-[#E10600]">
                  {st.hourlyRate}
                </span>
                {isSelected && (
                  <CheckCircle2 className="w-4 h-4 text-[#E10600] mt-1 ml-auto" />
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
