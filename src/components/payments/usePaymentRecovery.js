'use client';

import { useCallback, useEffect, useState } from 'react';
import { useAuth } from '../../lib/auth/useAuth';
import { readPendingPayment } from '../../lib/payments/pendingPaymentStore';
import { readPayableSettlement } from '../../lib/payments/readPayableSettlement';
import { startCheckout } from '../../lib/payments/startCheckout';
import { ApiError } from '../../lib/api/ApiError';

/**
 * Reconciles the payable behind a failed-checkout return. It reads the backend's real
 * settlement state before allowing another checkout, so an already-settled booking is
 * never charged twice, and a refused re-checkout is reported as a paid outcome rather
 * than an error. A booking's paymentStatus has no FAILED value, so an unpaid payable is
 * surfaced as "not yet confirmed" — never asserted as a failed payment.
 */
export const usePaymentRecovery = () => {
  const { ensureSession } = useAuth();
  const [pendingPayment, setPendingPayment] = useState(null);
  const [status, setStatus] = useState('confirming');
  const [isRetrying, setIsRetrying] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    let isActive = true;
    const storedPayment = readPendingPayment();
    setPendingPayment(storedPayment);

    if (!storedPayment?.payableId) {
      setStatus('unknown');
      return undefined;
    }

    const reconcile = async () => {
      try {
        await ensureSession();
      } catch {
        if (isActive) setStatus('unauthenticated');
        return;
      }
      try {
        const settlement = await readPayableSettlement(storedPayment.payableType, storedPayment.payableId);
        if (isActive) setStatus(settlement.state === 'paid' ? 'paid' : 'unsettled');
      } catch {
        if (isActive) setStatus('error');
      }
    };

    reconcile();
    return () => {
      isActive = false;
    };
    // ensureSession has a stable identity in AuthProvider, so the reconcile cannot be
    // torn down and restarted mid-flight.
  }, [ensureSession]);

  const retry = useCallback(async () => {
    setIsRetrying(true);
    setErrorMessage('');
    try {
      await ensureSession();
      // A consumed checkout attempt can never be reused, so always ask for a new one.
      const checkout = await startCheckout({
        payableType: pendingPayment.payableType,
        payableId: pendingPayment.payableId,
      });
      window.location.assign(checkout.checkoutUrl);
    } catch (error) {
      setIsRetrying(false);
      // A settled payable is refused a second checkout; that is a paid outcome.
      if (error instanceof ApiError && error.code === 'PAYMENT_ALREADY_SETTLED') {
        setStatus('paid');
        return;
      }
      setErrorMessage(
        error instanceof ApiError
          ? error.message
          : 'We could not start a new checkout. Please try again.',
      );
    }
  }, [ensureSession, pendingPayment]);

  return { pendingPayment, status, isRetrying, errorMessage, retry };
};
