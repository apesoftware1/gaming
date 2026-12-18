import { motion } from 'motion/react';
import { StationStatusBadge } from './StationStatusBadge';
import { StationSpecs } from './StationSpecs';
import { StationReserveButton } from './StationReserveButton';
import { getStationTypePresentation } from './stationPresentation';

export const StationCard = ({ station, availability, onReserve }) => {
  const { label: typeLabel, icon: TypeIcon } = getStationTypePresentation(station.type);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      className="group bg-[#171717] rounded-2xl border border-white/10 hover:border-[#E10600] overflow-hidden transition-all duration-500 hover:shadow-[0_20px_40px_rgba(225,6,0,0.3)] flex flex-col justify-between"
    >
      {/* Type Header (the API exposes no station photography, so the header shows the
          station's type icon rather than implying a photo of the real station) */}
      <div className="relative h-40 overflow-hidden bg-black flex items-center justify-center">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(225,6,0,0.28),transparent_65%)]" />
        <TypeIcon className="relative w-16 h-16 text-[#E10600] opacity-80 group-hover:scale-110 transition-transform duration-700" />

        <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-10">
          <span className="px-3 py-1 bg-black/80 backdrop-blur-md rounded-lg border border-white/10 font-heading font-extrabold text-gray-300 text-xs uppercase tracking-wider">
            {station.code}
          </span>
          <StationStatusBadge status={station.status} />
        </div>

        <div className="absolute bottom-3 left-4 right-4 z-10">
          <h3 className="font-heading font-black text-lg text-white uppercase tracking-wider">
            {station.name}
          </h3>
          <p className="text-[10px] font-heading font-bold text-gray-400 uppercase tracking-widest">
            {typeLabel}
          </p>
        </div>
      </div>

      {/* Operational details */}
      <div className="p-5 space-y-4 flex-1 flex flex-col justify-between">
        <div className="space-y-3">
          <StationSpecs station={station} availability={availability} />
          {station.description && (
            <p className="text-gray-400 text-xs leading-relaxed border-t border-white/5 pt-3">
              {station.description}
            </p>
          )}
        </div>

        <StationReserveButton station={station} onReserve={onReserve} />
      </div>
    </motion.div>
  );
};
