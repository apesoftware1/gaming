'use client';

import { UsersRound } from 'lucide-react';
import { useStaffAccess } from '../../../lib/staff/useStaffAccess';
import { StaffAreaDenied } from '../../../components/staff/StaffAreaDenied';
import { StaffPageHeader } from '../../../components/staff/StaffPageHeader';
import { StaffTeamManager } from '../../../components/staff/teams/StaffTeamManager';

export default function StaffTeamsPage() {
  const { access } = useStaffAccess('teams');

  return (
    <div className="space-y-8">
      <StaffPageHeader
        icon={UsersRound}
        eyebrow="Operations"
        title="Team administration"
        description="Create and manage the customer rosters used across the venue and by tournament registration. A team always has a captain, captaincy must be transferred before the captain can be removed, and disbanding is terminal."
      />
      {access === 'granted' ? <StaffTeamManager /> : <StaffAreaDenied area="team administration" />}
    </div>
  );
}
