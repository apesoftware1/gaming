'use client';

import { useEffect, useState } from 'react';
import { useAuth } from '../../lib/auth/useAuth';
import { clearPendingPayment, readPendingPayment } from '../../lib/payments/pendingPaymentStore';
import { pollUntilSettled } from '../../lib/payments/pollUntilSettled';
import { PaymentOutcomeCard } from './PaymentOutcomeCard';

/**
 * The browser arriving on this page is not evidence of payment. The full-page
 * PayFast redirect has wiped the in-memory access token, so this component
 * first rebuilds the session from the refresh cookie, then asks our own backend
 * whether the payable has actually settled.
 */
export const PaymentSuccessPoller = () => {
  const { ensureSession } = useAuth();

  const [outcome, setOutcome] = useState('confirming');
  const [reference, setReference] = useState(null);

  useEffect(() => {
    let isActive = true;
    const storedPayment = readPendingPayment();

    if (!storedPayment?.payableId) {
      setOutcome('no-pending');
      return undefined;
    }
    setReference(storedPayment.paymentAttemptId ?? null);

    const confirmPayment = async () => {
      try {
        await ensureSession();
      } catch {
        if (isActive) setOutcome('unauthenticated');
        return;
      }

      try {
        const settlement = await pollUntilSettled({
          payableType: storedPayment.payableType,
          payableId: storedPayment.payableId,
        });
        if (!isActive) return;
        if (settlement.payable?.reference) setReference(settlement.payable.reference);
        // Only a settled payable is dropped. Keeping an unresolved record lets a
        // revisit reconcile, whereas keeping a settled one would let the failed
        // page start a second checkout for an already-paid payable.
        if (settlement.state === 'paid' || settlement.state === 'failed') {
          clearPendingPayment();
        }
        setOutcome(settlement.state === 'pending' ? 'error' : settlement.state);
      } catch {
        if (isActive) setOutcome('error');
      }
    };

    confirmPayment();
    return () => {
      isActive = false;
    };
    // Safe to depend on directly: AuthProvider gives ensureSession a stable
    // identity, so the poll cannot be torn down and restarted mid-flight.
  }, [ensureSession]);

  return <PaymentOutcomeCard outcome={outcome} reference={reference} />;
};
