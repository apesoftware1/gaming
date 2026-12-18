import { Tag } from 'lucide-react';
import { PricingCards } from './PricingCards';

export const PricingSection = () => (
  <section id="pricing" className="py-24 bg-[#0A0A0A] relative">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#171717] border border-[#E10600]/40 text-[#E10600] text-xs font-heading font-extrabold uppercase tracking-widest">
          <Tag className="w-3.5 h-3.5 text-[#E10600]" />
          <span>VENUE STATION RATES</span>
        </div>
        <h2 className="font-heading font-black text-3xl sm:text-4xl md:text-5xl text-white uppercase tracking-tight">
          GAME TIME <span className="text-[#E10600] text-glow-red">PRICING</span>
        </h2>
        <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
          Hourly rates are set by the venue and shown live from our booking system. Session
          lengths are chosen when you book a specific station.
        </p>
      </div>

      {/* Live Rates Grid */}
      <PricingCards />

      {/* Group Booking Banner */}
      <div className="p-6 rounded-2xl bg-[#171717]/80 border border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
        <div>
          <h4 className="font-heading font-extrabold text-white text-base uppercase">
            CLAN & GROUP BOOKINGS
          </h4>
          <p className="text-gray-400 text-xs">
            Booking a group or the whole arena? Get in touch with the venue to arrange a session.
          </p>
        </div>
        <a
          href="/#contact"
          className="px-6 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white font-heading font-bold text-xs uppercase tracking-wider transition-all whitespace-nowrap"
        >
          ENQUIRE FOR GROUPS
        </a>
      </div>
    </div>
  </section>
);
