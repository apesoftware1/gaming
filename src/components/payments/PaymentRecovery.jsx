'use client';

import Link from 'next/link';
import { Loader2, RefreshCw } from 'lucide-react';
import { PaymentResultCard } from './PaymentResultCard';
import { SECONDARY_ACTION_CLASSNAME } from './paymentActionStyles';
import { PRESENTATION_BY_OUTCOME } from './paymentOutcomePresentation';
import { usePaymentRecovery } from './usePaymentRecovery';

const RETRY_BUTTON_CLASSNAME =
  'px-8 py-3 bg-[#E10600] hover:bg-red-700 disabled:opacity-60 text-white font-heading font-extrabold text-xs tracking-widest uppercase rounded-xl transition-all shadow-[0_0_15px_rgba(225,6,0,0.4)] flex items-center justify-center gap-2';

/**
 * Failed-checkout return page. The retry is offered only once the backend has
 * confirmed the payable is still unsettled, and it is always a manual action — there
 * is deliberately no automatic checkout retry loop.
 */
export const PaymentRecovery = () => {
  const { pendingPayment, status, isRetrying, errorMessage, retry } = usePaymentRecovery();
  const presentation = PRESENTATION_BY_OUTCOME[status] ?? PRESENTATION_BY_OUTCOME.confirming;
  const canRetry = status === 'unsettled' && Boolean(pendingPayment?.payableId);

  return (
    <PaymentResultCard
      variant={presentation.variant}
      statusLabel={presentation.statusLabel}
      heading={presentation.heading}
      message={presentation.message}
      reference={pendingPayment?.paymentAttemptId ?? null}
    >
      {canRetry && (
        <button onClick={retry} disabled={isRetrying} className={RETRY_BUTTON_CLASSNAME}>
          {isRetrying ? <Loader2 className="w-4 h-4 animate-spin" /> : <RefreshCw className="w-4 h-4" />}
          <span>{isRetrying ? 'STARTING…' : 'TRY PAYMENT AGAIN'}</span>
        </button>
      )}
      <Link href="/" className={SECONDARY_ACTION_CLASSNAME}>
        Back to Home
      </Link>
      {errorMessage && (
        <p className="w-full text-[11px] text-[#E10600] bg-[#E10600]/10 border border-[#E10600]/30 rounded-lg px-3 py-2">
          {errorMessage}
        </p>
      )}
    </PaymentResultCard>
  );
};
