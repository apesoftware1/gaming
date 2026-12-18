import { motion } from 'motion/react';
import { Calendar, Tag, Zap, Wifi, ShieldCheck } from 'lucide-react';

// Platform capabilities the site can actually support; hardware and opening-hours claims are
// deliberately not asserted here.
const FEATURE_BULLETS = [
  { icon: Wifi, label: 'Live station availability' },
  { icon: ShieldCheck, label: 'Secure hosted checkout' },
  { icon: Zap, label: 'Bookings saved to your account' },
];

export const HeroCallToAction = ({ onOpenBooking }) => (
  <>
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
        href="/#pricing"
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
      {FEATURE_BULLETS.map(({ icon: Icon, label }) => (
        <div
          key={label}
          className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-black/40 border border-white/10"
        >
          <Icon className="w-4 h-4 text-[#E10600]" />
          <span>{label}</span>
        </div>
      ))}
    </motion.div>
  </>
);
