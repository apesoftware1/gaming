import React from 'react';
import { motion } from 'motion/react';
import { Calendar, Tag, ChevronDown, Zap, Wifi, ShieldCheck } from 'lucide-react';
import { HERO_SLIDES } from '../../data/mockData';

interface HeroContentProps {
  currentSlide: number;
  onOpenBooking: () => void;
}

export const HeroContent: React.FC<HeroContentProps> = ({ currentSlide, onOpenBooking }) => {
  const slide = HERO_SLIDES[currentSlide];

  return (
    <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex flex-col justify-center pt-20 pb-12">
      <div className="max-w-4xl mx-auto text-center flex flex-col items-center space-y-6 sm:space-y-8">
        {/* Badge */}
        <motion.div
          key={`badge-${slide.id}`}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#171717]/90 border border-[#E10600]/40 text-[#E10600] text-xs font-heading font-extrabold uppercase tracking-widest shadow-[0_0_20px_rgba(225,6,0,0.3)]"
        >
          <Zap className="w-3.5 h-3.5 animate-bounce text-[#E10600]" />
          <span>{slide.tag}</span>
        </motion.div>

        {/* Heading */}
        <motion.div
          key={`title-${slide.id}`}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="space-y-2"
        >
          <h1 className="font-heading font-black text-5xl sm:text-7xl md:text-8xl lg:text-9xl tracking-tight text-white uppercase leading-[0.88]">
            GAME.{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-200 to-[#E10600]">
              PLAY.
            </span>{' '}
            <span className="text-[#E10600] text-glow-red">
              WIN.
            </span>
          </h1>
        </motion.div>

        {/* Subtitle & Description */}
        <motion.div
          key={`desc-${slide.id}`}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="space-y-3 max-w-2xl mx-auto"
        >
          <p className="font-heading font-bold text-lg sm:text-2xl text-gray-200 tracking-wide uppercase">
            {slide.subtitle}
          </p>
          <p className="text-gray-400 text-sm sm:text-base leading-relaxed font-normal">
            {slide.description}
          </p>
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-wrap items-center justify-center gap-4 pt-2"
        >
          <button
            onClick={onOpenBooking}
            className="px-8 py-4 bg-[#E10600] hover:bg-red-700 text-white font-heading font-black text-sm tracking-widest uppercase rounded-xl shadow-[0_0_30px_rgba(225,6,0,0.6)] hover:shadow-[0_0_40px_rgba(225,6,0,0.8)] transition-all duration-300 hover:scale-105 active:scale-95 flex items-center gap-3 group"
          >
            <Calendar className="w-5 h-5 text-white group-hover:rotate-12 transition-transform" />
            <span>BOOK A STATION</span>
          </button>

          <a
            href="#pricing"
            className="px-8 py-4 bg-[#171717]/80 hover:bg-white/10 text-white border border-white/20 hover:border-white/50 font-heading font-bold text-sm tracking-widest uppercase rounded-xl backdrop-blur-md transition-all duration-300 flex items-center gap-2 hover:scale-105"
          >
            <Tag className="w-4 h-4 text-[#E10600]" />
            <span>VIEW PRICING</span>
          </a>
        </motion.div>

        {/* Feature Bullets */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="flex flex-wrap items-center justify-center gap-6 pt-4 text-xs sm:text-sm text-gray-300 font-medium"
        >
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-black/40 border border-white/10">
            <Wifi className="w-4 h-4 text-[#E10600]" />
            <span>10Gbps Symmetrical Fiber</span>
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-black/40 border border-white/10">
            <ShieldCheck className="w-4 h-4 text-[#E10600]" />
            <span>RTX 4090 Rigs + 240Hz</span>
          </div>
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-black/40 border border-white/10">
            <Zap className="w-4 h-4 text-[#E10600]" />
            <span>Open 24/7 All Days</span>
          </div>
        </motion.div>
      </div>

      {/* Bottom Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-4 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-gray-400 hover:text-white transition-colors cursor-pointer"
        onClick={() => {
          document.getElementById('quick-cta')?.scrollIntoView({ behavior: 'smooth' });
        }}
      >
        <span className="font-heading text-[10px] font-bold tracking-widest uppercase">
          SCROLL DOWN
        </span>
        <ChevronDown className="w-4 h-4 text-[#E10600]" />
      </motion.div>
    </div>
  );
};
