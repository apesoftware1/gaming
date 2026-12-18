'use client';

import { Trophy } from 'lucide-react';
import { useStaffAccess } from '../../../lib/staff/useStaffAccess';
import { StaffAreaDenied } from '../../../components/staff/StaffAreaDenied';
import { StaffPageHeader } from '../../../components/staff/StaffPageHeader';
import { StaffTournamentManager } from '../../../components/staff/tournaments/StaffTournamentManager';

export default function StaffTournamentsPage() {
  const { access } = useStaffAccess('tournaments');

  return (
    <div className="space-y-8">
      <StaffPageHeader
        icon={Trophy}
        eyebrow="Operations"
        title="Tournament administration"
        description="Create and run tournaments, move them through their lifecycle, manage registrations and record final standings. Only the documented lifecycle transitions are offered, and a tournament with no entries is shown as empty."
      />
      {access === 'granted' ? (
        <StaffTournamentManager />
      ) : (
        <StaffAreaDenied area="tournament administration" />
      )}
    </div>
  );
}
