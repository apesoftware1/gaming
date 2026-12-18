import { SectionStateMessage } from '../ui/SectionStateMessage';
import { getVenueDate } from '../../lib/api/stationsApi';
import { getStationBookingEligibility } from '../../lib/booking/stationEligibility';
import { StationSelector } from './StationSelector';
import { TimeSelector } from './TimeSelector';
import { BookingSummary } from './BookingSummary';
import { BookingSubmitButton } from './BookingSubmitButton';
import { useBookingForm } from './useBookingForm';

export const BookingForm = ({ preferredSelection, onBookingCreated, onRequireAuth, isAuthenticated }) => {
  const form = useBookingForm({ preferredSelection, onBookingCreated });

  if (form.stationsStatus === 'loading') {
    return <SectionStateMessage tone="loading" title="Loading stations" />;
  }
  if (form.stationsStatus === 'error') {
    return (
      <SectionStateMessage
        tone="error"
        title="Stations unavailable"
        message="We could not load the station list right now. Please try again in a moment."
        onRetry={form.reloadStations}
      />
    );
  }
  if (form.stations.length === 0) {
    return (
      <SectionStateMessage
        tone="empty"
        title="No stations published"
        message="No gaming stations are available to book at the moment."
      />
    );
  }

  const hasBookableStation = form.stations.some(
    (station) => getStationBookingEligibility(station).eligible,
  );

  const handleAction = () => {
    if (!isAuthenticated) {
      onRequireAuth?.();
      return;
    }
    form.submit();
  };

  return (
    <div className="space-y-6">
      {!hasBookableStation && (
        <div className="px-4 py-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-[11px] text-amber-300 leading-relaxed">
          Online booking is temporarily unavailable — no station has a bookable hourly rate
          configured yet. You can still browse every station below and book at the desk.
        </div>
      )}

      <StationSelector
        stations={form.stations}
        selectedStationId={form.station?.id ?? null}
        onSelectStation={form.selectStation}
      />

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

      <BookingSummary
        station={form.station}
        eligibility={form.eligibility}
        date={form.date}
        durationMinutes={form.durationMinutes}
        slotStart={form.slotStart}
      />

      {form.submitError && (
        <p className="text-[11px] text-[#E10600] bg-[#E10600]/10 border border-[#E10600]/30 rounded-lg px-3 py-2">
          {form.submitError}
        </p>
      )}

      <BookingSubmitButton
        isSubmitting={form.isSubmitting}
        canSubmit={form.canSubmit}
        isAuthenticated={isAuthenticated}
        onAction={handleAction}
      />
    </div>
  );
};
