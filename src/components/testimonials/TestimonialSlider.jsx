import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Quote } from 'lucide-react';
import { TESTIMONIALS } from '../../data/testimonials';
import { TestimonialContent } from './TestimonialContent';
import { TestimonialControls } from './TestimonialControls';

export const TestimonialSlider = () => {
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
          <p className="text-[11px] text-gray-500 leading-relaxed">
            Illustrative sample feedback, not verified customer reviews.
          </p>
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
              <TestimonialContent testimonial={current} />
            </motion.div>
          </AnimatePresence>

          {/* Carousel Controls */}
          <TestimonialControls
            currentIndex={currentIndex}
            totalCount={TESTIMONIALS.length}
            onPrev={handlePrev}
            onNext={handleNext}
          />
        </div>
      </div>
    </section>
  );
};
