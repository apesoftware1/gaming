import { Zap } from 'lucide-react';

const SUBMIT_CLASS_NAME =
  'w-full py-4 bg-[#E10600] hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-heading font-black text-xs tracking-widest uppercase rounded-xl shadow-[0_0_25px_rgba(225,6,0,0.6)] transition-all flex items-center justify-center gap-2';

const resolveSubmitLabel = (isSubmitting, canSubmit, isAuthenticated) => {
  if (isSubmitting) return 'CREATING BOOKING…';
  if (!isAuthenticated) return 'SIGN IN TO BOOK';
  return canSubmit ? 'CONFIRM BOOKING' : 'SELECT A START TIME';
};

/**
 * The booking form's only action. It is disabled whenever the current intent cannot be
 * submitted, and it can never fire twice for the same intent because the form disables it
 * while a submission is in flight.
 */
export const BookingSubmitButton = ({ isSubmitting, canSubmit, isAuthenticated, onAction }) => (
  <button type="button" onClick={onAction} disabled={!canSubmit} className={SUBMIT_CLASS_NAME}>
    <Zap className="w-4 h-4 text-yellow-300" />
    <span>{resolveSubmitLabel(isSubmitting, canSubmit, isAuthenticated)}</span>
  </button>
);
