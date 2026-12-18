import Link from 'next/link';
import { formatVenueClock, formatVenueDay } from '../../lib/booking/bookingTime';
import { describePaymentStatus } from '../../lib/booking/bookingStatus';
import { describeEntryFee } from '../../lib/tournament/entryFee';
import {
  describeRegistrationStatus,
  describeTournamentType,
} from '../../lib/tournament/tournamentStatus';
import { canWithdrawRegistration } from '../../lib/tournament/tournamentEligibility';
import { RegistrationWithdrawAction } from './RegistrationWithdrawAction';

const DetailRow = ({ label, value, valueClassName = 'text-white' }) => (
  <div className="flex items-center justify-between gap-4">
    <span className="text-[10px] uppercase tracking-wider text-gray-400 font-bold">{label}</span>
    <span className={`text-xs font-heading font-bold text-right ${valueClassName}`}>{value}</span>
  </div>
);

/**
 * One row of a customer's tournament entry history. The entry's lifecycle and its payment
 * settlement are independent backend states, so they are always shown as two separate rows, and
 * every value — reference, dates, type, team, amount and both statuses — comes from the API.
 */
export const RegistrationHistoryCard = ({ registration, onWithdrawn }) => {
  const isPaid = String(registration.paymentStatus).toUpperCase() === 'PAID';

  return (
    <article className="p-4 sm:p-5 rounded-2xl bg-[#171717] border border-white/10 space-y-3">
      <header className="flex items-start justify-between gap-4">
        <div className="space-y-0.5">
          <Link
            href={`/tournaments/${registration.tournamentId}`}
            className="font-heading font-black text-sm text-white tracking-wide hover:text-[#E10600] transition-colors"
          >
            {registration.tournamentName}
          </Link>
          <p className="text-[11px] text-gray-400">{registration.reference}</p>
        </div>
        <span className="font-heading font-black text-sm text-[#E10600] whitespace-nowrap">
          {describeEntryFee(registration.amountMinor, registration.currency)}
        </span>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2 pt-1">
        <DetailRow label="Registered" value={formatVenueDay(registration.createdAt)} />
        <DetailRow
          label="Starts"
          value={`${formatVenueDay(registration.tournamentStartsAt)} ${formatVenueClock(registration.tournamentStartsAt)}`}
        />
        <DetailRow label="Type" value={describeTournamentType(registration.tournamentType)} />
        {registration.teamName && <DetailRow label="Team" value={registration.teamName} />}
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

      {canWithdrawRegistration(registration) && (
        <RegistrationWithdrawAction
          registrationId={registration.id}
          onWithdrawn={onWithdrawn}
        />
      )}
    </article>
  );
};
