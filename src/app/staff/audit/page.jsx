'use client';

import { ScrollText } from 'lucide-react';
import { useStaffAccess } from '../../../lib/staff/useStaffAccess';
import { StaffAreaDenied } from '../../../components/staff/StaffAreaDenied';
import { StaffPageHeader } from '../../../components/staff/StaffPageHeader';
import { StaffAuditManager } from '../../../components/staff/audit/StaffAuditManager';

export default function StaffAuditPage() {
  const { access } = useStaffAccess('audit');

  return (
    <div className="space-y-8">
      <StaffPageHeader
        icon={ScrollText}
        eyebrow="Administration"
        title="Audit log"
        description="The append-only record of audited actions, readable by administrators only. Records are shown exactly as the backend returns them and cannot be created, edited or deleted here."
      />
      {access === 'granted' ? <StaffAuditManager /> : <StaffAreaDenied area="the audit log" />}
    </div>
  );
}
