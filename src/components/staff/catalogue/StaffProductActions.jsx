'use client';

import {
  changeProductAvailability,
  publishProduct,
  unpublishProduct,
} from '../../../lib/api/staffApi';
import { useStaffMutation } from '../../../lib/staff/useStaffMutation';
import { ACTION_BUTTON_CLASSNAME } from '../staffStyles';

/**
 * Publication and availability for one product, each on its own dedicated endpoint because the
 * product update endpoint does not accept them. Both are reversible, so they are offered directly
 * rather than behind a confirmation; the caller re-reads the product afterwards.
 */
export const StaffProductActions = ({ product, onEdit, onChanged }) => {
  const { isPending, error, run } = useStaffMutation();

  const runWrite = async (operation) => {
    const result = await run(operation);
    if (result.ok) onChanged?.();
    return result.ok;
  };

  const published = product.status === 'PUBLISHED';
  const available = product.availability === 'AVAILABLE';

  return (
    <div className="space-y-2 border-t border-white/10 pt-3">
      <div className="flex flex-wrap items-center gap-2">
        <button type="button" onClick={() => onEdit(product)} className={ACTION_BUTTON_CLASSNAME}>
          Edit details
        </button>

        {published ? (
          <button
            type="button"
            disabled={isPending}
            onClick={() => runWrite(() => unpublishProduct(product.id))}
            className={ACTION_BUTTON_CLASSNAME}
          >
            Unpublish
          </button>
        ) : (
          <button
            type="button"
            disabled={isPending}
            onClick={() => runWrite(() => publishProduct(product.id))}
            className={ACTION_BUTTON_CLASSNAME}
          >
            Publish
          </button>
        )}

        {available ? (
          <button
            type="button"
            disabled={isPending}
            onClick={() => runWrite(() => changeProductAvailability(product.id, 'UNAVAILABLE'))}
            className={ACTION_BUTTON_CLASSNAME}
          >
            Set unavailable
          </button>
        ) : (
          <button
            type="button"
            disabled={isPending}
            onClick={() => runWrite(() => changeProductAvailability(product.id, 'AVAILABLE'))}
            className={ACTION_BUTTON_CLASSNAME}
          >
            Set available
          </button>
        )}
      </div>

      {error && <p className="text-xs text-[#E10600]">{error}</p>}
    </div>
  );
};
