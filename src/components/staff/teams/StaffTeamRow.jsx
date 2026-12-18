import { describeTeamStatus, teamMembers } from '../../../lib/staff/teamPresentation';
import { StatusBadge } from '../StatusBadge';

/**
 * One team in the list. The `reference` is PROVISIONAL and display-only, so it is shown but never
 * used to address the team. The roster size comes from the returned `members` array.
 */
export const StaffTeamRow = ({ team, isSelected, onSelect }) => {
  const count = teamMembers(team).length;

  return (
    <button
      type="button"
      onClick={onSelect}
      className={`w-full rounded-2xl border p-4 text-left transition-colors ${
        isSelected
          ? 'border-[#E10600] bg-[#171717]'
          : 'border-white/10 bg-[#171717] hover:border-white/20'
      }`}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="font-heading text-sm font-black text-white">{team.name}</p>
          <p className="text-[11px] text-gray-400">Reference {team.reference ?? '—'}</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="font-heading text-[11px] uppercase tracking-wider text-gray-400">
            {count} member{count === 1 ? '' : 's'}
          </span>
          <StatusBadge value={team.status} label={describeTeamStatus(team.status)} />
        </div>
      </div>
    </button>
  );
};
