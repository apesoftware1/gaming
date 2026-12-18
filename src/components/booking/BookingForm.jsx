'use client';

import { useState } from 'react';
import { getStationBookingEligibility } from '../../lib/booking/stationEligibility';
import { BookingSubmitButton } from './BookingSubmitButton';
import { BookingSteps } from './BookingSteps';
import { BookingStepBody } from './BookingStepBody';
import { BookingStepNav } from './BookingStepNav';
import { renderStationsState } from './BookingStationsState';
import { useBookingForm } from './useBookingForm';

/**
 * Three-step booking wizard: station first, then date/time, then review. A step only
 * advances once its required selection exists, and only the review step can submit.
 */
export const BookingForm = ({ preferredSelection, onBookingCreated, onRequireAuth, isAuthenticated }) => {
  const form = useBookingForm({ preferredSelection, onBookingCreated });
  const [step, setStep] = useState('station');

  const stationsState = renderStationsState({
    status: form.stationsStatus,
    count: form.stations.length,
    onRetry: form.reloadStations,
  });
  if (stationsState) return stationsState;

  const hasBookableStation = form.stations.some((station) => getStationBookingEligibility(station).eligible);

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

      <BookingSteps current={step} />

      <BookingStepBody step={step} form={form} />

      {step === 'review' && form.submitError && (
        <p className="text-[11px] text-[#E10600] bg-[#E10600]/10 border border-[#E10600]/30 rounded-lg px-3 py-2">
          {form.submitError}
        </p>
      )}

      {step === 'station' && (
        <BookingStepNav onNext={() => setStep('time')} nextDisabled={!form.station} nextLabel="CONTINUE" />
      )}
      {step === 'time' && (
        <BookingStepNav
          onBack={() => setStep('station')}
          onNext={() => setStep('review')}
          nextDisabled={!form.slotStart}
          nextLabel="CONTINUE"
        />
      )}
      {step === 'review' && (
        <div className="space-y-3">
          <BookingSubmitButton
            isSubmitting={form.isSubmitting}
            canSubmit={form.canSubmit}
            isAuthenticated={isAuthenticated}
            onAction={handleAction}
          />
          <BookingStepNav onBack={() => setStep('time')} />
        </div>
      )}
    </div>
  );
};
