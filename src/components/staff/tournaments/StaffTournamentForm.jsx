'use client';

import { useState } from 'react';
import { createTournament, updateTournament } from '../../../lib/api/staffApi';
import { useStaffMutation } from '../../../lib/staff/useStaffMutation';
import {
  TOURNAMENT_TYPE_OPTIONS,
  tournamentFormFrom,
  buildTournamentPayload,
  validateTournamentForm,
} from '../../../lib/staff/tournamentForm';
import { describeTournamentType } from '../../../lib/tournament/tournamentStatus';
import { selectField, textField } from '../staffFormFields';
import { ACTION_BUTTON_CLASSNAME, PRIMARY_BUTTON_CLASSNAME } from '../staffStyles';

/**
 * Create and edit share this form, built only from fields the backend returns on a tournament.
 * `entryFeeMinor` is entered and submitted in whole minor units (0 means free) and is never
 * derived from a major-unit price; capacity is a positive whole number. The write is the backend's.
 */
export const StaffTournamentForm = ({ tournament, onSaved, onCancel }) => {
  const isEdit = Boolean(tournament?.id);
  const [form, setForm] = useState(() => tournamentFormFrom(tournament ?? {}));
  const [errors, setErrors] = useState({});
  const { isPending, error, run, clearError } = useStaffMutation();

  const update = (changes) => setForm((current) => ({ ...current, ...changes }));
  const ctx = { form, errors, update };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const found = validateTournamentForm(form);
    setErrors(found);
    if (Object.keys(found).length > 0) return;
    clearError();
    const payload = buildTournamentPayload(form);
    const result = await run(() =>
      isEdit ? updateTournament(tournament.id, payload) : createTournament(payload),
    );
    if (result.ok) onSaved?.(result.data?.data ?? result.data ?? true);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 rounded-2xl border border-white/10 bg-[#171717] p-4"
    >
      <h3 className="font-heading text-sm font-black uppercase tracking-wide text-white">
        {isEdit ? `Edit ${tournament.name}` : 'New tournament'}
      </h3>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {textField(ctx, 'name', 'Name')}
        {textField(ctx, 'gameTitle', 'Game title')}
        {selectField(ctx, 'type', 'Type', TOURNAMENT_TYPE_OPTIONS, describeTournamentType)}
        {textField(ctx, 'startsAt', 'Starts at', { type: 'datetime-local' })}
        {textField(ctx, 'entryFeeMinor', 'Entry fee (minor units)', {
          type: 'number',
          hint: 'Whole minor units — 5000 is R50.00, and 0 means free entry.',
        })}
        {textField(ctx, 'capacity', 'Capacity', { type: 'number' })}
      </div>

      {error && <p className="text-xs text-[#E10600]">{error}</p>}

      <div className="flex items-center gap-3">
        <button type="submit" disabled={isPending} className={PRIMARY_BUTTON_CLASSNAME}>
          {isPending ? 'Saving…' : isEdit ? 'Save changes' : 'Create tournament'}
        </button>
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            disabled={isPending}
            className={ACTION_BUTTON_CLASSNAME}
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
};
