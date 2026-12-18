'use client';

import { X } from 'lucide-react';
import { useApiResource } from '../../../lib/api/useApiResource';
import { getTeam } from '../../../lib/api/staffApi';
import { describeStaffError, isUnauthenticatedError } from '../../../lib/staff/staffErrors';
import { describeTeamStatus, teamMembers } from '../../../lib/staff/teamPresentation';
import { formatDateTime } from '../../../lib/format/dateTime';
import { SectionStateMessage } from '../../ui/SectionStateMessage';
import { StatusBadge } from '../StatusBadge';
import { StaffTeamActions } from './StaffTeamActions';
import { StaffTeamMembers } from './StaffTeamMembers';

const Row = ({ label, value }) => (
  <div className="flex items-baseline justify-between gap-3">
    <dt className="text-gray-400">{label}</dt>
    <dd className="font-heading font-bold text-white">{value ?? '—'}</dd>
  </div>
);

/**
 * Read-only detail for one team, re-read from the backend, plus its disband/edit actions and its
 * roster. A successful write re-reads both this team and the list behind it.
 */
export const StaffTeamDetail = ({ teamId, onEdit, onChanged, onClose }) => {
  const team = useApiResource(() => getTeam(teamId), [teamId]);
  const record = team.data ?? null;
  const unauthenticated = team.status === 'error' && isUnauthenticatedError(team.error);

  const handleChanged = () => {
    team.reload();
    onChanged?.();
  };

  return (
    <section className="space-y-4 rounded-2xl border border-[#E10600]/40 bg-[#171717] p-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="font-heading text-sm font-black text-white">{record ? record.name : 'Team'}</p>
          <p className="text-[11px] text-gray-400">Reference {record?.reference ?? '—'}</p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close team detail"
          className="rounded-lg border border-white/10 p-2 text-gray-400 transition-colors hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {team.status === 'loading' && <SectionStateMessage tone="loading" title="Loading team" />}

      {team.status === 'error' && (
        <SectionStateMessage
          tone="error"
          title={unauthenticated ? 'Session ended' : 'Team unavailable'}
          message={describeStaffError(team.error, 'This team could not be loaded.')}
          onRetry={unauthenticated ? undefined : team.reload}
        />
      )}

      {team.status === 'success' && record && (
        <>
          <div className="flex flex-wrap items-center gap-2">
            <StatusBadge value={record.status} label={describeTeamStatus(record.status)} />
            <span className="font-heading text-[11px] uppercase tracking-wider text-gray-400">
              {teamMembers(record).length} member(s)
            </span>
          </div>

          <dl className="grid grid-cols-1 gap-x-8 gap-y-1 text-[11px] sm:grid-cols-2">
            <Row label="Description" value={record.description} />
            <Row label="Captain" value={record.captainUserId} />
            <Row label="Created" value={formatDateTime(record.createdAt)} />
            <Row label="Last updated" value={formatDateTime(record.updatedAt)} />
          </dl>

          <StaffTeamActions team={record} onEdit={onEdit} onChanged={handleChanged} />
          <StaffTeamMembers team={record} onChanged={handleChanged} />
        </>
      )}
    </section>
  );
};
