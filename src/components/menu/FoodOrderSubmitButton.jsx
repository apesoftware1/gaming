import { Loader2, Zap } from 'lucide-react';

const SUBMIT_CLASSNAME =
  'w-full py-4 bg-[#E10600] hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-heading font-black text-xs tracking-widest uppercase rounded-xl shadow-[0_0_25px_rgba(225,6,0,0.6)] transition-all flex items-center justify-center gap-2';

const resolveLabel = (isSubmitting, isAuthenticated, needsBooking) => {
  if (isSubmitting) return 'PLACING ORDER…';
  if (!isAuthenticated) return 'SIGN IN TO ORDER';
  if (needsBooking) return 'SELECT A BOOKING';
  return 'PLACE ORDER';
};

/**
 * The order's only action. It is disabled whenever the current intent cannot be
 * submitted — empty cart, an unselected delivery booking, or a submission already in
 * flight — so it can never fire twice for the same intent.
 */
export const FoodOrderSubmitButton = ({
  isSubmitting,
  isAuthenticated,
  needsBooking,
  canSubmit,
  onAction,
}) => (
  <button
    type="button"
    onClick={onAction}
    disabled={!canSubmit || isSubmitting}
    className={SUBMIT_CLASSNAME}
  >
    {isSubmitting ? (
      <Loader2 className="w-4 h-4 animate-spin" />
    ) : (
      <Zap className="w-4 h-4 text-yellow-300" />
    )}
    <span>{resolveLabel(isSubmitting, isAuthenticated, needsBooking)}</span>
  </button>
);
