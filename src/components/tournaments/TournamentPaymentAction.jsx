'use client';

import { CreditCard, Loader2 } from 'lucide-react';
import { useState } from 'react';
import { startRegistrationCheckout } from '../../lib/api/tournamentsApi';
import {
  CHECKOUT_ERROR_MESSAGES,
  describeTournamentError,
} from '../../lib/tournament/tournamentErrors';
import { ENTRY_ACTION_BUTTON_CLASSNAME, ENTRY_ERROR_CLASSNAME } from './tournamentEntryStyles';

/**
 * Starts hosted checkout for a registration the backend created and left owing money. The entry is
 * never touched here — only the payable is — so a refusal (including 503
 * PAYMENT_PROVIDER_NOT_CONFIGURED) leaves the registration exactly as the backend reported it, and
 * the copy says so instead of implying the entry itself failed.
 */
export const TournamentPaymentAction = ({ registrationId }) => {
  const [isStarting, setIsStarting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleStartPayment = async () => {
    setIsStarting(true);
    setErrorMessage('');
    try {
      const checkout = await startRegistrationCheckout(registrationId);
      window.location.assign(checkout.checkoutUrl);
    } catch (error) {
      setIsStarting(false);
      setErrorMessage(
        describeTournamentError(
          error,
          CHECKOUT_ERROR_MESSAGES,
          'We could not start the payment session. Please try again.',
        ),
      );
    }
  };

  return (
    <>
      {errorMessage && <p className={ENTRY_ERROR_CLASSNAME}>{errorMessage}</p>}
      <button
        type="button"
        onClick={handleStartPayment}
        disabled={isStarting}
        className={ENTRY_ACTION_BUTTON_CLASSNAME}
      >
        {isStarting ? <Loader2 className="w-4 h-4 animate-spin" /> : <CreditCard className="w-4 h-4" />}
        <span>{isStarting ? 'STARTING…' : 'PAY ENTRY FEE'}</span>
      </button>
      <p className="text-[10px] text-gray-500 leading-relaxed">
        You will be taken to our payment provider&apos;s hosted page. Your place is held while the
        entry is unpaid, and it is only marked paid once our backend confirms the payment.
      </p>
    </>
  );
};
