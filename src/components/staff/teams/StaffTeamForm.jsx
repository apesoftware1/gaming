'use client';

import { useState } from 'react';
import { createTeam, updateTeam } from '../../../lib/api/staffApi';
import { useStaffMutation } from '../../../lib/staff/useStaffMutation';
import {
  teamFormFrom,
  buildCreateTeamPayload,
  buildUpdateTeamPayload,
  validateTeamForm,
  hasFormErrors,
} from '../../../lib/staff/teamForm';
import { StaffField } from '../StaffField';
import { ACTION_BUTTON_CLASSNAME, FIELD_INPUT_CLASSNAME, PRIMARY_BUTTON_CLASSNAME } from '../staffStyles';

/**
 * Create and edit share this form. Create sends `CreateTeamForCustomerDto`
 * `{ captainUserId, name, description? }`; edit sends only `UpdateTeamDto { name, description }`.
 * Captaincy moves by transfer, and status is not settable here.
 */
export const StaffTeamForm = ({ team, onSaved, onCancel }) => {
  const isEdit = Boolean(team?.id);
  const [form, setForm] = useState(() => teamFormFrom(team ?? {}));
  const [errors, setErrors] = useState({});
  const { isPending, error, run, clearError } = useStaffMutation();

  const update = (changes) => setForm((current) => ({ ...current, ...changes }));

  const handleSubmit = async (event) => {
    event.preventDefault();
    const found = validateTeamForm(form, { requireCaptain: !isEdit });
    setErrors(found);
    if (hasFormErrors(found)) return;
    clearError();
    const result = isEdit
      ? await run(() => updateTeam(team.id, buildUpdateTeamPayload(form)))
      : await run(() => createTeam(buildCreateTeamPayload(form)));
    if (result.ok) onSaved?.(result.data?.data ?? result.data ?? true);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 rounded-2xl border border-white/10 bg-[#171717] p-4">
      <h3 className="font-heading text-sm font-black uppercase tracking-wide text-white">
        {isEdit ? `Edit ${team.name}` : 'New team'}
      </h3>

      {!isEdit && (
        <StaffField label="Captain account id" error={errors.captainUserId} hint="The existing customer who will captain the new team.">
          <input value={form.captainUserId} onChange={(e) => update({ captainUserId: e.target.value })} placeholder="Customer account id" className={FIELD_INPUT_CLASSNAME} />
        </StaffField>
      )}

      <StaffField label="Team name" error={errors.name}>
        <input value={form.name} onChange={(e) => update({ name: e.target.value })} className={FIELD_INPUT_CLASSNAME} />
      </StaffField>

      <StaffField label="Description" error={errors.description}>
        <textarea rows={2} value={form.description} onChange={(e) => update({ description: e.target.value })} className={FIELD_INPUT_CLASSNAME} />
      </StaffField>

      {!isEdit && (
        <p className="text-[10px] text-gray-500">
          The captain becomes the first member. Add further members from the team detail afterwards.
        </p>
      )}

      {error && <p className="text-xs text-[#E10600]">{error}</p>}

      <div className="flex items-center gap-3">
        <button type="submit" disabled={isPending} className={PRIMARY_BUTTON_CLASSNAME}>
          {isPending ? 'Saving…' : isEdit ? 'Save changes' : 'Create team'}
        </button>
        {onCancel && (
          <button type="button" onClick={onCancel} disabled={isPending} className={ACTION_BUTTON_CLASSNAME}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
};
