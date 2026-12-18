import { Sparkles } from 'lucide-react';
import { getStationBookingEligibility } from '../../lib/booking/stationEligibility';

/**
 * The directory's reserve affordance. It uses the same eligibility rule as the booking
 * form, so a station that is operational but missing its online booking configuration
 * (no hourly rate, or online booking disabled) is not advertised as bookable online —
 * it directs the customer to the desk instead.
 */
export const StationReserveButton = ({ station, onReserve }) => {
  const { eligible, reason } = getStationBookingEligibility(station);
  const isOperational = station.status === 'AVAILABLE';

  const label = eligible
    ? 'RESERVE THIS RIG'
    : isOperational
      ? 'BOOK AT THE DESK'
      : 'UNAVAILABLE NOW';

  return (
    <button
      onClick={() => onReserve(station)}
      disabled={!eligible}
      title={eligible ? undefined : reason}
      className={`w-full py-3 mt-3 rounded-xl font-heading font-extrabold text-xs tracking-widest uppercase transition-all flex items-center justify-center gap-2 ${
        eligible
          ? 'bg-[#E10600] hover:bg-red-700 text-white shadow-[0_0_15px_rgba(225,6,0,0.4)] hover:shadow-[0_0_25px_rgba(225,6,0,0.6)] cursor-pointer'
          : 'bg-white/5 text-gray-500 border border-white/10 cursor-not-allowed'
      }`}
    >
      {eligible && <Sparkles className="w-4 h-4 text-yellow-300" />}
      <span>{label}</span>
    </button>
  );
};
