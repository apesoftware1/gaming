import React from 'react';
import { motion } from 'motion/react';
import { Cpu, Monitor, HardDrive, Gamepad2, Sparkles, CheckCircle2 } from 'lucide-react';
import { GamingStation } from '../../types';

interface StationCardProps {
  station: GamingStation;
  onReserve: (station: GamingStation) => void;
}

export const StationCard: React.FC<StationCardProps> = ({ station, onReserve }) => {
  const getStatusBadge = (status: GamingStation['status']) => {
    switch (status) {
      case 'available':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 text-xs font-bold">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            AVAILABLE
          </span>
        );
      case 'occupied':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/20 border border-amber-500/40 text-amber-400 text-xs font-bold">
            <span className="w-2 h-2 rounded-full bg-amber-400" />
            IN USE
          </span>
        );
      case 'reserved':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-500/20 border border-purple-500/40 text-purple-300 text-xs font-bold">
            <span className="w-2 h-2 rounded-full bg-purple-400" />
            RESERVED
          </span>
        );
      default:
        return null;
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      className="group bg-[#171717] rounded-2xl border border-white/10 hover:border-[#E10600] overflow-hidden transition-all duration-500 hover:shadow-[0_20px_40px_rgba(225,6,0,0.3)] flex flex-col justify-between"
    >
      {/* Station Image Header */}
      <div className="relative h-52 sm:h-60 overflow-hidden bg-black">
        <img
          src={station.image}
          alt={station.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-80 group-hover:opacity-100"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#171717] via-transparent to-black/60" />

        {/* Top Badges */}
        <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-10">
          <span className="px-3 py-1 bg-black/80 backdrop-blur-md rounded-lg border border-white/10 font-heading font-extrabold text-[#E10600] text-xs uppercase tracking-wider">
            {station.hourlyRate}
          </span>
          {getStatusBadge(station.status)}
        </div>

        {/* Station Name */}
        <div className="absolute bottom-3 left-4 right-4 z-10">
          <h3 className="font-heading font-black text-xl text-white uppercase tracking-wider text-glow-red">
            {station.name}
          </h3>
        </div>
      </div>

      {/* Station Specs Details */}
      <div className="p-5 space-y-4 flex-1 flex flex-col justify-between">
        <div className="space-y-2 text-xs">
          <div className="flex items-center gap-2 text-gray-300">
            <Cpu className="w-4 h-4 text-[#E10600] shrink-0" />
            <span className="font-semibold text-white">GPU:</span> {station.gpu}
          </div>
          <div className="flex items-center gap-2 text-gray-300">
            <HardDrive className="w-4 h-4 text-[#E10600] shrink-0" />
            <span className="font-semibold text-white">CPU/RAM:</span> {station.cpu} | {station.ram}
          </div>
          <div className="flex items-center gap-2 text-gray-300">
            <Monitor className="w-4 h-4 text-[#E10600] shrink-0" />
            <span className="font-semibold text-white">Display:</span> {station.monitor}
          </div>
          <div className="flex items-start gap-2 text-gray-300">
            <Gamepad2 className="w-4 h-4 text-[#E10600] shrink-0 mt-0.5" />
            <span className="font-semibold text-white">Gear:</span> {station.peripherals}
          </div>
        </div>

        {/* Popular Games Tags */}
        <div className="space-y-1.5 pt-2 border-t border-white/5">
          <span className="text-[10px] font-heading font-bold text-gray-400 uppercase tracking-widest block">
            POPULAR INSTALLED GAMES
          </span>
          <div className="flex flex-wrap gap-1.5">
            {station.popularGames.map((game, i) => (
              <span
                key={i}
                className="px-2 py-0.5 rounded bg-black/60 border border-white/10 text-[10px] font-medium text-gray-300"
              >
                {game}
              </span>
            ))}
          </div>
        </div>

        {/* Action Button */}
        <button
          onClick={() => onReserve(station)}
          disabled={station.status !== 'available'}
          className={`w-full py-3 mt-3 rounded-xl font-heading font-extrabold text-xs tracking-widest uppercase transition-all flex items-center justify-center gap-2 ${
            station.status === 'available'
              ? 'bg-[#E10600] hover:bg-red-700 text-white shadow-[0_0_15px_rgba(225,6,0,0.4)] hover:shadow-[0_0_25px_rgba(225,6,0,0.6)] cursor-pointer'
              : 'bg-white/5 text-gray-500 border border-white/10 cursor-not-allowed'
          }`}
        >
          {station.status === 'available' ? (
            <>
              <Sparkles className="w-4 h-4 text-yellow-300" />
              <span>RESERVE THIS RIG</span>
            </>
          ) : (
            <span>STATION OCCUPIED</span>
          )}
        </button>
      </div>
    </motion.div>
  );
};
