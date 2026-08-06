import React, { useState } from 'react';
import {
  Trophy,
  Radio,
  Clock,
  Monitor,
  CheckCircle2,
  Zap,
  Users,
  Swords,
  ChevronRight,
  Flame,
  Award,
  Maximize2,
  Tv,
  HelpCircle,
} from 'lucide-react';

export type BracketSize = 'top16' | 'top8' | 'top4' | 'knockout';

export interface BracketTeam {
  id: string;
  name: string;
  tag?: string;
  seed?: number;
  score?: number;
  logo?: string;
  avatar?: string;
  isWinner?: boolean;
}

export interface MatchNode {
  id: string;
  round: string; // e.g., 'Round of 16', 'Quarterfinals', 'Semifinals', 'Grand Finals'
  roundIndex: number; // 1, 2, 3, 4
  position: 'left' | 'right' | 'center';
  team1: BracketTeam;
  team2: BracketTeam;
  status: 'completed' | 'live' | 'upcoming';
  time: string;
  station: string;
  bestOf: string; // e.g. "BO3", "BO5"
  mapPicked?: string;
  caster?: string;
  winnerId?: string;
}

// MOCK DATA GENERATORS FOR DIFFERENT SIZES & GAMES
const BRACKET_DATA_TOP16: MatchNode[] = [
  // LEFT WING - Round of 16 (R1)
  {
    id: 't16-l-r1-1',
    round: 'Round of 16',
    roundIndex: 1,
    position: 'left',
    status: 'completed',
    time: '12:00',
    station: 'Station #01 - #05',
    bestOf: 'BO3',
    mapPicked: 'Ascent',
    team1: { id: 'apex', name: 'Apex Predators', seed: 1, score: 2, isWinner: true },
    team2: { id: 'shadow', name: 'Shadow Legion', seed: 16, score: 0 },
  },
  {
    id: 't16-l-r1-2',
    round: 'Round of 16',
    roundIndex: 1,
    position: 'left',
    status: 'completed',
    time: '12:45',
    station: 'Station #06 - #10',
    bestOf: 'BO3',
    mapPicked: 'Haven',
    team1: { id: 'valk', name: 'Cyber Valkyries', seed: 8, score: 2, isWinner: true },
    team2: { id: 'iron', name: 'Iron Fist Squad', seed: 9, score: 1 },
  },
  {
    id: 't16-l-r1-3',
    round: 'Round of 16',
    roundIndex: 1,
    position: 'left',
    status: 'completed',
    time: '13:30',
    station: 'Station #11 - #15',
    bestOf: 'BO3',
    mapPicked: 'Split',
    team1: { id: 'nexus', name: 'Nexus Esports', seed: 4, score: 2, isWinner: true },
    team2: { id: 'outlaw', name: 'Outlaws 5v5', seed: 13, score: 0 },
  },
  {
    id: 't16-l-r1-4',
    round: 'Round of 16',
    roundIndex: 1,
    position: 'left',
    status: 'completed',
    time: '14:15',
    station: 'Station #16 - #20',
    bestOf: 'BO3',
    mapPicked: 'Bind',
    team1: { id: 'vortex', name: 'Vortex Gaming', seed: 5, score: 1 },
    team2: { id: 'redline', name: 'Redline Titans', seed: 12, score: 2, isWinner: true },
  },

  // RIGHT WING - Round of 16 (R1)
  {
    id: 't16-r-r1-1',
    round: 'Round of 16',
    roundIndex: 1,
    position: 'right',
    status: 'completed',
    time: '12:00',
    station: 'Station #21 - #25',
    bestOf: 'BO3',
    mapPicked: 'Sunset',
    team1: { id: 'solaris', name: 'Solaris Knights', seed: 2, score: 2, isWinner: true },
    team2: { id: 'venom', name: 'Venom Syndicate', seed: 15, score: 0 },
  },
  {
    id: 't16-r-r1-2',
    round: 'Round of 16',
    roundIndex: 1,
    position: 'right',
    status: 'completed',
    time: '12:45',
    station: 'Station #26 - #30',
    bestOf: 'BO3',
    mapPicked: 'Lotus',
    team1: { id: 'frost', name: 'Frostbite Clan', seed: 7, score: 0 },
    team2: { id: 'phantom', name: 'Phantom Unit', seed: 10, score: 2, isWinner: true },
  },
  {
    id: 't16-r-r1-3',
    round: 'Round of 16',
    roundIndex: 1,
    position: 'right',
    status: 'completed',
    time: '13:30',
    station: 'Station #31 - #35',
    bestOf: 'BO3',
    mapPicked: 'Breeze',
    team1: { id: 'omega', name: 'Omega Strikers', seed: 3, score: 2, isWinner: true },
    team2: { id: 'pulse', name: 'Pulse Gaming', seed: 14, score: 1 },
  },
  {
    id: 't16-r-r1-4',
    round: 'Round of 16',
    roundIndex: 1,
    position: 'right',
    status: 'completed',
    time: '14:15',
    station: 'Station #36 - #40',
    bestOf: 'BO3',
    mapPicked: 'Ascent',
    team1: { id: 'havoc', name: 'Havoc Squad', seed: 6, score: 2, isWinner: true },
    team2: { id: 'titan', name: 'Titan Force', seed: 11, score: 0 },
  },

  // LEFT WING - Quarterfinals (R2)
  {
    id: 't16-l-r2-1',
    round: 'Quarterfinals',
    roundIndex: 2,
    position: 'left',
    status: 'completed',
    time: '15:30',
    station: 'Arena Rig #01-#05',
    bestOf: 'BO3',
    mapPicked: 'Haven',
    team1: { id: 'apex', name: 'Apex Predators', seed: 1, score: 2, isWinner: true },
    team2: { id: 'valk', name: 'Cyber Valkyries', seed: 8, score: 1 },
  },
  {
    id: 't16-l-r2-2',
    round: 'Quarterfinals',
    roundIndex: 2,
    position: 'left',
    status: 'completed',
    time: '16:30',
    station: 'Arena Rig #06-#10',
    bestOf: 'BO3',
    mapPicked: 'Split',
    team1: { id: 'nexus', name: 'Nexus Esports', seed: 4, score: 0 },
    team2: { id: 'redline', name: 'Redline Titans', seed: 12, score: 2, isWinner: true },
  },

  // RIGHT WING - Quarterfinals (R2)
  {
    id: 't16-r-r2-1',
    round: 'Quarterfinals',
    roundIndex: 2,
    position: 'right',
    status: 'completed',
    time: '15:30',
    station: 'Arena Rig #11-#15',
    bestOf: 'BO3',
    mapPicked: 'Lotus',
    team1: { id: 'solaris', name: 'Solaris Knights', seed: 2, score: 2, isWinner: true },
    team2: { id: 'phantom', name: 'Phantom Unit', seed: 10, score: 0 },
  },
  {
    id: 't16-r-r2-2',
    round: 'Quarterfinals',
    roundIndex: 2,
    position: 'right',
    status: 'completed',
    time: '16:30',
    station: 'Arena Rig #16-#20',
    bestOf: 'BO3',
    mapPicked: 'Ascent',
    team1: { id: 'omega', name: 'Omega Strikers', seed: 3, score: 1 },
    team2: { id: 'havoc', name: 'Havoc Squad', seed: 6, score: 2, isWinner: true },
  },

  // SEMIFINALS (R3) - Left & Right
  {
    id: 't16-l-r3-1',
    round: 'Semifinals',
    roundIndex: 3,
    position: 'left',
    status: 'live',
    time: 'NOW LIVE',
    station: 'Main Broadcast Stage A',
    bestOf: 'BO3',
    caster: 'Caster_Zack & PixelPro',
    team1: { id: 'apex', name: 'Apex Predators', seed: 1, score: 1 },
    team2: { id: 'redline', name: 'Redline Titans', seed: 12, score: 1 },
  },
  {
    id: 't16-r-r3-1',
    round: 'Semifinals',
    roundIndex: 3,
    position: 'right',
    status: 'upcoming',
    time: '19:30',
    station: 'Main Broadcast Stage B',
    bestOf: 'BO3',
    caster: 'AstroCaster',
    team1: { id: 'solaris', name: 'Solaris Knights', seed: 2, score: 0 },
    team2: { id: 'havoc', name: 'Havoc Squad', seed: 6, score: 0 },
  },

  // GRAND FINALS (Center)
  {
    id: 't16-c-r4-1',
    round: 'Grand Finals',
    roundIndex: 4,
    position: 'center',
    status: 'upcoming',
    time: '21:00 GMT+2',
    station: 'VIP Championship Main Stage',
    bestOf: 'BO5',
    caster: 'Grand Finals Desk Team',
    team1: { id: 'tbd1', name: 'TBD (SF 1 Winner)', score: 0 },
    team2: { id: 'tbd2', name: 'TBD (SF 2 Winner)', score: 0 },
  },
];

