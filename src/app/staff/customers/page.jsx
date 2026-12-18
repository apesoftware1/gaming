'use client';

import { Users } from 'lucide-react';
import { useStaffAccess } from '../../../lib/staff/useStaffAccess';
import { StaffAreaDenied } from '../../../components/staff/StaffAreaDenied';
import { StaffPageHeader } from '../../../components/staff/StaffPageHeader';
import { StaffCustomerManager } from '../../../components/staff/customers/StaffCustomerManager';

export default function StaffCustomersPage() {
  const { access } = useStaffAccess('customers');

  return (
    <div className="space-y-8">
      <StaffPageHeader
        icon={Users}
        eyebrow="Administration"
        title="Customers"
        description="Search and filter every account, review a customer's profile, suspend or reactivate it, and — for administrators only — change its role. Role changes are recorded against the previous and new role."
      />
      {access === 'granted' ? (
        <StaffCustomerManager />
      ) : (
        <StaffAreaDenied area="customer administration" />
      )}
    </div>
  );
}
