import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, ChevronLeft, ChevronRight, Quote, Gamepad2 } from 'lucide-react';
import { TESTIMONIALS } from '../../data/mockData';

export const TestimonialSlider: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handlePrev = () => {
    setCurrentIndex((currentIndex - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const handleNext = () => {
    setCurrentIndex((currentIndex + 1) % TESTIMONIALS.length);
  };

  const current = TESTIMONIALS[currentIndex];

  return (
    <section className="py-24 bg-[#0A0A0A] relative overflow-hidden">
      {/* Background Accent */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl h-64 bg-[#E10600]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Header */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#171717] border border-[#E10600]/40 text-[#E10600] text-xs font-heading font-extrabold uppercase tracking-widest">
            <Quote className="w-3.5 h-3.5 text-[#E10600]" />
            <span>PLAYER COMMUNITY VERDICT</span>
          </div>
          <h2 className="font-heading font-black text-3xl sm:text-4xl md:text-5xl text-white uppercase tracking-tight">
            GAMER <span className="text-[#E10600] text-glow-red">TESTIMONIALS</span>
          </h2>
        </div>

        {/* Carousel Card */}
        <div className="relative bg-[#171717] rounded-3xl border border-white/10 p-8 sm:p-12 shadow-[0_20px_50px_rgba(0,0,0,0.8)]">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.4 }}
              className="space-y-6 text-center sm:text-left flex flex-col sm:flex-row items-center sm:items-start gap-8"
            >
              {/* Avatar */}
              <div className="relative shrink-0">
                <img
                  src={current.avatar}
                  alt={current.name}
                  className="w-24 h-24 sm:w-28 sm:h-28 rounded-2xl object-cover border-2 border-[#E10600] shadow-[0_0_20px_rgba(225,6,0,0.4)]"
                />
                <span className="absolute -bottom-2 -right-2 p-1.5 rounded-lg bg-[#E10600] text-white shadow-md">
                  <Gamepad2 className="w-4 h-4" />
                </span>
              </div>

              {/* Quote & Author Info */}
              <div className="space-y-4 flex-1">
                {/* Rating Stars */}
                <div className="flex items-center justify-center sm:justify-start gap-1">
                  {[...Array(current.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>

                {/* Comment */}
                <p className="text-gray-200 text-base sm:text-lg leading-relaxed font-normal italic">
                  "{current.comment}"
                </p>

                {/* Author Info */}
                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3 pt-2">
                  <div>
                    <h4 className="font-heading font-black text-white text-base uppercase">
                      {current.name}
                    </h4>
                    <p className="text-xs text-gray-400 font-medium">{current.handle}</p>
                  </div>
                  <span className="hidden sm:inline text-gray-600">•</span>
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-1 rounded-md bg-[#E10600]/20 border border-[#E10600]/40 text-[#E10600] text-[10px] font-heading font-extrabold uppercase">
                      {current.favoriteGame}
                    </span>
                    <span className="px-2.5 py-1 rounded-md bg-white/10 text-gray-300 text-[10px] font-heading font-extrabold uppercase">
                      {current.rank}
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Carousel Controls */}
          <div className="flex items-center justify-center sm:justify-end gap-3 pt-8 mt-6 border-t border-white/5">
            <button
              onClick={handlePrev}
              className="p-3 rounded-full bg-black/60 border border-white/10 text-gray-300 hover:text-white hover:border-[#E10600] transition-colors"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <span className="text-xs font-heading font-bold text-gray-400">
              {currentIndex + 1} / {TESTIMONIALS.length}
            </span>
            <button
              onClick={handleNext}
              className="p-3 rounded-full bg-black/60 border border-white/10 text-gray-300 hover:text-white hover:border-[#E10600] transition-colors"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