const BRACKET_DATA_TOP8: MatchNode[] = [
  // Quarterfinals
  {
    id: 't8-r1-1',
    round: 'Quarterfinals',
    roundIndex: 1,
    position: 'left',
    status: 'completed',
    time: '14:00',
    station: 'Station #01 - #05',
    bestOf: 'BO3',
    team1: { id: 'apex', name: 'Apex Predators', seed: 1, score: 2, isWinner: true },
    team2: { id: 'shadow', name: 'Shadow Legion', seed: 8, score: 0 },
  },
  {
    id: 't8-r1-2',
    round: 'Quarterfinals',
    roundIndex: 1,
    position: 'left',
    status: 'completed',
    time: '15:00',
    station: 'Station #06 - #10',
    bestOf: 'BO3',
    team1: { id: 'valk', name: 'Cyber Valkyries', seed: 4, score: 2, isWinner: true },
    team2: { id: 'iron', name: 'Iron Fist Squad', seed: 5, score: 1 },
  },
  {
    id: 't8-r1-3',
    round: 'Quarterfinals',
    roundIndex: 1,
    position: 'right',
    status: 'completed',
    time: '16:00',
    station: 'Station #11 - #15',
    bestOf: 'BO3',
    team1: { id: 'nexus', name: 'Nexus Esports', seed: 2, score: 2, isWinner: true },
    team2: { id: 'outlaw', name: 'Outlaws 5v5', seed: 7, score: 0 },
  },
  {
    id: 't8-r1-4',
    round: 'Quarterfinals',
    roundIndex: 1,
    position: 'right',
    status: 'completed',
    time: '17:00',
    station: 'Station #16 - #20',
    bestOf: 'BO3',
    team1: { id: 'vortex', name: 'Vortex Gaming', seed: 3, score: 1 },
    team2: { id: 'redline', name: 'Redline Titans', seed: 6, score: 2, isWinner: true },
  },

  // Semifinals
  {
    id: 't8-r2-1',
    round: 'Semifinals',
    roundIndex: 2,
    position: 'left',
    status: 'live',
    time: 'NOW LIVE',
    station: 'Arena Main Stage (Rig #01-#10)',
    bestOf: 'BO3',
    team1: { id: 'apex', name: 'Apex Predators', seed: 1, score: 1 },
    team2: { id: 'valk', name: 'Cyber Valkyries', seed: 4, score: 1 },
  },
  {
    id: 't8-r2-2',
    round: 'Semifinals',
    roundIndex: 2,
    position: 'right',
    status: 'upcoming',
    time: '19:30',
    station: 'Arena Main Stage (Rig #11-#20)',
    bestOf: 'BO3',
    team1: { id: 'nexus', name: 'Nexus Esports', seed: 2, score: 0 },
    team2: { id: 'redline', name: 'Redline Titans', seed: 6, score: 0 },
  },

  // Grand Finals
  {
    id: 't8-r3-1',
    round: 'Grand Finals',
    roundIndex: 3,
    position: 'center',
    status: 'upcoming',
    time: '21:00',
    station: 'VIP Main Broadcast Arena',
    bestOf: 'BO5',
    team1: { id: 'tbd1', name: 'TBD (SF1 Winner)', score: 0 },
    team2: { id: 'tbd2', name: 'TBD (SF2 Winner)', score: 0 },
  },
];

