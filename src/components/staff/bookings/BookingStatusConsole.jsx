'use client';

import { useState } from 'react';
import { changeBookingStatus } from '../../../lib/api/staffApi';
import { useStaffMutation } from '../../../lib/staff/useStaffMutation';
import { isCancellation } from '../../../lib/staff/bookingTransitions';
import { PRIMARY_BUTTON_CLASSNAME } from '../staffStyles';
import { BookingStatusFields } from './BookingStatusFields';
import { UpdatedBooking } from './UpdatedBooking';

/**
 * Applies one documented booking status transition to a booking the operator identifies by id or
 * reference, because the staff API has no booking-list endpoint. Payment status is never touched
 * and no refund is promised. A refusal keeps the form open with the backend's error-code message,
 * so a booking is only ever shown as changed when the backend accepted it.
 */
export const BookingStatusConsole = () => {
  const [values, setValues] = useState({ bookingId: '', nextStatus: 'CONFIRMED', reason: '' });
  const [updated, setUpdated] = useState(null);
  const [succeeded, setSucceeded] = useState(false);
  const { isPending, error, run, clearError } = useStaffMutation();

  const update = (changes) => setValues((current) => ({ ...current, ...changes }));
  const needsReason = isCancellation(values.nextStatus);
  const bookingId = values.bookingId.trim();
  const canSubmit = bookingId.length > 0 && (!needsReason || values.reason.trim().length > 0);

  const handleSubmit = async (event) => {
    event.preventDefault();
    clearError();
    setUpdated(null);
    setSucceeded(false);
    const result = await run(() =>
      changeBookingStatus(bookingId, {
        status: values.nextStatus,
        reason: needsReason ? values.reason.trim() : undefined,
      }),
    );
    if (result.ok) {
      setUpdated(result.data);
      setSucceeded(true);
      update({ reason: '' });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 rounded-2xl border border-white/10 bg-[#171717] p-4">
      <p className="text-[11px] text-gray-400">
        Allowed transfers: PENDING → CONFIRMED or CANCELLED; CONFIRMED → COMPLETED, NO_SHOW or
        CANCELLED. Cancelling requires a reason.
      </p>

      <BookingStatusFields values={values} needsReason={needsReason} onChange={update} />

      {error && <p className="text-xs text-[#E10600]">{error}</p>}

      {succeeded && (
        <div className="rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-3">
          <p className="mb-1 font-heading text-[10px] font-extrabold uppercase tracking-widest text-emerald-400">
            Booking updated
          </p>
          <UpdatedBooking booking={updated} />
        </div>
      )}

      <button type="submit" disabled={!canSubmit || isPending} className={PRIMARY_BUTTON_CLASSNAME}>
        {isPending ? 'Applying…' : 'Apply status change'}
      </button>
    </form>
  );
};
