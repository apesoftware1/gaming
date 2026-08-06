import React from 'react';
import { PricingCards } from './PricingCards';
import { PricingPlan } from '../../types';
import { ShieldCheck, Tag } from 'lucide-react';

interface PricingSectionProps {
  onSelectPlan: (plan: PricingPlan) => void;
}

export const PricingSection: React.FC<PricingSectionProps> = ({ onSelectPlan }) => {
  return (
    <section id="pricing" className="py-24 bg-[#0A0A0A] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#171717] border border-[#E10600]/40 text-[#E10600] text-xs font-heading font-extrabold uppercase tracking-widest">
            <Tag className="w-3.5 h-3.5 text-[#E10600]" />
            <span>TRANSPARENT PASS RATES</span>
          </div>
          <h2 className="font-heading font-black text-3xl sm:text-4xl md:text-5xl text-white uppercase tracking-tight">
            GAME TIME <span className="text-[#E10600] text-glow-red">PRICING</span>
          </h2>
          <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
            Flexible pay-as-you-go hourly passes or full day all-access bundles. No hidden membership or registration fees.
          </p>
        </div>

        {/* Pricing Grid */}
        <PricingCards onSelectPlan={onSelectPlan} />

        {/* Membership Guarantee Footer Banner */}
        <div className="p-6 rounded-2xl bg-[#171717]/80 border border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-xl bg-[#E10600]/20 border border-[#E10600]/40 text-[#E10600] hidden sm:block">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-heading font-extrabold text-white text-base uppercase">
                STUDENT & CLAN DISCOUNT
              </h4>
              <p className="text-gray-400 text-xs">
                Present a valid student ID or bring a clan of 5+ players for an automatic 15% bonus game time.
              </p>
            </div>
          </div>
          <a
            href="#contact"
            className="px-6 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white font-heading font-bold text-xs uppercase tracking-wider transition-all whitespace-nowrap"
          >
            ENQUIRE FOR GROUPS
          </a>
        </div>
      </div>
    </section>
  );
};
