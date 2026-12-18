'use client';

import { Receipt } from 'lucide-react';
import { useStaffAccess } from '../../../lib/staff/useStaffAccess';
import { StaffAreaDenied } from '../../../components/staff/StaffAreaDenied';
import { StaffPageHeader } from '../../../components/staff/StaffPageHeader';
import { StaffOrderQueue } from '../../../components/staff/orders/StaffOrderQueue';

export default function StaffFoodOrdersPage() {
  const { access } = useStaffAccess('foodOrders');

  return (
    <div className="space-y-8">
      <StaffPageHeader
        icon={Receipt}
        eyebrow="Operations"
        title="Food orders"
        description="Every order placed in the venue, newest first. Advancing an order is done by the backend, which also deducts managed stock when preparation begins — nothing is deducted on this screen."
      />
      {access === 'granted' ? <StaffOrderQueue /> : <StaffAreaDenied area="food orders" />}
    </div>
  );
}
