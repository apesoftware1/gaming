import { motion } from 'motion/react';
import { Zap } from 'lucide-react';

export const HeroHeading = ({ slide }) => (
  <>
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
  </>
);
