import { formatCurrency } from '../../../lib/format/currency';
import { describeStationStatus } from '../../../lib/staff/stationForm';
import { getStationTypePresentation } from '../../stations/stationPresentation';
import { StatusBadge } from '../StatusBadge';
import { StaffStationActions } from './StaffStationActions';

const Row = ({ label, value, valueClassName = 'text-white' }) => (
  <div className="flex items-baseline justify-between gap-3">
    <dt className="text-gray-400">{label}</dt>
    <dd className={`font-heading font-bold ${valueClassName}`}>{value}</dd>
  </div>
);

/**
 * One station in the management list. Eligibility for online booking is only claimed when the
 * backend reports a flag *and* a positive minor-unit rate, so a flagged station with no rate is
 * shown as not eligible rather than being presented as bookable.
 */
export const StaffStationRow = ({ station, onEdit, onChanged }) => {
  const rate = formatCurrency(station.hourlyRateMinor, station.currency ?? 'ZAR');
  const hasRate = Number(station.hourlyRateMinor) > 0;
  const eligible = station.onlineBookable === true && hasRate;

  return (
    <article className="space-y-3 rounded-2xl border border-white/10 bg-[#171717] p-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="font-heading text-sm font-black text-white">{station.name}</p>
          <p className="text-[11px] text-gray-400">
            {station.code} · {getStationTypePresentation(station.type).label}
          </p>
        </div>
        <StatusBadge value={station.status} label={describeStationStatus(station.status)} />
      </div>

      <dl className="grid grid-cols-1 gap-x-8 gap-y-1 text-[11px] sm:grid-cols-2">
        <Row label="Hourly rate" value={rate ?? 'Not set'} />
        <Row
          label="Booking window"
          value={`${station.minBookingMinutes}–${station.maxBookingMinutes} min`}
        />
        <div className="sm:col-span-2">
          <Row
            label="Online booking"
            value={
              eligible
                ? 'Eligible'
                : station.onlineBookable
                  ? 'Flagged but no rate — not eligible'
                  : 'At the desk only'
            }
            valueClassName={eligible ? 'text-emerald-400' : 'text-yellow-400'}
          />
        </div>
      </dl>

      <StaffStationActions station={station} onEdit={onEdit} onChanged={onChanged} />
    </article>
  );
};
