import { ArrowLeft, ArrowRight } from 'lucide-react';

const NEXT_CLASS_NAME =
  'flex-1 py-3 rounded-xl bg-[#E10600] hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-heading font-black text-xs tracking-widest uppercase shadow-[0_0_20px_rgba(225,6,0,0.4)] transition-all flex items-center justify-center gap-2';

const BACK_CLASS_NAME =
  'px-4 py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-gray-300 font-heading font-bold text-xs tracking-widest uppercase transition-all flex items-center justify-center gap-2';

/** Back/Next controls for one wizard step. Next only shows when a handler is supplied. */
export const BookingStepNav = ({ onBack, onNext, nextDisabled, nextLabel = 'NEXT' }) => (
  <div className="flex items-center gap-3">
    {onBack && (
      <button
        type="button"
        onClick={onBack}
        className={`${BACK_CLASS_NAME} ${onNext ? '' : 'flex-1'}`}
      >
        <ArrowLeft className="w-4 h-4" />
        <span>BACK</span>
      </button>
    )}
    {onNext && (
      <button type="button" onClick={onNext} disabled={nextDisabled} className={NEXT_CLASS_NAME}>
        <span>{nextLabel}</span>
        <ArrowRight className="w-4 h-4" />
      </button>
    )}
  </div>
);
