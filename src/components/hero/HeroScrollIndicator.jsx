import { motion } from 'motion/react';
import { ChevronDown } from 'lucide-react';

export const HeroScrollIndicator = () => (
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
);
