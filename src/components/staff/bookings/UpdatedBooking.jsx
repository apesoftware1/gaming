import { describeBookingStatus, describePaymentStatus } from '../../../lib/booking/bookingStatus';

/**
 * The booking the backend returned after the change, shown verbatim — nothing is inferred. The
 * payment status is always labelled as untouched, because a status operation never changes it.
 */
export const UpdatedBooking = ({ booking }) => {
  const record = booking?.data ?? booking;
  if (!record || typeof record !== 'object') {
    return <p className="text-xs text-emerald-200">The backend accepted the change.</p>;
  }
  return (
    <dl className="space-y-0.5 text-xs text-emerald-200">
      {record.reference && <div>Reference: {record.reference}</div>}
      {record.status && <div>Booking status is now {describeBookingStatus(record.status)}.</div>}
      {record.paymentStatus && (
        <div>
          Payment status is {describePaymentStatus(record.paymentStatus)} — unchanged by this
          operation.
        </div>
      )}
    </dl>
  );
};
