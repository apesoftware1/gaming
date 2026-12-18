'use client';

import { CheckCircle2 } from 'lucide-react';
import { formatCurrency } from '../../lib/format/currency';
import { describeBookingStatus, describePaymentStatus } from '../../lib/booking/bookingStatus';
import { formatDurationLabel, formatVenueClock, formatVenueDay, minutesBetweenVenueIso } from '../../lib/booking/bookingTime';
import { BookingPaymentActions } from './BookingPaymentActions';

const ConfirmationRow = ({ label, value, valueClassName = 'text-white', withDivider = true }) => (
  <div className={`flex justify-between items-center gap-4 text-xs ${withDivider ? 'border-b border-white/10 pb-2' : ''}`}>
    <span className="text-gray-400">{label}</span>
    <span className={`font-heading font-bold text-right ${valueClassName}`}>{value}</span>
  </div>
);

/**
 * Shown only after the backend has created the booking. Every value — reference,
 * statuses and amount — comes from that response; nothing is fabricated, and booking
 * status is always shown separately from payment status because they are independent.
 */
export const BookingConfirmation = ({ booking, station, onDone }) => {
  const isPaid = String(booking.paymentStatus).toUpperCase() === 'PAID';
  const amount = formatCurrency(booking.amountMinor, booking.currency ?? 'ZAR');
  const duration = minutesBetweenVenueIso(booking.startAt, booking.endAt);

  return (
    <div className="text-center py-4 space-y-6">
      <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 mx-auto flex items-center justify-center border border-emerald-500/40">
        <CheckCircle2 className="w-9 h-9" />
      </div>

      <div className="space-y-1">
        <span className="text-xs font-heading font-extrabold text-[#E10600] tracking-widest uppercase">
          BOOKING CREATED
        </span>
        <h3 className="font-heading font-black text-2xl sm:text-3xl text-white uppercase">
          REFERENCE {booking.reference}
        </h3>
      </div>

      <div className="p-5 rounded-2xl bg-black border border-white/10 max-w-md mx-auto space-y-3 text-left">
        <ConfirmationRow label="STATION:" value={station ? `${station.name} (${station.code})` : 'Station'} valueClassName="text-[#E10600]" />
        <ConfirmationRow label="DATE:" value={formatVenueDay(booking.startAt)} />
        <ConfirmationRow
          label="TIME:"
          value={`${formatVenueClock(booking.startAt)} – ${formatVenueClock(booking.endAt)} (${formatDurationLabel(duration)})`}
        />
        <ConfirmationRow label="AMOUNT:" value={amount ?? 'Confirmed at venue'} />
        <ConfirmationRow label="BOOKING:" value={describeBookingStatus(booking.status)} valueClassName="text-yellow-400" />
        <ConfirmationRow label="PAYMENT:" value={describePaymentStatus(booking.paymentStatus)} valueClassName={isPaid ? 'text-emerald-400' : 'text-[#E10600]'} withDivider={false} />
      </div>

      <BookingPaymentActions bookingId={booking.id} isPaid={isPaid} onDone={onDone} />

      <p className="text-[11px] text-gray-500 max-w-sm mx-auto">
        Your booking stays pending until the venue confirms it, and payment is only marked paid once the
        backend confirms it.
      </p>
    </div>
  );
};
