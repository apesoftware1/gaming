import { Navigation, ExternalLink } from 'lucide-react';

// Points at the venue address displayed on this page rather than the generic maps.google.com
// homepage, so "Get directions" performs the action it advertises.
const DIRECTIONS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  '142 Cyber Square, Esports District, Johannesburg, South Africa',
)}`;

export const LocationMapCard = () => (
  <div className="relative h-[480px] rounded-3xl overflow-hidden border border-white/10 shadow-2xl bg-black group">
    <img
      src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&w=1200&q=80"
      alt="Arena Location Map"
      className="w-full h-full object-cover opacity-60 contrast-125 group-hover:scale-105 transition-transform duration-700"
    />
    <div className="absolute inset-0 bg-gradient-to-t from-[#171717] via-black/40 to-transparent" />

    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-2">
      <div className="relative">
        <div className="w-12 h-12 rounded-full bg-[#E10600] text-white flex items-center justify-center shadow-[0_0_30px_#E10600] animate-bounce">
          <Navigation className="w-6 h-6" />
        </div>
        <span className="absolute inset-0 rounded-full bg-[#E10600] animate-ping opacity-75"></span>
      </div>
      <div className="px-4 py-2 rounded-xl bg-black/90 border border-[#E10600] backdrop-blur-md text-center shadow-2xl">
        <span className="font-heading font-black text-white text-xs uppercase tracking-wider block">
          NEXUS ARENA FLAGSHIP
        </span>
        <span className="text-[10px] text-gray-400">142 Cyber Square, JHB</span>
      </div>
    </div>

    <div className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl bg-[#171717]/90 border border-white/10 backdrop-blur-md flex flex-col sm:flex-row items-center justify-between gap-4">
      <div className="text-xs space-y-1">
        <span className="font-heading font-black text-white uppercase tracking-wider block">
          NEXUS GAMING ARENA
        </span>
        <p className="text-gray-300">Open the map for directions and nearby routes.</p>
      </div>

      <a
        href={DIRECTIONS_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="px-6 py-3 bg-[#E10600] hover:bg-red-700 text-white font-heading font-black text-xs tracking-widest uppercase rounded-xl shadow-[0_0_20px_rgba(225,6,0,0.5)] transition-all flex items-center gap-2 whitespace-nowrap"
      >
        <span>GET DIRECTIONS</span>
        <ExternalLink className="w-4 h-4" />
      </a>
    </div>
  </div>
);
