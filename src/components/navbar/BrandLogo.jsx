import { Monitor } from 'lucide-react';

export const BrandLogo = ({ onGoHome }) => (
  <button
    onClick={() => {
      if (onGoHome) onGoHome();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }}
    className="flex items-center gap-2.5 sm:gap-3 group shrink-0 text-left cursor-pointer"
  >
    <div className="relative w-10 h-10 shrink-0 rounded-xl bg-[#171717] border border-[#E10600]/40 flex items-center justify-center group-hover:border-[#E10600] group-hover:shadow-[0_0_15px_#E10600] transition-all">
      <Monitor className="w-5 h-5 text-[#E10600] group-hover:scale-110 transition-transform" />
      <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-[#E10600] rounded-full animate-ping"></span>
    </div>
    <div className="flex flex-col">
      <span className="font-heading font-black text-lg sm:text-xl tracking-wider text-white flex items-center gap-1 leading-none whitespace-nowrap">
        GAME <span className="text-[#E10600]">ARENA</span>
      </span>
      <span className="text-[8px] sm:text-[10px] text-gray-400 tracking-[0.12em] sm:tracking-widest font-semibold uppercase mt-1 whitespace-nowrap">
        INTERNET CAFÉ & ESPORTS
      </span>
    </div>
  </button>
);
