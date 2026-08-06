import React from 'react';
import { motion } from 'motion/react';
import { Calendar, Clock, Users, Trophy, ChevronRight, Zap } from 'lucide-react';
import { Tournament } from '../../types';
import { PrizePool } from './PrizePool';

interface TournamentCardProps {
  tournament: Tournament;
  onRegister: (tournament: Tournament) => void;
}

export const TournamentCard: React.FC<TournamentCardProps> = ({ tournament, onRegister }) => {
  const isFull = tournament.slotsLeft === 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      className={`group bg-[#171717] rounded-2xl border ${
        tournament.featured ? 'border-[#E10600] shadow-[0_0_30px_rgba(225,6,0,0.3)]' : 'border-white/10 hover:border-[#E10600]'
      } overflow-hidden transition-all duration-300 flex flex-col justify-between`}
    >
      <div className="relative h-48 overflow-hidden bg-black">
        <img
          src={tournament.image}
          alt={tournament.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-80 group-hover:opacity-100"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#171717] via-transparent to-black/60" />

        <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-10">
          <span className="px-2.5 py-1 rounded bg-black/80 font-heading font-extrabold text-[10px] text-gray-300 uppercase tracking-widest border border-white/10">
            {tournament.game}
          </span>
          <PrizePool amount={tournament.prizePool} />
        </div>

        <div className="absolute bottom-3 left-4 right-4 z-10">
          <h3 className="font-heading font-black text-xl text-white uppercase tracking-wider text-glow-red">
            {tournament.title}
          </h3>
        </div>
      </div>

      <div className="p-5 space-y-4 flex-1 flex flex-col justify-between">
        <div className="space-y-2.5 text-xs text-gray-300">
          <div className="flex items-center justify-between border-b border-white/5 pb-2">
            <span className="flex items-center gap-1.5 text-gray-400">
              <Calendar className="w-3.5 h-3.5 text-[#E10600]" /> Date & Time
            </span>
            <span className="font-heading font-bold text-white">{tournament.date} @ {tournament.time}</span>
          </div>

          <div className="flex items-center justify-between border-b border-white/5 pb-2">
            <span className="flex items-center gap-1.5 text-gray-400">
              <Users className="w-3.5 h-3.5 text-[#E10600]" /> Format & Slots
            </span>
            <span className="font-heading font-bold text-white">
              {tournament.format} ({tournament.slotsLeft} slots left)
            </span>
          </div>

          <div className="flex items-center justify-between pb-1">
            <span className="flex items-center gap-1.5 text-gray-400">
              <Zap className="w-3.5 h-3.5 text-[#E10600]" /> Entry Fee
            </span>
            <span className="font-heading font-bold text-[#E10600] text-sm">{tournament.entryFee}</span>
          </div>
        </div>

        {/* Progress Bar for Slots */}
        <div className="space-y-1">
          <div className="flex justify-between text-[10px] font-bold text-gray-400 uppercase">
            <span>SLOTS FILLED</span>
            <span>{tournament.totalSlots - tournament.slotsLeft} / {tournament.totalSlots}</span>
          </div>
          <div className="w-full h-1.5 bg-black rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-red-600 to-[#E10600] rounded-full"
              style={{
                width: `${((tournament.totalSlots - tournament.slotsLeft) / tournament.totalSlots) * 100}%`,
              }}
            />
          </div>
        </div>

        <button
          onClick={() => onRegister(tournament)}
          disabled={isFull}
          className={`w-full py-3 mt-2 rounded-xl font-heading font-extrabold text-xs tracking-widest uppercase transition-all flex items-center justify-center gap-2 ${
            !isFull
              ? 'bg-[#E10600] hover:bg-red-700 text-white shadow-[0_0_15px_rgba(225,6,0,0.4)] cursor-pointer'
              : 'bg-white/5 text-gray-500 border border-white/10 cursor-not-allowed'
          }`}
        >
          <span>{isFull ? 'SLOTS FULL' : 'REGISTER NOW'}</span>
          {!isFull && <ChevronRight className="w-4 h-4" />}
        </button>
      </div>
    </motion.div>
  );
};
