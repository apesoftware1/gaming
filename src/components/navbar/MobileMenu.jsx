import { motion, AnimatePresence } from 'motion/react';
import { X, Phone, Calendar, Clock } from 'lucide-react';
import { MobileNavLinks } from './MobileNavLinks';

const PANEL_TRANSITION = { type: 'spring', stiffness: 300, damping: 32, mass: 0.9 };

/** Full-screen mobile drawer. Slides in from the right, then reveals its links in sequence. */
export const MobileMenu = ({ isOpen, onClose, onOpenBooking, onOpenAuth }) => (
  <AnimatePresence>
    {isOpen && (
      <motion.div
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={PANEL_TRANSITION}
        className="fixed inset-0 z-50 bg-black/95 backdrop-blur-xl lg:hidden flex flex-col will-change-transform"
      >
        <div className="flex items-center justify-between px-6 py-5 border-b border-white/10">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 bg-[#E10600] rounded-full animate-pulse shadow-[0_0_10px_#E10600]"></span>
            <span className="font-heading font-extrabold text-xl tracking-wider text-white">
              GAME <span className="text-[#E10600]">ARENA</span>
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/10 transition-colors"
            aria-label="Close menu"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-6">
          <MobileNavLinks onClose={onClose} onOpenAuth={onOpenAuth} />
        </div>

        <div className="p-6 border-t border-white/10 bg-[#171717]/80 space-y-4">
          <button
            onClick={() => {
              onClose();
              onOpenBooking();
            }}
            className="w-full py-3.5 bg-[#E10600] hover:bg-red-700 text-white font-heading font-bold text-sm tracking-wider uppercase rounded-xl shadow-[0_0_20px_rgba(225,6,0,0.5)] transition-all flex items-center justify-center gap-2"
          >
            <Calendar className="w-4 h-4" />
            BOOK A STATION NOW
          </button>
          <div className="flex items-center justify-around text-xs text-gray-400 pt-2">
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5 text-[#E10600]" /> Open 24/7
            </span>
            <span className="flex items-center gap-1">
              <Phone className="w-3.5 h-3.5 text-[#E10600]" /> +27 11 800 4263
            </span>
          </div>
        </div>
      </motion.div>
    )}
  </AnimatePresence>
);
