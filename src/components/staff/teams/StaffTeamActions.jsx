'use client';

import { disbandTeam } from '../../../lib/api/staffApi';
import { useStaffMutation } from '../../../lib/staff/useStaffMutation';
import { isTeamActive } from '../../../lib/staff/teamPresentation';
import { ConfirmAction } from '../ConfirmAction';
import { ACTION_BUTTON_CLASSNAME } from '../staffStyles';

const DANGER_CLASSNAME =
  'rounded-lg border border-[#E10600]/40 bg-[#E10600]/10 px-3 py-2 font-heading text-[11px] font-extrabold uppercase tracking-wider text-[#E10600] transition-colors hover:bg-[#E10600]/20 disabled:opacity-40';

/**
 * Team-level writes: edit details and disband. Disbanding is terminal and always confirmed.
 * Both are offered only while the team is active, mirroring the backend's `TEAM_NOT_ACTIVE`
 * refusal for an already-disbanded team.
 */
export const StaffTeamActions = ({ team, onEdit, onChanged }) => {
  const { isPending, error, run } = useStaffMutation();
  const active = isTeamActive(team);

  const runWrite = async (operation) => {
    const result = await run(operation);
    if (result.ok) onChanged?.();
    return result.ok;
  };

  if (!active) return null;

  return (
    <div className="flex flex-wrap items-center gap-2 border-t border-white/10 pt-3">
      <button type="button" onClick={() => onEdit(team)} className={ACTION_BUTTON_CLASSNAME}>
        Edit details
      </button>

      <ConfirmAction
        label="Disband"
        description="Disband this team? Disbanding is terminal — a disbanded team cannot be reactivated, edited or have its roster changed."
        confirmLabel="Disband team"
        isBusy={isPending}
        error={error}
        triggerClassName={DANGER_CLASSNAME}
        onConfirm={() => runWrite(() => disbandTeam(team.id))}
      />
    </div>
  );
};
