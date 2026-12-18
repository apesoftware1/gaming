'use client';

import { deleteStation, updateStation } from '../../../lib/api/staffApi';
import { useStaffMutation } from '../../../lib/staff/useStaffMutation';
import { ConfirmAction } from '../ConfirmAction';
import { ACTION_BUTTON_CLASSNAME } from '../staffStyles';

const DANGER_CLASSNAME =
  'rounded-lg border border-[#E10600]/40 bg-[#E10600]/10 px-3 py-2 font-heading text-[11px] font-extrabold uppercase tracking-wider text-[#E10600] transition-colors hover:bg-[#E10600]/20 disabled:opacity-40';

/**
 * The write actions for one station: edit, an operational status change, and a destructive
 * delete that is always confirmed first. Every action is a backend write; the caller re-reads the
 * list afterwards, and a refused write leaves the error visible instead of looking successful.
 */
export const StaffStationActions = ({ station, onEdit, onChanged }) => {
  const { isPending, error, run } = useStaffMutation();

  const runStatusChange = async (status) => {
    const result = await run(() => updateStation(station.id, { status }));
    if (result.ok) onChanged?.();
    return result.ok;
  };

  const handleDelete = async () => {
    const result = await run(() => deleteStation(station.id));
    if (result.ok) onChanged?.();
    return result.ok;
  };

  return (
    <div className="flex flex-wrap items-center gap-2 border-t border-white/10 pt-3">
      <button type="button" onClick={() => onEdit(station)} className={ACTION_BUTTON_CLASSNAME}>
        Edit
      </button>

      {station.status !== 'MAINTENANCE' && (
        <button
          type="button"
          onClick={() => runStatusChange('MAINTENANCE')}
          disabled={isPending}
          className={ACTION_BUTTON_CLASSNAME}
        >
          Set maintenance
        </button>
      )}

      {station.status !== 'AVAILABLE' && (
        <button
          type="button"
          onClick={() => runStatusChange('AVAILABLE')}
          disabled={isPending}
          className={ACTION_BUTTON_CLASSNAME}
        >
          Set available
        </button>
      )}

      <ConfirmAction
        label="Delete"
        description={`Delete ${station.code}? This removes the station and cannot be undone.`}
        confirmLabel="Delete station"
        isBusy={isPending}
        error={error}
        triggerClassName={DANGER_CLASSNAME}
        onConfirm={handleDelete}
      />
    </div>
  );
};
