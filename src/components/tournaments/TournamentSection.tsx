import React, { useState } from 'react';
import { TOURNAMENTS } from '../../data/mockData';
import { Tournament } from '../../types';
import { TournamentCard } from './TournamentCard';
import { TournamentRegisterModal } from './TournamentRegisterModal';
import { Trophy, Flame, Calendar, Users, Zap, ExternalLink, ListOrdered } from 'lucide-react';

interface TournamentSectionProps {
  onOpenTournamentPage?: () => void;
}

export const TournamentSection: React.FC<TournamentSectionProps> = ({ onOpenTournamentPage }) => {
  const [selectedTournament, setSelectedTournament] = useState<Tournament | null>(null);

  const featuredTournament = TOURNAMENTS.find((t) => t.featured) || TOURNAMENTS[0];
  const regularTournaments = TOURNAMENTS.filter((t) => t.id !== featuredTournament.id);

  return (
    <section id="tournaments" className="py-24 bg-[#0A0A0A] relative overflow-hidden">
      {/* Background Lighting */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#E10600]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#171717] border border-[#E10600]/40 text-[#E10600] text-xs font-heading font-extrabold uppercase tracking-widest">
            <Trophy className="w-3.5 h-3.5 text-yellow-400" />
            <span>LAN COMPETITIONS & PRIZE POOLS</span>
          </div>
          <h2 className="font-heading font-black text-3xl sm:text-4xl md:text-5xl text-white uppercase tracking-tight">
            CURRENT <span className="text-[#E10600] text-glow-red">TOURNAMENTS</span>
          </h2>
          <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
            Test your skills in structured weekend brackets. Broadcasted live on Twitch with shoutcasters and cash payouts.
          </p>

          {onOpenTournamentPage && (
            <div className="pt-2">
              <button
                onClick={onOpenTournamentPage}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#171717] hover:bg-[#E10600] text-white border border-[#E10600]/40 hover:border-[#E10600] font-heading font-black text-xs uppercase tracking-widest transition-all shadow-lg hover:shadow-[0_0_25px_rgba(225,6,0,0.6)] hover:scale-105"
              >
                <ListOrdered className="w-4 h-4 text-yellow-400" />
                <span>VIEW DEDICATED TOURNAMENT HUB & LEADERBOARDS</span>
                <ExternalLink className="w-4 h-4 ml-1" />
              </button>
            </div>
          )}
        </div>

        {/* Featured Big Banner */}
        <div className="relative rounded-3xl bg-[#171717] border-2 border-[#E10600] shadow-[0_0_50px_rgba(225,6,0,0.4)] overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
            {/* Banner Image */}
            <div className="lg:col-span-7 relative h-64 lg:h-96 bg-black overflow-hidden">
              <img
                src={featuredTournament.image}
                alt={featuredTournament.title}
                className="w-full h-full object-cover opacity-80 hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#171717]/40 to-[#171717]" />
              <div className="absolute top-4 left-4 px-3 py-1.5 rounded-full bg-[#E10600] text-white font-heading font-black text-xs uppercase tracking-widest shadow-lg flex items-center gap-1.5">
                <Flame className="w-4 h-4 text-yellow-300" />
                <span>FEATURED MAIN EVENT</span>
              </div>
            </div>

            {/* Banner Info */}
            <div className="lg:col-span-5 p-8 lg:p-10 space-y-6">
              <div className="space-y-2">
                <span className="text-xs font-heading font-extrabold text-[#E10600] uppercase tracking-widest">
                  {featuredTournament.game}
                </span>
                <h3 className="font-heading font-black text-3xl sm:text-4xl text-white uppercase leading-tight">
                  {featuredTournament.title}
                </h3>
              </div>

              <div className="space-y-3 text-xs text-gray-300 border-y border-white/10 py-4">
                <div className="flex justify-between items-center">
                  <span className="text-gray-400 flex items-center gap-2">
                    <Trophy className="w-4 h-4 text-yellow-400" /> GRAND PRIZE POOL:
                  </span>
                  <span className="font-heading font-black text-2xl text-[#E10600]">
                    {featuredTournament.prizePool}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-400 flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-[#E10600]" /> SCHEDULE:
                  </span>
                  <span className="font-heading font-bold text-white">
                    {featuredTournament.date} @ {featuredTournament.time}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-400 flex items-center gap-2">
                    <Users className="w-4 h-4 text-[#E10600]" /> SLOTS AVAILABLE:
                  </span>
                  <span className="font-heading font-bold text-emerald-400">
                    {featuredTournament.slotsLeft} / {featuredTournament.totalSlots} Left
                  </span>
                </div>
              </div>

              <button
                onClick={() => setSelectedTournament(featuredTournament)}
                className="w-full py-4 bg-[#E10600] hover:bg-red-700 text-white font-heading font-black text-xs tracking-widest uppercase rounded-xl shadow-[0_0_25px_rgba(225,6,0,0.6)] transition-all flex items-center justify-center gap-2"
              >
                <Zap className="w-4 h-4 text-yellow-300" />
                <span>REGISTER FOR MAIN EVENT ({featuredTournament.entryFee})</span>
              </button>
            </div>
          </div>
        </div>

        {/* Regular Tournaments Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {regularTournaments.map((trn) => (
            <TournamentCard
              key={trn.id}
              tournament={trn}
              onRegister={(t) => setSelectedTournament(t)}
            />
          ))}
        </div>
      </div>

      {/* Registration Modal */}
      <TournamentRegisterModal
        tournament={selectedTournament}
        onClose={() => setSelectedTournament(null)}
      />
    </section>
  );
};
