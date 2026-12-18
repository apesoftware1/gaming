'use client';

import { activateCategory, deactivateCategory, deleteCategory } from '../../../lib/api/staffApi';
import { useStaffMutation } from '../../../lib/staff/useStaffMutation';
import { ConfirmAction } from '../ConfirmAction';
import { ACTION_BUTTON_CLASSNAME } from '../staffStyles';

const DANGER_CLASSNAME =
  'rounded-lg border border-[#E10600]/40 bg-[#E10600]/10 px-3 py-2 font-heading text-[11px] font-extrabold uppercase tracking-wider text-[#E10600] transition-colors hover:bg-[#E10600]/20 disabled:opacity-40';

/**
 * The writes for one category: edit, activate/deactivate, and a destructive delete that is always
 * confirmed. The backend refuses a delete while products still reference the category, and that
 * refusal is surfaced rather than hidden.
 */
export const StaffCategoryActions = ({ category, onEdit, onChanged }) => {
  const { isPending, error, run } = useStaffMutation();

  const runWrite = async (operation) => {
    const result = await run(operation);
    if (result.ok) onChanged?.();
    return result.ok;
  };

  return (
    <div className="flex flex-wrap items-center gap-2 border-t border-white/10 pt-3">
      <button type="button" onClick={() => onEdit(category)} className={ACTION_BUTTON_CLASSNAME}>
        Edit
      </button>

      {category.isActive ? (
        <button
          type="button"
          disabled={isPending}
          onClick={() => runWrite(() => deactivateCategory(category.id))}
          className={ACTION_BUTTON_CLASSNAME}
        >
          Deactivate
        </button>
      ) : (
        <button
          type="button"
          disabled={isPending}
          onClick={() => runWrite(() => activateCategory(category.id))}
          className={ACTION_BUTTON_CLASSNAME}
        >
          Activate
        </button>
      )}

      <ConfirmAction
        label="Delete"
        description={`Delete ${category.name}? A category that still contains products is refused by the backend.`}
        confirmLabel="Delete category"
        isBusy={isPending}
        error={error}
        triggerClassName={DANGER_CLASSNAME}
        onConfirm={() => runWrite(() => deleteCategory(category.id))}
      />
    </div>
  );
};
