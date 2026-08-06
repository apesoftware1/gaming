import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Phone, MapPin, Calendar, Clock, Trophy, Coffee, Monitor } from 'lucide-react';

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenBooking: () => void;
  activeSection: string;
}

export const MobileMenu: React.FC<MobileMenuProps> = ({
  isOpen,
  onClose,
  onOpenBooking,
}) => {
  const navLinks = [
    { name: 'Home', href: '#hero', icon: Monitor },
    { name: 'Why Choose Us', href: '#why-us', icon: Clock },
    { name: 'Gaming Stations', href: '#stations', icon: Monitor },
    { name: 'Pricing', href: '#pricing', icon: Calendar },
    { name: 'Tournaments', href: '#tournaments', icon: Trophy },
    { name: 'Gallery', href: '#gallery', icon: Monitor },
    { name: 'Snacks & Drinks', href: '#menu', icon: Coffee },
    { name: 'Contact & Map', href: '#contact', icon: MapPin },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-xl lg:hidden flex flex-col"
        >
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-5 border-b border-white/10">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 bg-[#E10600] rounded-full animate-pulse shadow-[0_0_10px_#E10600]"></span>
              <span className="font-heading font-extrabold text-xl tracking-wider text-white">
                NEXUS <span className="text-[#E10600]">ARENA</span>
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

          {/* Nav Links */}
          <div className="flex-1 overflow-y-auto px-6 py-6 space-y-2">
            {navLinks.map((link) => {
              const Icon = link.icon;
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={onClose}
                  className="flex items-center gap-4 px-4 py-3 rounded-xl text-gray-300 hover:text-white hover:bg-[#E10600]/10 hover:border hover:border-[#E10600]/30 transition-all font-medium text-base group"
                >
                  <Icon className="w-5 h-5 text-[#E10600] group-hover:scale-110 transition-transform" />
                  <span>{link.name}</span>
                </a>
              );
            })}
          </div>

          {/* Footer CTAs */}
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
};
