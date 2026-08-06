import React from 'react';
import { PRIZE_DISTRIBUTIONS } from '../../data/mockData';
import { Trophy, Award, Zap, CheckCircle2, Gift } from 'lucide-react';

export const PrizeBreakdownCard: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="text-center max-w-2xl mx-auto space-y-2">
        <h3 className="font-heading font-black text-2xl sm:text-3xl text-white uppercase tracking-tight">
          PRIZE POOL & <span className="text-[#E10600] text-glow-red">REWARDS DISTRIBUTION</span>
        </h3>
        <p className="text-gray-400 text-xs sm:text-sm">
          Every tournament features guaranteed cash payouts, hardware gear, VIP station credits, and custom trophies.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {PRIZE_DISTRIBUTIONS.map((item, idx) => (
          <div
            key={item.place}
            className={`bg-[#171717] rounded-2xl border p-6 flex flex-col justify-between space-y-6 transition-all hover:scale-105 duration-300 ${
              idx === 0
                ? 'border-yellow-500 shadow-[0_0_30px_rgba(234,179,8,0.3)] bg-gradient-to-b from-[#171717] via-[#171717] to-yellow-950/20'
                : 'border-white/10 hover:border-[#E10600]'
            }`}
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div
                  className={`w-12 h-12 rounded-xl flex items-center justify-center font-bold ${
                    idx === 0
                      ? 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/40 shadow-lg'
                      : 'bg-[#E10600]/20 text-[#E10600] border border-[#E10600]/40'
                  }`}
                >
                  {item.icon === 'Trophy' ? (
                    <Trophy className="w-6 h-6 animate-bounce" />
                  ) : item.icon === 'Zap' ? (
                    <Zap className="w-6 h-6" />
                  ) : (
                    <Award className="w-6 h-6" />
                  )}
                </div>
                <span className="px-3 py-1 rounded-full bg-black/60 font-heading font-black text-xs text-gray-300 border border-white/10 uppercase">
                  {item.percentage}
                </span>
              </div>

              <div>
                <span className="text-[10px] font-heading font-extrabold text-gray-400 uppercase tracking-wider">
                  {item.place}
                </span>
                <h4
                  className={`font-heading font-black text-2xl sm:text-3xl uppercase tracking-tight ${
                    idx === 0 ? 'text-yellow-400' : 'text-[#E10600]'
                  }`}
                >
                  {item.cashValue}
                </h4>
              </div>

              <div className="space-y-2 border-t border-white/10 pt-4">
                <span className="text-[10px] font-heading font-bold text-gray-400 uppercase tracking-widest block">
                  BONUS PERKS & GEAR
                </span>
                <ul className="space-y-1.5 text-xs text-gray-300">
                  {item.perks.map((perk, pIdx) => (
                    <li key={pIdx} className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{perk}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="pt-2 text-center border-t border-white/5 text-[10px] font-heading text-gray-400 uppercase tracking-wider">
              PAID OUT IMMEDIATELY POST-MATCH
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
