'use client';

import { useCallback, useRef, useState } from 'react';
import { createBooking } from '../../lib/api/bookingsApi';
import { createIdempotencyKey } from '../../lib/api/idempotencyKey';
import { useAuth } from '../../lib/auth/useAuth';
import { addMinutesToVenueIso } from '../../lib/booking/bookingTime';
import { describeBookingError } from '../../lib/booking/bookingErrors';
import { useBookingSelection } from './useBookingSelection';

/**
 * Composes the selection state (station/date/duration/slot plus live availability) with
 * the create-booking call. One Idempotency-Key is held per logical booking intent and is
 * only regenerated when the station, date, time or duration changes, so retrying the same
 * intent reuses the key while changing the selection issues a new one.
 */
export const useBookingForm = ({ preferredSelection, onBookingCreated }) => {
  const { ensureSession } = useAuth();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState(null);
  const idempotencyRef = useRef({ signature: null, key: null });

  const selection = useBookingSelection({
    preferredSelection,
    onSelectionChanged: useCallback(() => setSubmitError(null), []),
  });
  const { station, eligibility, durationMinutes, slotStart, clearSlot, reloadAvailability } = selection;

  const canSubmit = eligibility.eligible && Boolean(slotStart) && !isSubmitting;

  const submit = useCallback(async () => {
    if (!station || !durationMinutes || !slotStart) return;
    const startAt = slotStart;
    const endAt = addMinutesToVenueIso(startAt, durationMinutes);

    const signature = `${station.id}|${startAt}|${endAt}`;
    if (idempotencyRef.current.signature !== signature) {
      idempotencyRef.current = { signature, key: createIdempotencyKey() };
    }

    setIsSubmitting(true);
    setSubmitError(null);
    try {
      await ensureSession();
      const booking = await createBooking({
        stationId: station.id,
        startAt,
        endAt,
        idempotencyKey: idempotencyRef.current.key,
      });
      onBookingCreated({ booking, station });
    } catch (error) {
      const { message, needsAnotherSlot } = describeBookingError(error);
      setSubmitError(message);
      if (needsAnotherSlot) {
        clearSlot();
        reloadAvailability();
      }
    } finally {
      setIsSubmitting(false);
    }
  }, [station, durationMinutes, slotStart, ensureSession, onBookingCreated, clearSlot, reloadAvailability]);

  return { ...selection, canSubmit, submit, isSubmitting, submitError };
};
