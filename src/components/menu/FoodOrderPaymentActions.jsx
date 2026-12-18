'use client';

import { useState } from 'react';
import { CreditCard, Loader2 } from 'lucide-react';
import { startFoodOrderCheckout } from '../../lib/api/foodOrdersApi';
import { ApiError } from '../../lib/api/ApiError';

const CHECKOUT_ERROR_MESSAGES = {
  PAYMENT_ALREADY_SETTLED: 'This order is already paid — no further payment is needed.',
  PAYMENT_PAYABLE_NOT_ELIGIBLE: 'This order is not eligible for online payment yet — please pay at the counter.',
  PAYMENT_PAYABLE_NOT_PAYABLE: 'This order cannot be paid online at the moment — please pay at the counter.',
  PAYMENT_PROVIDER_NOT_CONFIGURED: 'Online payment is not available right now — please pay at the counter.',
  PAYMENT_PROVIDER_UNAVAILABLE: 'The payment provider is unavailable right now — please try again or pay at the counter.',
};

/**
 * Starts hosted checkout for a created order and redirects. Payment is never treated as
 * complete here — the redirect leaves the app, and the outcome is reconciled from the
 * order's own paymentStatus afterwards. If checkout is unavailable the created order is
 * kept and the customer is told to pay at the counter, never that the order failed.
 */
export const FoodOrderPaymentActions = ({ orderId, isPaid, onDone }) => {
  const [isStartingPayment, setIsStartingPayment] = useState(false);
  const [paymentError, setPaymentError] = useState('');

  const handleStartPayment = async () => {
    setIsStartingPayment(true);
    setPaymentError('');
    try {
      const checkout = await startFoodOrderCheckout(orderId);
      window.location.assign(checkout.checkoutUrl);
    } catch (error) {
      setIsStartingPayment(false);
      setPaymentError(
        error instanceof ApiError
          ? CHECKOUT_ERROR_MESSAGES[error.code] ?? error.message
          : 'We could not start the payment session. Please try again.',
      );
    }
  };

  return (
    <>
      {paymentError && (
        <p className="text-[11px] text-amber-300 bg-amber-500/10 border border-amber-500/30 rounded-lg px-3 py-2 max-w-md mx-auto">
          {paymentError}
        </p>
      )}

      <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
        {!isPaid && (
          <button
            type="button"
            onClick={handleStartPayment}
            disabled={isStartingPayment}
            className="px-8 py-3 bg-[#E10600] hover:bg-red-700 disabled:opacity-60 text-white font-heading font-extrabold text-xs tracking-widest uppercase rounded-xl transition-all shadow-[0_0_15px_rgba(225,6,0,0.4)] flex items-center justify-center gap-2"
          >
            {isStartingPayment ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <CreditCard className="w-4 h-4" />
            )}
            <span>{isStartingPayment ? 'STARTING…' : 'PAY ONLINE'}</span>
          </button>
        )}
        <button
          type="button"
          onClick={onDone}
          className="px-8 py-3 rounded-xl bg-[#171717] hover:bg-white/10 text-gray-300 hover:text-white border border-white/10 font-heading font-extrabold text-xs tracking-widest uppercase transition-all"
        >
          {isPaid ? 'Done' : 'Pay at the counter'}
        </button>
      </div>
    </>
  );
};
