'use client';

import { isTeamActive, teamMembers } from '../../../lib/staff/teamPresentation';
import { StaffAddMemberForm } from './StaffAddMemberForm';
import { StaffTeamMemberRow } from './StaffTeamMemberRow';

/**
 * The team roster and the writes against it. Members are returned captain-first by the backend and
 * shown in that order. A disbanded team is terminal, so its roster is read-only. No capacity limit
 * is documented, so none is shown.
 */
export const StaffTeamMembers = ({ team, onChanged }) => {
  const members = teamMembers(team);
  const active = isTeamActive(team);

  return (
    <div className="space-y-3 border-t border-white/10 pt-3">
      <h4 className="font-heading text-xs font-black uppercase tracking-wide text-gray-300">Roster</h4>

      {members.length === 0 ? (
        <p className="text-[11px] text-gray-500">No members are recorded on this team.</p>
      ) : (
        <ul className="space-y-2">
          {members.map((member) => (
            <StaffTeamMemberRow
              key={member.userId}
              team={team}
              member={member}
              disabled={!active}
              onChanged={onChanged}
            />
          ))}
        </ul>
      )}

      {active ? (
        <StaffAddMemberForm teamId={team.id} onChanged={onChanged} />
      ) : (
        <p className="text-[10px] text-gray-500">
          A disbanded team is terminal: its roster can no longer be changed.
        </p>
      )}
    </div>
  );
};