const BRACKET_DATA_TOP4: MatchNode[] = [
  {
    id: 't4-r1-1',
    round: 'Semifinals',
    roundIndex: 1,
    position: 'left',
    status: 'completed',
    time: '17:00',
    station: 'Stage A',
    bestOf: 'BO3',
    team1: { id: 'apex', name: 'Apex Predators', seed: 1, score: 2, isWinner: true },
    team2: { id: 'valk', name: 'Cyber Valkyries', seed: 4, score: 0 },
  },
  {
    id: 't4-r1-2',
    round: 'Semifinals',
    roundIndex: 1,
    position: 'right',
    status: 'completed',
    time: '18:15',
    station: 'Stage B',
    bestOf: 'BO3',
    team1: { id: 'solaris', name: 'Solaris Knights', seed: 2, score: 2, isWinner: true },
    team2: { id: 'redline', name: 'Redline Titans', seed: 3, score: 1 },
  },
  {
    id: 't4-r2-bronze',
    round: '3rd Place Decider',
    roundIndex: 2,
    position: 'left',
    status: 'live',
    time: 'NOW LIVE',
    station: 'Podium Stage #2',
    bestOf: 'BO3',
    team1: { id: 'valk', name: 'Cyber Valkyries', seed: 4, score: 1 },
    team2: { id: 'redline', name: 'Redline Titans', seed: 3, score: 0 },
  },
  {
    id: 't4-r2-finals',
    round: 'Grand Finals',
    roundIndex: 2,
    position: 'center',
    status: 'upcoming',
    time: '20:30',
    station: 'Main Arena Stage',
    bestOf: 'BO5',
    team1: { id: 'apex', name: 'Apex Predators', seed: 1, score: 0 },
    team2: { id: 'solaris', name: 'Solaris Knights', seed: 2, score: 0 },
  },
];

