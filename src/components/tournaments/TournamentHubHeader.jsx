import { ArrowLeft, Trophy } from 'lucide-react';

export const TournamentHubHeader = ({ onBackToHome }) => (
  <>
    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-white/10 pb-6">
      <button
        onClick={onBackToHome}
        className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#171717] hover:bg-white/10 text-gray-300 hover:text-white border border-white/10 transition-all font-heading font-extrabold text-xs uppercase tracking-wider group"
      >
        <ArrowLeft className="w-4 h-4 text-[#E10600] group-hover:-translate-x-1 transition-transform" />
        <span>BACK TO MAIN ARENA</span>
      </button>

      <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#171717] border border-white/10 text-gray-300 text-xs font-heading font-black uppercase tracking-widest">
        <Trophy className="w-4 h-4 text-[#E10600]" />
        <span>VENUE-PUBLISHED EVENTS</span>
      </span>
    </div>

    <div className="text-center max-w-3xl mx-auto space-y-3">
      <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#171717] border border-[#E10600]/40 text-[#E10600] text-xs font-heading font-extrabold uppercase tracking-widest">
        <span>OFFICIAL ESPORTS ARENA</span>
      </div>
      <h1 className="font-heading font-black text-4xl sm:text-5xl lg:text-6xl text-white uppercase tracking-tight">
        GAME ARENA <span className="text-[#E10600] text-glow-red">TOURNAMENT HUB</span>
      </h1>
      <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
        Every tournament here is published by the venue and read live from our backend. Open one
        to see its rules, places and entry fee, then register with your account. Your entries live
        under My Tournaments.
      </p>
    </div>
  </>
);
