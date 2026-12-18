import { ChevronLeft, ChevronRight } from 'lucide-react';

const CONTROL_BUTTON_CLASS = 'p-3 rounded-full bg-black/60 border border-white/10 text-gray-300 hover:text-white hover:border-[#E10600] transition-colors';

export const TestimonialControls = ({ currentIndex, totalCount, onPrev, onNext }) => {
  return (
    <div className="flex items-center justify-center sm:justify-end gap-3 pt-8 mt-6 border-t border-white/5">
      <button
        onClick={onPrev}
        className={CONTROL_BUTTON_CLASS}
        aria-label="Previous testimonial"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>
      <span className="text-xs font-heading font-bold text-gray-400">
        {currentIndex + 1} / {totalCount}
      </span>
      <button
        onClick={onNext}
        className={CONTROL_BUTTON_CLASS}
        aria-label="Next testimonial"
      >
        <ChevronRight className="w-5 h-5" />
      </button>
    </div>
  );
};
