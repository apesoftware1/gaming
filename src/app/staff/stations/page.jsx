'use client';

import { Monitor } from 'lucide-react';
import { useStaffAccess } from '../../../lib/staff/useStaffAccess';
import { StaffAreaDenied } from '../../../components/staff/StaffAreaDenied';
import { StaffPageHeader } from '../../../components/staff/StaffPageHeader';
import { StaffStationManager } from '../../../components/staff/stations/StaffStationManager';

export default function StaffStationsPage() {
  const { access } = useStaffAccess('stations');

  return (
    <div className="space-y-8">
      <StaffPageHeader
        icon={Monitor}
        eyebrow="Operations"
        title="Station management"
        description="Create, edit and retire gaming stations. Rates are configured and submitted in minor units, and a station needs a positive rate before it can be offered for online booking."
      />
      {access === 'granted' ? <StaffStationManager /> : <StaffAreaDenied area="station management" />}
    </div>
  );
}
