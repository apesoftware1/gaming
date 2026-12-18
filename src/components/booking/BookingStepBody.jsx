import { getVenueDate } from '../../lib/api/stationsApi';
import { StationSelector } from './StationSelector';
import { TimeSelector } from './TimeSelector';
import { BookingSummary } from './BookingSummary';

/** Renders the panel for the active booking-wizard step. */
export const BookingStepBody = ({ step, form }) => {
  if (step === 'station') {
    return (
      <StationSelector
        stations={form.stations}
        selectedStationId={form.station?.id ?? null}
        onSelectStation={form.selectStation}
      />
    );
  }

  if (step === 'time') {
    return (
      <TimeSelector
        date={form.date}
        minDate={getVenueDate()}
        onDateChange={form.selectDate}
        durationMinutes={form.durationMinutes}
        durationOptions={form.durationOptions}
        onDurationChange={form.selectDuration}
        slots={form.slots}
        availabilityStatus={form.availabilityStatus}
        reloadAvailability={form.reloadAvailability}
        selectedSlotStart={form.slotStart}
        onSelectSlot={form.selectSlot}
        isEligible={form.eligibility.eligible}
      />
    );
  }

  return (
    <BookingSummary
      station={form.station}
      eligibility={form.eligibility}
      date={form.date}
      durationMinutes={form.durationMinutes}
      slotStart={form.slotStart}
    />
  );
};
