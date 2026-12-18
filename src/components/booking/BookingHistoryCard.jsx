import { formatCurrency } from '../../lib/format/currency';
import {
  formatDurationLabel,
  formatVenueClock,
  formatVenueDay,
  minutesBetweenVenueIso,
} from '../../lib/booking/bookingTime';
import { describeBookingStatus, describePaymentStatus } from '../../lib/booking/bookingStatus';

const DetailRow = ({ label, value, valueClassName = 'text-white' }) => (
  <div className="flex items-center justify-between gap-4">
    <span className="text-[10px] uppercase tracking-wider text-gray-400 font-bold">{label}</span>
    <span className={`text-xs font-heading font-bold text-right ${valueClassName}`}>{value}</span>
  </div>
);

/**
 * One row of a customer's booking history. Booking lifecycle and payment settlement
 * are independent backend states, so they are always shown as two separate rows and
 * every value comes straight from the API response — nothing is derived or invented.
 */
export const BookingHistoryCard = ({ booking, stationName }) => {
  const isPaid = String(booking.paymentStatus).toUpperCase() === 'PAID';
  const duration = minutesBetweenVenueIso(booking.startAt, booking.endAt);

  return (
    <article className="p-4 sm:p-5 rounded-2xl bg-[#171717] border border-white/10 space-y-3">
      <header className="flex items-start justify-between gap-4">
        <div className="space-y-0.5">
          <span className="font-heading font-black text-sm text-white tracking-wide">
            {booking.reference}
          </span>
          <p className="text-[11px] text-gray-400">{stationName ?? 'Gaming station'}</p>
        </div>
        <span className="font-heading font-black text-sm text-[#E10600] whitespace-nowrap">
          {formatCurrency(booking.amountMinor, booking.currency ?? 'ZAR') ?? 'Confirmed at venue'}
        </span>
      </header>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2 pt-1">
        <DetailRow label="Date" value={formatVenueDay(booking.startAt)} />
        <DetailRow
          label="Time"
          value={`${formatVenueClock(booking.startAt)} – ${formatVenueClock(booking.endAt)}`}
        />
        <DetailRow label="Duration" value={formatDurationLabel(duration)} />
        <DetailRow
          label="Booking"
          value={describeBookingStatus(booking.status)}
          valueClassName="text-yellow-400"
        />
        <DetailRow
          label="Payment"
          value={describePaymentStatus(booking.paymentStatus)}
          valueClassName={isPaid ? 'text-emerald-400' : 'text-[#E10600]'}
        />
      </div>
    </article>
  );
};
