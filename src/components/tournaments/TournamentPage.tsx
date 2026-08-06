import React, { useState } from 'react';
import { TOURNAMENTS } from '../../data/mockData';
import { Tournament } from '../../types';
import { TournamentCard } from './TournamentCard';
import { TournamentRegisterModal } from './TournamentRegisterModal';
import { LeaderboardTable } from './LeaderboardTable';
import { BracketViewer } from './BracketViewer';
import { PrizeBreakdownCard } from './PrizeBreakdownCard';
import { LiveBroadcastBanner } from './LiveBroadcastBanner';
import { Trophy, ArrowLeft, Flame, Users, ShieldCheck, Zap, Calendar, ListOrdered, Award, FileText, CheckCircle2 } from 'lucide-react';

interface TournamentPageProps {
  onBackToHome: () => void;
}

export const TournamentPage: React.FC<TournamentPageProps> = ({ onBackToHome }) => {
  const [activeTab, setActiveTab] = useState<'tournaments' | 'leaderboard' | 'brackets' | 'prizes' | 'rules'>('tournaments');
  const [selectedTournament, setSelectedTournament] = useState<Tournament | null>(null);

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white pt-24 pb-20 relative overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-[#E10600]/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-[500px] h-[500px] bg-yellow-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 relative z-10">
        {/* Top Header Navigation */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-white/10 pb-6">
          <button
            onClick={onBackToHome}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#171717] hover:bg-white/10 text-gray-300 hover:text-white border border-white/10 transition-all font-heading font-extrabold text-xs uppercase tracking-wider group"
          >
            <ArrowLeft className="w-4 h-4 text-[#E10600] group-hover:-translate-x-1 transition-transform" />
            <span>BACK TO MAIN ARENA</span>
          </button>

          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#171717] border border-[#E10600]/40 text-[#E10600] text-xs font-heading font-black uppercase tracking-widest shadow-[0_0_15px_rgba(225,6,0,0.3)]">
              <Trophy className="w-4 h-4 text-yellow-400" />
              <span>R16,800 MONTHLY PRIZE POOLS</span>
            </span>
          </div>
        </div>

        {/* Hero Title */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#171717] border border-[#E10600]/40 text-[#E10600] text-xs font-heading font-extrabold uppercase tracking-widest">
            <Flame className="w-3.5 h-3.5 text-yellow-400 animate-pulse" />
            <span>OFFICIAL ESPORTS ARENA</span>
          </div>
          <h1 className="font-heading font-black text-4xl sm:text-5xl lg:text-6xl text-white uppercase tracking-tight">
            NEXUS <span className="text-[#E10600] text-glow-red">TOURNAMENT HUB</span>
          </h1>
          <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
            Compete on RTX 4090 battle stations in official LAN competitions. Track live brackets, rank on season leaderboards, and claim cash payouts.
          </p>
        </div>

        {/* Live Broadcast Feature Banner */}
        <LiveBroadcastBanner />

        {/* Tab Navigation */}
        <div className="flex items-center justify-center">
          <div className="inline-flex flex-wrap items-center gap-2 bg-[#171717] p-1.5 rounded-2xl border border-white/10 shadow-xl max-w-full overflow-x-auto">
            <button
              onClick={() => setActiveTab('tournaments')}
              className={`flex items-center gap-2 px-5 py-3 rounded-xl font-heading font-extrabold text-xs tracking-wider uppercase transition-all whitespace-nowrap ${
                activeTab === 'tournaments'
                  ? 'bg-[#E10600] text-white shadow-[0_0_20px_rgba(225,6,0,0.5)]'
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <Calendar className="w-4 h-4" />
              <span>TOURNAMENTS ({TOURNAMENTS.length})</span>
            </button>

            <button
              onClick={() => setActiveTab('leaderboard')}
              className={`flex items-center gap-2 px-5 py-3 rounded-xl font-heading font-extrabold text-xs tracking-wider uppercase transition-all whitespace-nowrap ${
                activeTab === 'leaderboard'
                  ? 'bg-[#E10600] text-white shadow-[0_0_20px_rgba(225,6,0,0.5)]'
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <ListOrdered className="w-4 h-4 text-yellow-400" />
              <span>LEADERBOARD</span>
            </button>

            <button
              onClick={() => setActiveTab('brackets')}
              className={`flex items-center gap-2 px-5 py-3 rounded-xl font-heading font-extrabold text-xs tracking-wider uppercase transition-all whitespace-nowrap ${
                activeTab === 'brackets'
                  ? 'bg-[#E10600] text-white shadow-[0_0_20px_rgba(225,6,0,0.5)]'
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <Zap className="w-4 h-4 text-yellow-300" />
              <span>MATCH BRACKETS</span>
            </button>

            <button
              onClick={() => setActiveTab('prizes')}
              className={`flex items-center gap-2 px-5 py-3 rounded-xl font-heading font-extrabold text-xs tracking-wider uppercase transition-all whitespace-nowrap ${
                activeTab === 'prizes'
                  ? 'bg-[#E10600] text-white shadow-[0_0_20px_rgba(225,6,0,0.5)]'
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <Award className="w-4 h-4 text-emerald-400" />
              <span>PRIZE BREAKDOWN</span>
            </button>

            <button
              onClick={() => setActiveTab('rules')}
              className={`flex items-center gap-2 px-5 py-3 rounded-xl font-heading font-extrabold text-xs tracking-wider uppercase transition-all whitespace-nowrap ${
                activeTab === 'rules'
                  ? 'bg-[#E10600] text-white shadow-[0_0_20px_rgba(225,6,0,0.5)]'
                  : 'text-gray-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <FileText className="w-4 h-4 text-blue-400" />
              <span>RULES & GUIDELINES</span>
            </button>
          </div>
        </div>

        {/* Tab Content Display */}
        <div className="pt-2">
          {activeTab === 'tournaments' && (
            <div className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {TOURNAMENTS.map((trn) => (
                  <TournamentCard
                    key={trn.id}
                    tournament={trn}
                    onRegister={(t) => setSelectedTournament(t)}
                  />
                ))}
              </div>
            </div>
          )}

          {activeTab === 'leaderboard' && <LeaderboardTable />}

          {activeTab === 'brackets' && <BracketViewer />}

          {activeTab === 'prizes' && <PrizeBreakdownCard />}

          {activeTab === 'rules' && (
            <div className="bg-[#171717] rounded-3xl border border-white/10 p-6 sm:p-10 space-y-8 max-w-4xl mx-auto shadow-2xl">
              <div className="border-b border-white/10 pb-6 space-y-2">
                <span className="text-xs font-heading font-extrabold text-[#E10600] uppercase tracking-widest">
                  OFFICIAL ARENA POLICY
                </span>
                <h3 className="font-heading font-black text-2xl sm:text-3xl text-white uppercase">
                  TOURNAMENT RULES & CODE OF CONDUCT
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-xs text-gray-300">
                <div className="space-y-3">
                  <h4 className="font-heading font-bold text-white text-sm uppercase flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#E10600]" /> 1. CHECK-IN & ARRIVAL
                  </h4>
                  <p className="leading-relaxed text-gray-400">
                    All registered players and teams must check in at the front desk 30 minutes before the scheduled match start time. Late arrivals after 15 minutes will forfeit their match.
                  </p>
                </div>

                <div className="space-y-3">
                  <h4 className="font-heading font-bold text-white text-sm uppercase flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#E10600]" /> 2. PERIPHERALS & GEAR
                  </h4>
                  <p className="leading-relaxed text-gray-400">
                    Stations are equipped with Logitech G Pro X / Wooting keyboards and 240Hz monitors. Players are welcome to bring their own mice, mechanical keyboards, or controllers.
                  </p>
                </div>

                <div className="space-y-3">
                  <h4 className="font-heading font-bold text-white text-sm uppercase flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#E10600]" /> 3. HARDWARE & NO PING LAG
                  </h4>
                  <p className="leading-relaxed text-gray-400">
                    All tournament matches are played on local LAN fiber connections with dedicated sub-5ms routing. Hardware tampering or macro software is strictly prohibited.
                  </p>
                </div>

                <div className="space-y-3">
                  <h4 className="font-heading font-bold text-white text-sm uppercase flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#E10600]" /> 4. PRIZE PAYOUTS
                  </h4>
                  <p className="leading-relaxed text-gray-400">
                    Cash payouts are transferred instantly via EFT or handed in cash immediately following the Grand Finals trophy presentation.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Tournament Registration Modal */}
      <TournamentRegisterModal
        tournament={selectedTournament}
        onClose={() => setSelectedTournament(null)}
      />
    </div>
  );
};
