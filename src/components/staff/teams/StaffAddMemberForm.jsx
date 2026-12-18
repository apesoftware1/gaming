'use client';

import { useState } from 'react';
import { addTeamMember } from '../../../lib/api/staffApi';
import { useStaffMutation } from '../../../lib/staff/useStaffMutation';
import { StaffField } from '../StaffField';
import { FIELD_INPUT_CLASSNAME, PRIMARY_BUTTON_CLASSNAME } from '../staffStyles';

/**
 * Adds an existing customer to the roster by account id (`AddTeamMemberDto { userId }`). Staff add
 * a member directly — the verified contract has no consent or invite step — so none is invented.
 */
export const StaffAddMemberForm = ({ teamId, onChanged }) => {
  const [userId, setUserId] = useState('');
  const [fieldError, setFieldError] = useState('');
  const { isPending, error, run, clearError } = useStaffMutation();

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!userId.trim()) {
      setFieldError('An account id is required.');
      return;
    }
    setFieldError('');
    clearError();
    const result = await run(() => addTeamMember(teamId, userId.trim()));
    if (result.ok) {
      setUserId('');
      onChanged?.();
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-3 rounded-xl border border-white/10 bg-black/20 p-3">
      <StaffField label="Add member by account id" error={fieldError}>
        <input
          value={userId}
          onChange={(event) => setUserId(event.target.value)}
          placeholder="Customer account id"
          className={FIELD_INPUT_CLASSNAME}
        />
      </StaffField>

      {error && <p className="text-[11px] text-[#E10600]">{error}</p>}

      <button type="submit" disabled={isPending} className={PRIMARY_BUTTON_CLASSNAME}>
        {isPending ? 'Adding…' : 'Add member'}
      </button>
    </form>
  );
};
