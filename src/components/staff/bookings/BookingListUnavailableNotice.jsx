import { Info } from 'lucide-react';

/**
 * Documents the verified contract limitation in the interface itself: the staff API exposes a
 * booking status operation but no booking-list endpoint. No list is rendered, and the customer's
 * own booking-history endpoint is deliberately not reused, because it returns only the signed-in
 * customer's bookings rather than the venue's.
 */
export const BookingListUnavailableNotice = () => (
  <div className="flex items-start gap-3 rounded-2xl border border-yellow-500/40 bg-yellow-500/10 p-4">
    <Info className="mt-0.5 h-4 w-4 shrink-0 text-yellow-400" />
    <div className="space-y-1 text-xs leading-relaxed text-yellow-100/90">
      <p className="font-heading font-extrabold uppercase tracking-widest text-yellow-400">
        No staff booking list endpoint
      </p>
      <p>
        The verified backend contract documents a staff booking status operation
        (POST /staff/bookings/&#123;id&#125;/status) but no endpoint that lists bookings for staff.
        No list is shown here, and the customer&apos;s own booking history endpoint is not reused
        for staff. Status changes therefore take the booking id or reference supplied by the
        operator.
      </p>
    </div>
  </div>
);
