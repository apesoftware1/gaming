import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Monitor, Calendar, Clock, Gamepad2, ArrowRight, Zap, CheckCircle2 } from 'lucide-react';

interface QuickBookingCTAProps {
  onOpenBookingWithCategory: (category: 'pc' | 'ps5' | 'vip' | 'stream') => void;
}

export const QuickBookingCTA: React.FC<QuickBookingCTAProps> = ({
  onOpenBookingWithCategory,
}) => {
  const [selectedStationType, setSelectedStationType] = useState<'pc' | 'ps5' | 'vip' | 'stream'>('pc');
  const [durationHours, setDurationHours] = useState<number>(2);

  const categories = [
    { id: 'pc', label: 'RTX 4080 Gaming Rig', rate: 35, icon: Monitor, tag: '240Hz Gaming' },
    { id: 'ps5', label: 'PS5 Lounge & 4K OLED', rate: 40, icon: Gamepad2, tag: 'Couch Gaming' },
    { id: 'vip', label: 'VIP Titan Booth', rate: 50, icon: Zap, tag: 'RTX 4090 Monster' },
    { id: 'stream', label: 'Streamer Pod', rate: 60, icon: Clock, tag: 'Soundproof Studio' },
  ];

  const calculateEstimate = () => {
    const cat = categories.find((c) => c.id === selectedStationType);
    return (cat ? cat.rate : 35) * durationHours;
  };

  return (
    <section id="quick-cta" className="relative z-20 -mt-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="bg-[#171717] rounded-3xl border border-white/10 p-6 sm:p-8 lg:p-10 shadow-[0_20px_50px_rgba(0,0,0,0.9)] relative overflow-hidden">
        {/* Glowing Red Top Border */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#E10600] to-transparent" />

        <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-8 lg:gap-10">
          {/* Left Title */}
          <div className="lg:w-4/12 space-y-2">
            <div className="flex items-center gap-2 text-[#E10600] font-heading font-extrabold text-xs tracking-widest uppercase">
              <Zap className="w-4 h-4 animate-pulse text-[#E10600]" />
              <span>INSTANT RESERVATION</span>
            </div>
            <h2 className="font-heading font-black text-2xl sm:text-3xl lg:text-4xl text-white uppercase tracking-tight leading-tight">
              QUICK <span className="text-[#E10600] text-glow-red">STATION</span> SELECTOR
            </h2>
            <p className="text-gray-400 text-xs sm:text-sm leading-relaxed">
              Select setup and duration to check live rate and reserve in 1 click.
            </p>
          </div>

          {/* Center / Right Selector Inputs Box */}
          <div className="lg:w-8/12 bg-black/70 p-5 sm:p-6 rounded-2xl border border-white/10 shadow-inner">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-end">
              {/* 1. Station Type Selector */}
              <div className="md:col-span-5 space-y-2">
                <label className="text-xs font-heading font-extrabold text-gray-300 uppercase tracking-wider block">
                  1. SELECT SETUP
                </label>
                <div className="relative">
                  <select
                    value={selectedStationType}
                    onChange={(e) => setSelectedStationType(e.target.value as any)}
                    className="w-full bg-[#171717] border border-white/15 rounded-xl px-4 py-3 text-white font-heading text-xs sm:text-sm font-bold focus:border-[#E10600] focus:ring-1 focus:ring-[#E10600] focus:outline-none transition-all cursor-pointer shadow-inner appearance-none"
                  >
                    {categories.map((c) => (
                      <option key={c.id} value={c.id} className="bg-[#171717] text-white">
                        {c.label} (R{c.rate}/hr)
                      </option>
                    ))}
                  </select>
                  <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3 text-gray-400">
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                      <path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" />
                    </svg>
                  </div>
                </div>
              </div>

              {/* 2. Duration Selector */}
              <div className="md:col-span-4 space-y-2">
                <label className="text-xs font-heading font-extrabold text-gray-300 uppercase tracking-wider block">
                  2. DURATION (HOURS)
                </label>
                <div className="flex items-center gap-1.5 bg-[#171717] border border-white/15 rounded-xl p-1.5 h-[46px]">
                  {[1, 2, 3, 5].map((hrs) => (
                    <button
                      key={hrs}
                      type="button"
                      onClick={() => setDurationHours(hrs)}
                      className={`flex-1 h-full rounded-lg text-xs font-heading font-extrabold tracking-wider uppercase transition-all flex items-center justify-center ${
                        durationHours === hrs
                          ? 'bg-[#E10600] text-white shadow-[0_0_12px_rgba(225,6,0,0.5)]'
                          : 'text-gray-400 hover:text-white hover:bg-white/5'
                      }`}
                    >
                      {hrs}h
                    </button>
                  ))}
                </div>
              </div>

              {/* 3. Total Estimate & Reserve Button */}
              <div className="md:col-span-3 space-y-2 flex flex-col justify-end">
                <div className="flex items-center justify-between px-1">
                  <span className="text-gray-400 font-heading font-bold text-xs uppercase tracking-wider">
                    ESTIMATE:
                  </span>
                  <span className="font-heading font-black text-[#E10600] text-xl sm:text-2xl tracking-tight">
                    R{calculateEstimate()}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenBookingWithCategory(selectedStationType)}
                  className="w-full py-3 px-4 bg-[#E10600] hover:bg-red-700 text-white font-heading font-black text-xs tracking-widest uppercase rounded-xl shadow-[0_0_20px_rgba(225,6,0,0.5)] hover:shadow-[0_0_30px_rgba(225,6,0,0.8)] transition-all flex items-center justify-center gap-2 group whitespace-nowrap"
                >
                  <span>RESERVE NOW</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Live Ticker Banner */}
        <div className="mt-6 pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-4 text-xs sm:text-sm text-gray-300">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>Instant confirmation</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>No cancellation fee</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>Free beverage with 3+ hour bookings</span>
          </div>
        </div>
      </div>
    </section>
  );
};
