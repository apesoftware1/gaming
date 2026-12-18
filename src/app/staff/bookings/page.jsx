'use client';

import { Ticket } from 'lucide-react';
import { useStaffAccess } from '../../../lib/staff/useStaffAccess';
import { StaffAreaDenied } from '../../../components/staff/StaffAreaDenied';
import { StaffPageHeader } from '../../../components/staff/StaffPageHeader';
import { BookingListUnavailableNotice } from '../../../components/staff/bookings/BookingListUnavailableNotice';
import { BookingStatusConsole } from '../../../components/staff/bookings/BookingStatusConsole';

export default function StaffBookingsPage() {
  const { access } = useStaffAccess('bookings');

  return (
    <div className="space-y-8">
      <StaffPageHeader
        icon={Ticket}
        eyebrow="Operations"
        title="Booking operations"
        description="Confirm, complete, mark a no-show or cancel a booking. Booking status and payment settlement are independent — this screen never changes payment status and promises no refund."
      />
      {access === 'granted' ? (
        <div className="space-y-6">
          <BookingListUnavailableNotice />
          <BookingStatusConsole />
        </div>
      ) : (
        <StaffAreaDenied area="booking operations" />
      )}
    </div>
  );
}
