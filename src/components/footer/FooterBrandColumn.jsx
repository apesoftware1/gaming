import { Monitor } from 'lucide-react';

// No verified social-profile URLs are available for the venue, so the footer omits social
// links rather than rendering placeholders that lead nowhere.
export const FooterBrandColumn = () => (
  <div className="space-y-4">
    <a href="#hero" className="flex items-center gap-3">
      <div className="w-10 h-10 rounded-xl bg-[#171717] border border-[#E10600]/40 flex items-center justify-center text-[#E10600]">
        <Monitor className="w-5 h-5" />
      </div>
      <span className="font-heading font-black text-xl tracking-wider text-white">
        NEXUS <span className="text-[#E10600]">GAMING</span>
      </span>
    </a>
    <p className="text-xs text-gray-400 leading-relaxed">
      Gaming arena and internet café. Book gaming stations, order food and drinks, and join tournaments.
    </p>
  </div>
);
