'use client';

import { useState } from 'react';
import { changeCustomerRole } from '../../../lib/api/staffApi';
import { useStaffMutation } from '../../../lib/staff/useStaffMutation';
import {
  CUSTOMER_ROLE_OPTIONS,
  describeCustomerRole,
} from '../../../lib/staff/customerPresentation';
import { StaffField } from '../StaffField';
import { FIELD_SELECT_CLASSNAME, PRIMARY_BUTTON_CLASSNAME } from '../staffStyles';

/**
 * Administrator-only role change. STAFF never sees this control (`canChangeRole` is false) and a
 * user can never change their own role, matching the backend's `USER_SELF_ROLE_CHANGE` guard.
 * The payload is exactly `{ role }`.
 */
export const CustomerRoleForm = ({ customer, canChangeRole, isSelf, onChanged }) => {
  const current = String(customer?.role ?? 'CUSTOMER').toUpperCase();
  const [role, setRole] = useState(current);
  const { isPending, error, run } = useStaffMutation();

  if (!canChangeRole) return null;

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (isSelf || role === current) return;
    const result = await run(() => changeCustomerRole(customer.id, role));
    if (result.ok) onChanged?.();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-3 rounded-xl border border-white/10 bg-black/20 p-3">
      <StaffField
        label="Role"
        hint={
          isSelf
            ? 'You cannot change your own role.'
            : 'Administrator-only. The change is recorded with the previous and new role.'
        }
      >
        <select
          value={role}
          onChange={(event) => setRole(event.target.value)}
          disabled={isSelf}
          className={FIELD_SELECT_CLASSNAME}
        >
          {CUSTOMER_ROLE_OPTIONS.map((value) => (
            <option key={value} value={value}>
              {describeCustomerRole(value)}
            </option>
          ))}
        </select>
      </StaffField>

      {error && <p className="text-xs text-[#E10600]">{error}</p>}

      <button
        type="submit"
        disabled={isPending || isSelf || role === current}
        className={PRIMARY_BUTTON_CLASSNAME}
      >
        {isPending ? 'Saving…' : 'Change role'}
      </button>
    </form>
  );
};
