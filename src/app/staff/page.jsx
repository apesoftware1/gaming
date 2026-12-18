'use client';

import { LayoutDashboard } from 'lucide-react';
import { useStaffAccess } from '../../lib/staff/useStaffAccess';
import { StaffAreaDenied } from '../../components/staff/StaffAreaDenied';
import { StaffPageHeader } from '../../components/staff/StaffPageHeader';
import { DashboardReport } from '../../components/staff/dashboard/DashboardReport';

export default function StaffDashboardPage() {
  const { access } = useStaffAccess('dashboard');

  return (
    <div className="space-y-8">
      <StaffPageHeader
        icon={LayoutDashboard}
        eyebrow="Operations dashboard"
        title="Venue overview"
        description="Live figures reported by the venue backend for the current reporting period. Money is listed per currency and never combined, and nothing is estimated."
      />
      {access === 'granted' ? <DashboardReport /> : <StaffAreaDenied area="operations dashboard" />}
    </div>
  );
}
