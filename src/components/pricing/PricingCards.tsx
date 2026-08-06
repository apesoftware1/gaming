import React from 'react';
import { motion } from 'motion/react';
import { Check, Sparkles, Zap, Flame } from 'lucide-react';
import { PRICING_PLANS } from '../../data/mockData';
import { PricingPlan } from '../../types';

interface PricingCardsProps {
  onSelectPlan: (plan: PricingPlan) => void;
}

export const PricingCards: React.FC<PricingCardsProps> = ({ onSelectPlan }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
      {PRICING_PLANS.map((plan, idx) => {
        const isPopular = plan.isPopular;

        return (
          <motion.div
            key={plan.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            className={`relative rounded-2xl p-7 flex flex-col justify-between transition-all duration-300 ${
              isPopular
                ? 'bg-gradient-to-b from-[#171717] via-[#1f0505] to-[#171717] border-2 border-[#E10600] shadow-[0_0_40px_rgba(225,6,0,0.4)] scale-105 lg:-translate-y-2'
                : 'bg-[#171717] border border-white/10 hover:border-white/30'
            }`}
          >
            {/* Top Badge */}
            {plan.badge && (
              <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-[#E10600] text-white font-heading font-black text-[10px] tracking-widest uppercase shadow-[0_0_15px_#E10600] flex items-center gap-1">
                <Flame className="w-3 h-3 text-yellow-300" />
                <span>{plan.badge}</span>
              </div>
            )}

            <div className="space-y-6">
              {/* Header */}
              <div className="space-y-2 pt-2">
                <h3 className="font-heading font-black text-2xl text-white uppercase tracking-wider">
                  {plan.name}
                </h3>
                <p className="text-xs text-gray-400 font-medium">{plan.duration}</p>
              </div>

              {/* Price */}
              <div className="py-2 border-y border-white/10 flex items-baseline gap-1">
                <span className="font-heading font-black text-4xl sm:text-5xl text-white tracking-tight">
                  {plan.price}
                </span>
                <span className="text-xs text-gray-400 font-semibold uppercase">ZAR</span>
              </div>

              {/* Feature List */}
              <ul className="space-y-3 text-xs text-gray-300">
                {plan.features.map((feature, fIdx) => (
                  <li key={fIdx} className="flex items-start gap-2.5">
                    <div className="p-0.5 rounded-full bg-[#E10600]/20 text-[#E10600] mt-0.5 shrink-0">
                      <Check className="w-3.5 h-3.5" />
                    </div>
                    <span className="leading-snug">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* CTA Button */}
            <button
              onClick={() => onSelectPlan(plan)}
              className={`w-full py-3.5 mt-8 rounded-xl font-heading font-black text-xs tracking-widest uppercase transition-all duration-300 flex items-center justify-center gap-2 ${
                isPopular
                  ? 'bg-[#E10600] hover:bg-red-700 text-white shadow-[0_0_20px_rgba(225,6,0,0.6)] hover:scale-102'
                  : 'bg-white/10 hover:bg-white/20 text-white border border-white/10'
              }`}
            >
              <Zap className="w-4 h-4 text-yellow-300" />
              <span>CLAIM {plan.name}</span>
            </button>
          </motion.div>
        );
      })}
    </div>
  );
};