const BRACKET_DATA_KNOCKOUT: MatchNode[] = [
  {
    id: 'ko-step1',
    round: 'Challenger Gate #1',
    roundIndex: 1,
    position: 'left',
    status: 'completed',
    time: '15:00',
    station: 'Tekken Ring #01',
    bestOf: 'BO5',
    team1: { id: 'p1', name: 'ViperX', seed: 4, score: 3, isWinner: true },
    team2: { id: 'p2', name: 'Ghost_Reaper', seed: 5, score: 1 },
  },
  {
    id: 'ko-step2',
    round: 'Contender Ladder #2',
    roundIndex: 2,
    position: 'left',
    status: 'completed',
    time: '16:30',
    station: 'Tekken Ring #01',
    bestOf: 'BO5',
    team1: { id: 'p1', name: 'ViperX', seed: 4, score: 3, isWinner: true },
    team2: { id: 'p3', name: 'Striker_FC', seed: 3, score: 2 },
  },
  {
    id: 'ko-step3',
    round: 'Boss Gate #3',
    roundIndex: 3,
    position: 'left',
    status: 'live',
    time: 'NOW LIVE',
    station: 'Tekken Arena Stage',
    bestOf: 'BO5',
    team1: { id: 'p1', name: 'ViperX', seed: 4, score: 2 },
    team2: { id: 'p4', name: 'Krypton', seed: 2, score: 2 },
  },
  {
    id: 'ko-step4',
    round: 'King of the Hill Grand Final',
    roundIndex: 4,
    position: 'center',
    status: 'upcoming',
    time: '19:00',
    station: 'Crown Stage',
    bestOf: 'BO7',
    team1: { id: 'king', name: 'TekkenKing_ZA (Defending Champion)', seed: 1, score: 0 },
    team2: { id: 'challenger', name: 'Winner of Boss Gate', score: 0 },
  },
];

