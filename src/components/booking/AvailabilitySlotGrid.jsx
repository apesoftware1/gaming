import { describeAvailabilityReason } from '../../lib/booking/availabilityReason';
import { formatVenueClock } from '../../lib/booking/bookingTime';

const SLOT_CLASS_NAME = (isSelected, isAvailable) => {
  if (!isAvailable) return 'bg-white/5 border-white/5 text-gray-600 cursor-not-allowed line-through';
  if (isSelected) return 'bg-[#E10600] border-[#E10600] text-white shadow-[0_0_15px_rgba(225,6,0,0.4)]';
  return 'bg-black/60 border-white/10 text-gray-200 hover:border-[#E10600] hover:text-white';
};

/**
 * Start-time slots from the live availability response. Each slot's availability
 * already accounts for the selected duration (the backend only marks a start
 * available when the whole booking fits), so an enabled slot is safe to submit.
 */
export const AvailabilitySlotGrid = ({ slots, selectedSlotStart, onSelectSlot }) => (
  <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
    {slots.map((slot) => {
      const isSelected = selectedSlotStart === slot.start;
      const reason = describeAvailabilityReason(slot.reason);

      return (
        <button
          key={slot.start}
          type="button"
          disabled={!slot.available}
          title={slot.available ? undefined : reason}
          onClick={() => onSelectSlot(slot.start)}
          className={`py-2 rounded-lg border font-heading font-extrabold text-xs tracking-wider transition-all ${
            SLOT_CLASS_NAME(isSelected, slot.available)
          }`}
        >
          {formatVenueClock(slot.start)}
        </button>
      );
    })}
  </div>
);
