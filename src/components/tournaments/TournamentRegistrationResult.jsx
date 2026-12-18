'use client';

import Link from 'next/link';
import { CheckCircle2 } from 'lucide-react';
import { describePaymentStatus } from '../../lib/booking/bookingStatus';
import { describeEntryFee } from '../../lib/tournament/entryFee';
import {
  describeRegistrationStatus,
  describeTournamentType,
} from '../../lib/tournament/tournamentStatus';
import { TournamentPaymentAction } from './TournamentPaymentAction';

const DetailRow = ({ label, value, valueClassName = 'text-white' }) => (
  <div className="flex items-center justify-between gap-4">
    <span className="text-[10px] uppercase tracking-wider text-gray-400 font-bold">{label}</span>
    <span className={`text-xs font-heading font-bold text-right ${valueClassName}`}>{value}</span>
  </div>
);

const isStatus = (value, expected) => String(value ?? '').toUpperCase() === expected;

/**
 * The backend's own registration response, shown the moment an entry exists. Nothing here is a
 * client-side "success": the reference, amount, entry status and payment status all come from that
 * response, and the two statuses stay separate because the backend keeps them so. A paid entry is
 * never presented as confirmable before the payment settles.
 */
export const TournamentRegistrationResult = ({ registration }) => {
  const isPaid = isStatus(registration.paymentStatus, 'PAID');
  const owesPayment = isStatus(registration.status, 'PENDING_PAYMENT') && !isPaid;
  const isConfirmed = isStatus(registration.status, 'CONFIRMED');

  return (
    <aside className="lg:col-span-1 p-5 rounded-2xl bg-[#171717] border border-emerald-500/40 space-y-4 h-fit">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center border border-emerald-500/40">
          <CheckCircle2 className="w-5 h-5" />
        </div>
        <div>
          <p className="text-[10px] uppercase tracking-widest text-gray-400 font-heading font-bold">
            Entry created
          </p>
          <p className="font-heading font-black text-sm text-white">{registration.reference}</p>
        </div>
      </div>

      <div className="space-y-0.5">
        <p className="font-heading font-bold text-sm text-white">{registration.tournamentName}</p>
        <p className="text-[11px] text-gray-400">
          {describeTournamentType(registration.tournamentType)} tournament ·{' '}
          {registration.tournamentReference}
        </p>
      </div>

      <div className="space-y-2 border-t border-white/10 pt-3">
        <DetailRow
          label="Amount"
          value={describeEntryFee(registration.amountMinor, registration.currency)}
        />
        <DetailRow
          label="Entry"
          value={describeRegistrationStatus(registration.status)}
          valueClassName="text-yellow-400"
        />
        <DetailRow
          label="Payment"
          value={describePaymentStatus(registration.paymentStatus)}
          valueClassName={isPaid ? 'text-emerald-400' : 'text-[#E10600]'}
        />
      </div>

      {owesPayment ? (
        <div className="space-y-3 border-t border-white/10 pt-3">
          <TournamentPaymentAction registrationId={registration.id} />
        </div>
      ) : (
        <p className="text-[11px] text-gray-400 leading-relaxed">
          {isPaid
            ? 'Your entry is confirmed and paid. Keep your reference handy.'
            : 'Free entry — your place is confirmed straight away. Keep your reference handy.'}
        </p>
      )}

      <Link
        href="/my-tournaments"
        className="block text-center py-3 rounded-xl bg-[#171717] hover:bg-white/10 text-gray-300 hover:text-white border border-white/10 font-heading font-extrabold text-xs tracking-widest uppercase transition-all"
      >
        VIEW MY TOURNAMENTS
      </Link>

      {!isConfirmed && !owesPayment && (
        <p className="text-[10px] text-gray-500 leading-relaxed">
          This entry is no longer holding a place. Check My Tournaments for its current status.
        </p>
      )}
    </aside>
  );
};