export const BracketViewer: React.FC = () => {
  const [bracketSize, setBracketSize] = useState<BracketSize>('top16');
  const [selectedGame, setSelectedGame] = useState<string>('VALORANT 5v5');
  const [selectedMatch, setSelectedMatch] = useState<MatchNode | null>(null);
  const [layoutMode, setLayoutMode] = useState<'arena' | 'columns'>('arena');

  // Return dataset based on size
  const getBracketData = (): MatchNode[] => {
    switch (bracketSize) {
      case 'top16':
        return BRACKET_DATA_TOP16;
      case 'top8':
        return BRACKET_DATA_TOP8;
      case 'top4':
        return BRACKET_DATA_TOP4;
      case 'knockout':
        return BRACKET_DATA_KNOCKOUT;
      default:
        return BRACKET_DATA_TOP16;
    }
  };

  const matches = getBracketData();

  // Helper groupings for Left, Right, Center columns
  const leftMatches = matches.filter((m) => m.position === 'left');
  const rightMatches = matches.filter((m) => m.position === 'right');
  const centerMatches = matches.filter((m) => m.position === 'center');

  // Distinct round names for Column View
  const roundIndices = Array.from(new Set(matches.map((m) => m.roundIndex))).sort((a, b) => a - b);

  return (
    <div className="space-y-8">
      {/* Control Panel / Toolbar */}
      <div className="bg-[#171717] p-5 rounded-3xl border border-white/10 space-y-4 shadow-2xl">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
          {/* Tournament Game Selection */}
          <div className="space-y-1">
            <span className="text-[10px] font-heading font-black text-[#E10600] uppercase tracking-widest block">
              COMPETITION FORMAT & SIZE MAP
            </span>
            <div className="flex flex-wrap items-center gap-2">
              {['VALORANT 5v5', 'CS2 5v5', 'TEKKEN 8 1v1', 'EA SPORTS FC 24'].map((game) => (
                <button
                  key={game}
                  onClick={() => setSelectedGame(game)}
                  className={`px-3 py-1.5 rounded-xl font-heading font-bold text-xs uppercase tracking-wider transition-all ${
                    selectedGame === game
                      ? 'bg-white text-black font-black shadow-md'
                      : 'bg-black/50 text-gray-400 hover:text-white hover:bg-white/10'
                  }`}
                >
                  {game}
                </button>
              ))}
            </div>
          </div>

          {/* Size Selectors (Top 16, Top 8, Top 4, Knockout) */}
          <div className="flex flex-wrap items-center gap-2 bg-black/60 p-1.5 rounded-2xl border border-white/10">
            <button
              onClick={() => setBracketSize('top16')}
              className={`px-3.5 py-2 rounded-xl font-heading font-extrabold text-xs uppercase tracking-wider transition-all ${
                bracketSize === 'top16'
                  ? 'bg-[#E10600] text-white shadow-[0_0_15px_rgba(225,6,0,0.5)]'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              TOP 16 BRACKET
            </button>

            <button
              onClick={() => setBracketSize('top8')}
              className={`px-3.5 py-2 rounded-xl font-heading font-extrabold text-xs uppercase tracking-wider transition-all ${
                bracketSize === 'top8'
                  ? 'bg-[#E10600] text-white shadow-[0_0_15px_rgba(225,6,0,0.5)]'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              TOP 8 BRACKET
            </button>

            <button
              onClick={() => setBracketSize('top4')}
              className={`px-3.5 py-2 rounded-xl font-heading font-extrabold text-xs uppercase tracking-wider transition-all ${
                bracketSize === 'top4'
                  ? 'bg-[#E10600] text-white shadow-[0_0_15px_rgba(225,6,0,0.5)]'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              TOP 4 SEMIS
            </button>

            <button
              onClick={() => setBracketSize('knockout')}
              className={`px-3.5 py-2 rounded-xl font-heading font-extrabold text-xs uppercase tracking-wider transition-all ${
                bracketSize === 'knockout'
                  ? 'bg-yellow-500 text-black font-black shadow-[0_0_15px_rgba(234,179,8,0.5)]'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              1v1 KNOCKOUT
            </button>
          </div>

          {/* Layout Mode Toggle */}
          <div className="flex items-center gap-1.5 bg-black/40 p-1 rounded-xl border border-white/10 shrink-0">
            <button
              onClick={() => setLayoutMode('arena')}
              className={`px-3 py-1.5 rounded-lg text-[11px] font-heading font-bold uppercase transition-all ${
                layoutMode === 'arena' ? 'bg-white/20 text-white' : 'text-gray-500 hover:text-gray-300'
              }`}
            >
              SYMMETRICAL MAP
            </button>
            <button
              onClick={() => setLayoutMode('columns')}
              className={`px-3 py-1.5 rounded-lg text-[11px] font-heading font-bold uppercase transition-all ${
                layoutMode === 'columns' ? 'bg-white/20 text-white' : 'text-gray-500 hover:text-gray-300'
              }`}
            >
              TREE FLOW
            </button>
          </div>
        </div>

        {/* Dynamic Header Badge Info */}
        <div className="flex items-center justify-between text-xs text-gray-300 border-t border-white/10 pt-3">
          <div className="flex items-center gap-3">
            <span className="font-heading font-black text-white uppercase text-sm">
              {selectedGame} • {bracketSize.toUpperCase()} ARENA MAP
            </span>
            <span className="inline-flex items-center gap-1 text-emerald-400 font-heading font-bold text-[11px] bg-emerald-500/10 px-2.5 py-0.5 rounded-md border border-emerald-500/20">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
              2 MATCHES LIVE
            </span>
          </div>

          <span className="text-gray-400 hidden sm:inline text-[11px] font-heading">
            Click any match box to view maps, casters, and station logs
          </span>
        </div>
      </div>

      {/* ============================================================ */}
      {/* LAYOUT 1: SYMMETRICAL ARENA MAP (Left Bracket -> Trophy <- Right Bracket) */}
      {/* ============================================================ */}
      {layoutMode === 'arena' && bracketSize !== 'knockout' && (
        <div className="bg-[#121212] rounded-3xl border border-white/10 p-4 sm:p-8 overflow-x-auto relative shadow-2xl">
          {/* Subtle Cyber Grid Background */}
          <div className="absolute inset-0 bg-[radial-gradient(#e10600_1px,transparent_1px)] [background-size:24px_24px] opacity-10 pointer-events-none rounded-3xl" />

          {/* Symmetrical Bracket Map Container */}
          <div className="min-w-[900px] grid grid-cols-12 gap-4 items-center relative z-10 py-6">
            {/* LEFT WING (Col 1 to 5) */}
            <div className="col-span-5 space-y-8">
              <div className="text-center font-heading font-black text-xs text-[#E10600] uppercase tracking-widest bg-black/60 py-1.5 rounded-lg border border-white/10">
                LEFT BRACKET WING
              </div>

              <div className="space-y-6">
                {leftMatches.map((m) => (
                  <RenderMatchCard key={m.id} match={m} onClick={() => setSelectedMatch(m)} />
                ))}
              </div>
            </div>

            {/* CENTER TROPHY & GRAND FINALS (Col 6 to 7) */}
            <div className="col-span-2 flex flex-col items-center justify-center space-y-6 px-2 text-center">
              <div className="relative group cursor-pointer">
                <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-3xl bg-gradient-to-b from-yellow-500/30 via-yellow-500/10 to-black border-2 border-yellow-500 flex items-center justify-center shadow-[0_0_40px_rgba(234,179,8,0.4)] animate-pulse">
                  <Trophy className="w-10 h-10 sm:w-12 sm:h-12 text-yellow-400" />
                </div>
                <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-yellow-500 text-black px-2.5 py-0.5 rounded-full font-heading font-black text-[9px] uppercase tracking-wider whitespace-nowrap shadow-lg">
                  CHAMPIONS TROPHY
                </div>
              </div>

              <div className="w-full pt-4">
                <div className="text-center font-heading font-black text-[10px] text-yellow-400 uppercase tracking-widest mb-2">
                  GRAND FINALS SHOWDOWN
                </div>
                {centerMatches.map((m) => (
                  <RenderMatchCard key={m.id} match={m} isFinals onClick={() => setSelectedMatch(m)} />
                ))}
              </div>
            </div>

            {/* RIGHT WING (Col 8 to 12) */}
            <div className="col-span-5 space-y-8">
              <div className="text-center font-heading font-black text-xs text-[#E10600] uppercase tracking-widest bg-black/60 py-1.5 rounded-lg border border-white/10">
                RIGHT BRACKET WING
              </div>

              <div className="space-y-6">
                {rightMatches.map((m) => (
                  <RenderMatchCard key={m.id} match={m} onClick={() => setSelectedMatch(m)} />
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ============================================================ */}
      {/* LAYOUT 2: SEQUENTIAL TREE / COLUMNS FLOW */}
      {/* ============================================================ */}
      {(layoutMode === 'columns' || bracketSize === 'knockout') && (
        <div className="bg-[#121212] rounded-3xl border border-white/10 p-4 sm:p-8 overflow-x-auto shadow-2xl relative">
          <div className="min-w-[800px] flex gap-6 items-stretch py-4">
            {roundIndices.map((rIndex) => {
              const roundMatches = matches.filter((m) => m.roundIndex === rIndex);
              const roundTitle = roundMatches[0]?.round || `Round ${rIndex}`;

              return (
                <div key={rIndex} className="flex-1 min-w-[220px] space-y-4 flex flex-col justify-around">
                  {/* Round Header */}
                  <div className="text-center bg-black/80 py-2 rounded-xl border border-white/10 font-heading font-black text-xs text-gray-200 uppercase tracking-widest shadow-md">
                    {roundTitle}
                  </div>

                  {/* Matches Column */}
                  <div className="space-y-4 flex-1 flex flex-col justify-center">
                    {roundMatches.map((m) => (
                      <RenderMatchCard
                        key={m.id}
                        match={m}
                        isFinals={m.round === 'Grand Finals' || m.round === 'King of the Hill Grand Final'}
                        onClick={() => setSelectedMatch(m)}
                      />
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* MATCH DETAILS MODAL DIALOG */}
      {selectedMatch && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
          <div className="bg-[#171717] rounded-3xl border-2 border-[#E10600] p-6 sm:p-8 max-w-lg w-full space-y-6 shadow-[0_0_50px_rgba(225,6,0,0.5)] text-white relative">
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div>
                <span className="text-[10px] font-heading font-black text-[#E10600] uppercase tracking-widest block">
                  MATCH DETAILS & BROADCAST
                </span>
                <h3 className="font-heading font-black text-xl uppercase text-white">{selectedMatch.round}</h3>
              </div>
              <button
                onClick={() => setSelectedMatch(null)}
                className="w-8 h-8 rounded-full bg-black/60 border border-white/20 hover:bg-[#E10600] text-gray-400 hover:text-white flex items-center justify-center transition-colors font-bold text-sm"
              >
                ✕
              </button>
            </div>

            {/* Score Showcase */}
            <div className="bg-black/80 rounded-2xl p-5 border border-white/10 space-y-4">
              <div className="flex items-center justify-between text-xs font-heading text-gray-400">
                <span>{selectedMatch.station}</span>
                <span className="text-yellow-400 font-extrabold">{selectedMatch.bestOf}</span>
              </div>

              <div className="flex items-center justify-between gap-4 py-2">
                {/* Team 1 */}
                <div className="text-center flex-1 space-y-1">
                  <div className="font-heading font-black text-base text-white">{selectedMatch.team1.name}</div>
                  {selectedMatch.team1.seed && (
                    <span className="text-[10px] text-gray-400 font-heading">Seed #{selectedMatch.team1.seed}</span>
                  )}
                  <div
                    className={`font-heading font-black text-3xl ${
                      selectedMatch.team1.isWinner ? 'text-emerald-400' : 'text-white'
                    }`}
                  >
                    {selectedMatch.team1.score}
                  </div>
                </div>

                <div className="font-heading font-black text-xl text-gray-500">VS</div>

                {/* Team 2 */}
                <div className="text-center flex-1 space-y-1">
                  <div className="font-heading font-black text-base text-white">{selectedMatch.team2.name}</div>
                  {selectedMatch.team2.seed && (
                    <span className="text-[10px] text-gray-400 font-heading">Seed #{selectedMatch.team2.seed}</span>
                  )}
                  <div
                    className={`font-heading font-black text-3xl ${
                      selectedMatch.team2.isWinner ? 'text-emerald-400' : 'text-white'
                    }`}
                  >
                    {selectedMatch.team2.score}
                  </div>
                </div>
              </div>

              {/* Status Badge */}
              <div className="text-center pt-2 border-t border-white/10">
                {selectedMatch.status === 'live' && (
                  <span className="inline-flex items-center gap-1.5 text-red-500 font-heading font-black text-xs uppercase animate-pulse">
                    <Radio className="w-4 h-4" /> BROADCASTING LIVE ON ARENA STAGE
                  </span>
                )}
                {selectedMatch.status === 'completed' && (
                  <span className="text-emerald-400 font-heading font-bold text-xs uppercase flex items-center justify-center gap-1">
                    <CheckCircle2 className="w-4 h-4" /> MATCH COMPLETED & VERIFIED
                  </span>
                )}
                {selectedMatch.status === 'upcoming' && (
                  <span className="text-gray-400 font-heading font-bold text-xs uppercase flex items-center justify-center gap-1">
                    <Clock className="w-4 h-4" /> SCHEDULED FOR {selectedMatch.time}
                  </span>
                )}
              </div>
            </div>

            {/* Extra Metadata */}
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="bg-black/40 p-3 rounded-xl border border-white/5 space-y-1">
                <span className="text-gray-400 text-[10px] font-heading uppercase block">MAP SELECTION</span>
                <span className="font-heading font-bold text-white">{selectedMatch.mapPicked || 'Haven / Ascent'}</span>
              </div>
              <div className="bg-black/40 p-3 rounded-xl border border-white/5 space-y-1">
                <span className="text-gray-400 text-[10px] font-heading uppercase block">SHOUTCASTER DESK</span>
                <span className="font-heading font-bold text-yellow-400">{selectedMatch.caster || 'Nexus Live Team'}</span>
              </div>
            </div>

            {/* Watch Live CTA */}
            <a
              href="https://twitch.tv"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3 bg-[#E10600] hover:bg-red-700 text-white font-heading font-black text-xs uppercase tracking-widest rounded-xl transition-all flex items-center justify-center gap-2 shadow-lg"
            >
              <Tv className="w-4 h-4" />
              <span>SPECTATE LIVE ON ARENA STREAM</span>
            </a>
          </div>
        </div>
      )}
    </div>
  );
};

// COMPONENT TO RENDER INDIVIDUAL MATCH CARDS
const RenderMatchCard: React.FC<{ match: MatchNode; isFinals?: boolean; onClick: () => void }> = ({
  match,
  isFinals = false,
  onClick, }) => {
  const isLive = match.status === 'live';

  return (
    <div
      onClick={onClick}
      className={`group cursor-pointer rounded-2xl border transition-all duration-300 relative overflow-hidden ${
        isFinals
          ? 'bg-gradient-to-b from-[#1c1a0e] via-[#171717] to-black border-2 border-yellow-500/80 shadow-[0_0_25px_rgba(234,179,8,0.3)] hover:scale-105'
          : isLive
          ? 'bg-[#1a0808] border-2 border-[#E10600] shadow-[0_0_20px_rgba(225,6,0,0.4)] animate-pulse'
          : 'bg-[#171717] border-white/10 hover:border-[#E10600] hover:shadow-lg'
      } p-3.5 space-y-2`}
    >
      {/* Top Header Row */}
      <div className="flex justify-between items-center text-[10px] font-heading font-bold text-gray-400 border-b border-white/5 pb-1.5">
        <span className="flex items-center gap-1 truncate max-w-[130px]">
          <Monitor className="w-3 h-3 text-[#E10600] shrink-0" /> {match.station}
        </span>

        {isLive ? (
          <span className="text-red-500 font-black flex items-center gap-1 animate-pulse">
            <Radio className="w-3 h-3" /> LIVE
          </span>
        ) : match.status === 'completed' ? (
          <span className="text-emerald-400">ENDED</span>
        ) : (
          <span className="text-gray-400">{match.time}</span>
        )}
      </div>

      {/* Team 1 Row */}
      <div
        className={`flex justify-between items-center p-2 rounded-xl transition-colors ${
          match.team1.isWinner
            ? 'bg-[#E10600]/25 text-white font-extrabold border-l-2 border-[#E10600]'
            : 'bg-black/40 text-gray-300'
        }`}
      >
        <div className="flex items-center gap-2 truncate">
          {match.team1.seed && (
            <span className="text-[10px] font-heading font-black text-gray-500 bg-white/5 px-1.5 py-0.5 rounded">
              #{match.team1.seed}
            </span>
          )}
          <span className="font-heading text-xs truncate group-hover:text-white">{match.team1.name}</span>
        </div>
        <span className="font-heading font-black text-sm ml-2">{match.team1.score}</span>
      </div>

      {/* Team 2 Row */}
      <div
        className={`flex justify-between items-center p-2 rounded-xl transition-colors ${
          match.team2.isWinner
            ? 'bg-[#E10600]/25 text-white font-extrabold border-l-2 border-[#E10600]'
            : 'bg-black/40 text-gray-300'
        }`}
      >
        <div className="flex items-center gap-2 truncate">
          {match.team2.seed && (
            <span className="text-[10px] font-heading font-black text-gray-500 bg-white/5 px-1.5 py-0.5 rounded">
              #{match.team2.seed}
            </span>
          )}
          <span className="font-heading text-xs truncate group-hover:text-white">{match.team2.name}</span>
        </div>
        <span className="font-heading font-black text-sm ml-2">{match.team2.score}</span>
      </div>
    </div>
  );
};
