'use client';

import { Loader2, XCircle } from 'lucide-react';
import { useState } from 'react';
import { withdrawTournamentRegistration } from '../../lib/api/tournamentsApi';
import {
  describeTournamentError,
  WITHDRAWAL_ERROR_MESSAGES,
} from '../../lib/tournament/tournamentErrors';
import {
  ENTRY_ERROR_CLASSNAME,
  ENTRY_SECONDARY_BUTTON_CLASSNAME,
} from './tournamentEntryStyles';

const CONFIRM_BUTTON_CLASSNAME =
  'flex-1 py-2.5 rounded-xl bg-[#E10600] hover:bg-red-700 disabled:opacity-60 text-white font-heading font-extrabold text-[11px] tracking-widest uppercase transition-all flex items-center justify-center gap-2';

/**
 * Withdrawal asks for a second, explicit confirmation because it releases the place, and the copy
 * promises nothing about money: the backend records the withdrawal and reports the entry's new
 * status, but never tells us a refund is owed, so neither does this.
 */
export const RegistrationWithdrawAction = ({ registrationId, onWithdrawn }) => {
  const [isConfirming, setIsConfirming] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleWithdraw = async () => {
    setIsSubmitting(true);
    setErrorMessage('');
    try {
      await withdrawTournamentRegistration({ registrationId });
      onWithdrawn();
    } catch (error) {
      setIsSubmitting(false);
      setErrorMessage(
        describeTournamentError(
          error,
          WITHDRAWAL_ERROR_MESSAGES,
          'We could not withdraw your entry. Please try again.',
        ),
      );
    }
  };

  if (!isConfirming) {
    return (
      <div className="border-t border-white/10 pt-3">
        <button
          type="button"
          onClick={() => setIsConfirming(true)}
          className={ENTRY_SECONDARY_BUTTON_CLASSNAME}
        >
          <XCircle className="w-4 h-4" />
          <span>WITHDRAW ENTRY</span>
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-3 border-t border-white/10 pt-3">
      <p className="text-[11px] text-gray-400 leading-relaxed">
        Withdraw this entry? The backend records the withdrawal and releases your place. It does not
        confirm any money is returned — ask at the desk about anything to do with your payment.
      </p>
      {errorMessage && <p className={ENTRY_ERROR_CLASSNAME}>{errorMessage}</p>}
      <div className="flex gap-2">
        <button
          type="button"
          onClick={handleWithdraw}
          disabled={isSubmitting}
          className={CONFIRM_BUTTON_CLASSNAME}
        >
          {isSubmitting && <Loader2 className="w-4 h-4 animate-spin" />}
          <span>{isSubmitting ? 'WITHDRAWING…' : 'CONFIRM WITHDRAWAL'}</span>
        </button>
        <button
          type="button"
          onClick={() => {
            setIsConfirming(false);
            setErrorMessage('');
          }}
          disabled={isSubmitting}
          className={`${ENTRY_SECONDARY_BUTTON_CLASSNAME} flex-1`}
        >
          <span>KEEP ENTRY</span>
        </button>
      </div>
    </div>
  );
};
