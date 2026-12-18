import { Flame } from 'lucide-react';

export const WhyChooseUsHeader = () => (
  <div className="text-center max-w-3xl mx-auto space-y-3">
    <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#171717] border border-[#E10600]/40 text-[#E10600] text-xs font-heading font-extrabold uppercase tracking-widest">
      <Flame className="w-3.5 h-3.5 text-[#E10600]" />
      <span>THE NEXT-GEN ARENA</span>
    </div>
    <h2 className="font-heading font-black text-3xl sm:text-4xl md:text-5xl text-white uppercase tracking-tight">
      WHY GAMERS <span className="text-[#E10600] text-glow-red">CHOOSE US</span>
    </h2>
    <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
      Built by esports competitors for gamers, creators, and LAN enthusiasts. We deliver uncompromised high performance in every corner.
    </p>
  </div>
);
