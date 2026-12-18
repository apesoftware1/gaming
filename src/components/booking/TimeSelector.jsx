import { AvailabilitySlotGrid } from './AvailabilitySlotGrid';
import { SessionTimingFields } from './SessionTimingFields';

const SlotStateNote = ({ children, tone = 'muted' }) => (
  <p className={`text-[11px] ${tone === 'error' ? 'text-[#E10600]' : 'text-gray-400'}`}>{children}</p>
);

const renderStartTimes = ({
  isEligible,
  availabilityStatus,
  reloadAvailability,
  slots,
  selectedSlotStart,
  onSelectSlot,
}) => {
  if (!isEligible) {
    return <SlotStateNote>Select a station that supports online booking to see its start times.</SlotStateNote>;
  }
  if (availabilityStatus === 'loading') return <SlotStateNote>Loading availability…</SlotStateNote>;
  if (availabilityStatus === 'error') {
    return (
      <div className="space-y-1">
        <SlotStateNote tone="error">We could not load availability for this date.</SlotStateNote>
        <button
          type="button"
          onClick={reloadAvailability}
          className="text-[11px] font-heading font-bold uppercase tracking-wider text-white underline"
        >
          Try again
        </button>
      </div>
    );
  }
  if (slots.length === 0) {
    return <SlotStateNote>No start times are published for this station on the selected date.</SlotStateNote>;
  }
  return <AvailabilitySlotGrid slots={slots} selectedSlotStart={selectedSlotStart} onSelectSlot={onSelectSlot} />;
};

/**
 * Date, duration and start-time selection driven entirely by the live availability
 * response. Durations come from the station's own min/max window — no hardcoded
 * options — and the platform never inspects a slot's `end` as the booking end.
 */
export const TimeSelector = ({
  date,
  minDate,
  onDateChange,
  durationMinutes,
  durationOptions,
  onDurationChange,
  slots,
  availabilityStatus,
  reloadAvailability,
  selectedSlotStart,
  onSelectSlot,
  isEligible,
}) => (
  <div className="space-y-4">
    <SessionTimingFields
      date={date}
      minDate={minDate}
      onDateChange={onDateChange}
      durationMinutes={durationMinutes}
      durationOptions={durationOptions}
      onDurationChange={onDurationChange}
    />

    <div className="space-y-2">
      <label className="block text-[10px] font-heading font-bold text-gray-400 uppercase tracking-wider">
        START TIME *
      </label>
      {renderStartTimes({
        isEligible,
        availabilityStatus,
        reloadAvailability,
        slots,
        selectedSlotStart,
        onSelectSlot,
      })}
    </div>
  </div>
);
