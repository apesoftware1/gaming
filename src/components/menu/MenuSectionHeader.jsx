import { Coffee } from 'lucide-react';

export const MenuSectionHeader = () => (
  <div className="text-center max-w-3xl mx-auto space-y-3">
    <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#171717] border border-[#E10600]/40 text-[#E10600] text-xs font-heading font-extrabold uppercase tracking-widest">
      <Coffee className="w-3.5 h-3.5 text-[#E10600]" />
      <span>IN-HOUSE CAFÉ</span>
    </div>
    <h2 className="font-heading font-black text-3xl sm:text-4xl md:text-5xl text-white uppercase tracking-tight">
      SNACKS & <span className="text-[#E10600] text-glow-red">DRINKS</span>
    </h2>
    <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
      Stay hydrated and energised. Browse the live café menu and add snacks and drinks to your order — collect at the counter, or have it delivered to your station when you have an active booking.
    </p>
  </div>
);
