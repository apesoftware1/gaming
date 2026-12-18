'use client';

import { useAuth } from '../../../lib/auth/useAuth';
import { ACTION_ROLES, hasAllowedRole } from '../../../lib/staff/staffAccess';
import { isCustomerSuspended } from '../../../lib/staff/customerPresentation';
import { reactivateCustomer, suspendCustomer } from '../../../lib/api/staffApi';
import { useStaffMutation } from '../../../lib/staff/useStaffMutation';
import { ConfirmAction } from '../ConfirmAction';
import { CustomerRoleForm } from './CustomerRoleForm';
import { ACTION_BUTTON_CLASSNAME } from '../staffStyles';

const DANGER_CLASSNAME =
  'rounded-lg border border-[#E10600]/40 bg-[#E10600]/10 px-3 py-2 font-heading text-[11px] font-extrabold uppercase tracking-wider text-[#E10600] transition-colors hover:bg-[#E10600]/20 disabled:opacity-40';

/**
 * The administrative writes for one customer: suspend / reactivate (each confirmed first) and the
 * ADMIN-only role change. Self-role-change is blocked in the UI as well as by the backend.
 */
export const StaffCustomerActions = ({ customer, onChanged }) => {
  const { user } = useAuth();
  const canChangeRole = hasAllowedRole(user, ACTION_ROLES.customerRoleChange);
  const isSelf = Boolean(user?.id) && user.id === customer?.id;
  const { isPending, error, run } = useStaffMutation();
  const suspended = isCustomerSuspended(customer);

  const runWrite = async (operation) => {
    const result = await run(operation);
    if (result.ok) onChanged?.();
    return result.ok;
  };

  return (
    <div className="space-y-3 border-t border-white/10 pt-4">
      <div className="flex flex-wrap items-center gap-2">
        {suspended ? (
          <ConfirmAction
            label="Reactivate"
            description="Reactivate this account so it can sign in and transact again."
            confirmLabel="Reactivate account"
            isBusy={isPending}
            error={error}
            triggerClassName={ACTION_BUTTON_CLASSNAME}
            onConfirm={() => runWrite(() => reactivateCustomer(customer.id))}
          />
        ) : (
          <ConfirmAction
            label="Suspend"
            description="Suspend this account? It will immediately lose access until reactivated."
            confirmLabel="Suspend account"
            isBusy={isPending}
            error={error}
            triggerClassName={DANGER_CLASSNAME}
            onConfirm={() => runWrite(() => suspendCustomer(customer.id))}
          />
        )}
      </div>

      <CustomerRoleForm
        customer={customer}
        canChangeRole={canChangeRole}
        isSelf={isSelf}
        onChanged={onChanged}
      />
    </div>
  );
};
