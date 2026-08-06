import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { GalleryItem } from '../../types';

interface LightboxModalProps {
  items: GalleryItem[];
  currentIndex: number | null;
  onClose: () => void;
  onNavigate: (index: number) => void;
}

export const LightboxModal: React.FC<LightboxModalProps> = ({
  items,
  currentIndex,
  onClose,
  onNavigate,
}) => {
  if (currentIndex === null || !items[currentIndex]) return null;

  const currentItem = items[currentIndex];

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    onNavigate((currentIndex - 1 + items.length) % items.length);
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    onNavigate((currentIndex + 1) % items.length);
  };

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-50 bg-black/95 backdrop-blur-xl flex items-center justify-center p-4 sm:p-8"
        onClick={onClose}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 z-10 p-3 rounded-full bg-black/60 border border-white/20 text-white hover:bg-[#E10600] transition-colors"
          aria-label="Close lightbox"
        >
          <X className="w-6 h-6" />
        </button>

        {/* Previous Button */}
        <button
          onClick={handlePrev}
          className="absolute left-4 sm:left-8 z-10 p-3 rounded-full bg-black/60 border border-white/20 text-white hover:bg-[#E10600] transition-colors"
          aria-label="Previous image"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>

        {/* Content */}
        <motion.div
          key={currentItem.id}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          onClick={(e) => e.stopPropagation()}
          className="max-w-5xl w-full max-h-[85vh] flex flex-col items-center"
        >
          <img
            src={currentItem.image}
            alt={currentItem.title}
            className="max-h-[70vh] w-auto object-contain rounded-2xl border border-white/10 shadow-2xl"
          />

          <div className="mt-4 text-center space-y-1">
            <span className="text-[10px] font-heading font-extrabold text-[#E10600] uppercase tracking-widest bg-[#E10600]/10 px-3 py-1 rounded-full border border-[#E10600]/30">
              {currentItem.category}
            </span>
            <h3 className="font-heading font-bold text-white text-xl uppercase pt-1">
              {currentItem.title}
            </h3>
            <p className="text-gray-400 text-xs sm:text-sm max-w-xl mx-auto">
              {currentItem.caption}
            </p>
          </div>
        </motion.div>

        {/* Next Button */}
        <button
          onClick={handleNext}
          className="absolute right-4 sm:right-8 z-10 p-3 rounded-full bg-black/60 border border-white/20 text-white hover:bg-[#E10600] transition-colors"
          aria-label="Next image"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
      </div>
    </AnimatePresence>
  );
};
