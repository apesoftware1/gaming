import { AlertTriangle, Clock } from 'lucide-react';
import { formatCurrency } from '../../lib/format/currency';
import { formatDurationLabel, formatVenueClock, formatVenueDay } from '../../lib/booking/bookingTime';

const SummaryRow = ({ label, value }) => (
  <div className="flex items-center justify-between gap-4">
    <span className="text-[10px] text-gray-400 uppercase font-bold tracking-wider">{label}</span>
    <span className="text-xs font-heading font-bold text-white text-right">{value}</span>
  </div>
);

/**
 * Review panel. The amount is never calculated here — the backend snapshots the
 * price at creation — so a rate is only shown when the API actually returns one,
 * and the payable amount is described as confirmed at checkout.
 */
export const BookingSummary = ({ station, eligibility, date, durationMinutes, slotStart }) => {
  const rate = formatCurrency(station?.hourlyRateMinor, station?.currency ?? 'ZAR');

  return (
    <div className="p-4 rounded-2xl bg-black border border-white/10 space-y-2.5">
      {!eligibility.eligible && (
        <div className="flex items-start gap-2 text-[11px] text-amber-400 bg-amber-500/10 border border-amber-500/30 rounded-lg px-3 py-2">
          <AlertTriangle className="w-3.5 h-3.5 mt-0.5 shrink-0" />
          <span>{eligibility.reason}</span>
        </div>
      )}

      <SummaryRow label="Station" value={station ? `${station.name} (${station.code})` : '—'} />
      <SummaryRow label="Date" value={formatVenueDay(date)} />
      <SummaryRow
        label="Start"
        value={slotStart ? formatVenueClock(slotStart) : 'Choose a start time'}
      />
      <SummaryRow
        label="Duration"
        value={durationMinutes ? formatDurationLabel(durationMinutes) : '—'}
      />

      <div className="pt-2 border-t border-white/10 flex items-center justify-between gap-4">
        <span className="flex items-center gap-1.5 text-[10px] text-gray-400 uppercase font-bold tracking-wider">
          <Clock className="w-3.5 h-3.5 text-[#E10600]" />
          {rate ? `${rate} / hour` : 'Rate'}
        </span>
        <span className="font-heading font-black text-[#E10600] text-sm">Amount confirmed at checkout</span>
      </div>
    </div>
  );
};
