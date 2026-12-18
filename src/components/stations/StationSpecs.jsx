import { Banknote, CalendarClock, Clock3, ShieldCheck } from 'lucide-react';
import { formatCurrency } from '../../lib/format/currency';

const SpecRow = ({ icon: SpecIcon, label, children }) => (
  <div className="flex items-center gap-2 text-gray-300">
    <SpecIcon className="w-4 h-4 text-[#E10600] shrink-0" />
    <span className="font-semibold text-white">{label}</span> {children}
  </div>
);

// Time-slot availability is deliberately separate from the operational status badge:
// a station can be operationally AVAILABLE yet have no free slot left today.
const describeSlots = (availability) => {
  if (!availability) return { label: 'Slot data unavailable' };
  if (availability.total === 0) return { label: 'No slots published' };
  if (availability.available === 0) return { label: 'Fully booked today' };
  return { label: `${availability.available} of ${availability.total} slots free today` };
};

export const StationSpecs = ({ station, availability }) => {
  const slots = describeSlots(availability);
  // The rate is only shown when the backend actually returns one; hourlyRateMinor is
  // currently null for every station, so no price is invented or displayed.
  const rate = formatCurrency(station.hourlyRateMinor, station.currency ?? 'ZAR');

  return (
    <div className="space-y-2 text-xs">
      {rate && (
        <SpecRow icon={Banknote} label="Rate:">
          {rate} / hour
        </SpecRow>
      )}
      <SpecRow icon={Clock3} label="Booking window:">
        {station.minBookingMinutes}–{station.maxBookingMinutes} min
      </SpecRow>
      <SpecRow icon={ShieldCheck} label="Online booking:">
        {station.onlineBookable ? 'Available' : 'At the desk only'}
      </SpecRow>
      <SpecRow icon={CalendarClock} label="Today:">
        {slots.label}
      </SpecRow>
    </div>
  );
};
