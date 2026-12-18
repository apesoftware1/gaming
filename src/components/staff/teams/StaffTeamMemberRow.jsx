import { isCaptain, memberDisplayName } from '../../../lib/staff/teamPresentation';
import { removeTeamMember, transferCaptaincy } from '../../../lib/api/staffApi';
import { useStaffMutation } from '../../../lib/staff/useStaffMutation';
import { StatusBadge } from '../StatusBadge';
import { ACTION_BUTTON_CLASSNAME } from '../staffStyles';

/**
 * One roster row. A non-captain can be promoted to captain or removed. The captain's own row
 * offers neither: captaincy must be transferred first, matching the backend's
 * `TEAM_CAPTAIN_MUST_TRANSFER` safeguard. `disabled` covers a disbanded (terminal) team.
 */
export const StaffTeamMemberRow = ({ team, member, disabled, onChanged }) => {
  const { isPending, error, run } = useStaffMutation();
  const captain = isCaptain(member);

  const runWrite = async (operation) => {
    const result = await run(operation);
    if (result.ok) onChanged?.();
  };

  return (
    <li className="space-y-2 rounded-xl border border-white/10 bg-black/20 p-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="font-heading text-xs font-bold text-white">{memberDisplayName(member)}</p>
          <p className="text-[10px] text-gray-500">{member.gamingUsername ?? member.userId}</p>
        </div>
        <StatusBadge value={member.role} label={captain ? 'Captain' : 'Member'} />
      </div>

      {captain ? (
        <p className="text-[10px] text-gray-500">
          Transfer captaincy before the captain can be removed.
        </p>
      ) : (
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            disabled={isPending || disabled}
            onClick={() => runWrite(() => transferCaptaincy(team.id, member.userId))}
            className={ACTION_BUTTON_CLASSNAME}
          >
            Make captain
          </button>
          <button
            type="button"
            disabled={isPending || disabled}
            onClick={() => runWrite(() => removeTeamMember(team.id, member.userId))}
            className={ACTION_BUTTON_CLASSNAME}
          >
            Remove
          </button>
        </div>
      )}

      {error && <p className="text-[11px] text-[#E10600]">{error}</p>}
    </li>
  );
};
