'use client';

import { useState } from 'react';
import { useApiResource } from '../../../lib/api/useApiResource';
import { listTournamentRegistrations, createTournamentResult } from '../../../lib/api/staffApi';
import { useStaffMutation } from '../../../lib/staff/useStaffMutation';
import { PRIMARY_BUTTON_CLASSNAME } from '../staffStyles';
import { StaffResultFields } from './StaffResultFields';

const EMPTY = { registrationId: '', placement: '', score: '', notes: '' };

/**
 * Records one standing against an entry. Placement must be a positive whole number; the write and
 * its validation are the backend's, and the caller re-reads the standings afterwards. When there
 * are no entries yet the form says so instead of offering an empty picker.
 */
export const StaffTournamentResultForm = ({ tournamentId, onRecorded }) => {
  const registrations = useApiResource(
    () => listTournamentRegistrations(tournamentId),
    [tournamentId],
  );
  const rows = Array.isArray(registrations.data?.data) ? registrations.data.data : [];

  const [values, setValues] = useState(EMPTY);
  const { isPending, error, run, clearError } = useStaffMutation();

  const update = (changes) => setValues((current) => ({ ...current, ...changes }));
  const placementNumber = Number(values.placement);
  const canSubmit =
    values.registrationId !== '' && Number.isInteger(placementNumber) && placementNumber > 0;

  const handleSubmit = async (event) => {
    event.preventDefault();
    clearError();
    const body = { registrationId: values.registrationId, placement: placementNumber };
    if (values.score.trim()) body.score = values.score.trim();
    if (values.notes.trim()) body.notes = values.notes.trim();
    const result = await run(() => createTournamentResult(tournamentId, body));
    if (result.ok) {
      setValues(EMPTY);
      onRecorded?.();
    }
  };

  if (registrations.status === 'success' && rows.length === 0) {
    return (
      <p className="text-[11px] text-gray-500">
        There are no entries to place a standing against yet.
      </p>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-3 rounded-xl border border-white/10 bg-black/30 p-3"
    >
      <StaffResultFields entries={rows} values={values} onChange={update} />

      {error && <p className="text-xs text-[#E10600]">{error}</p>}

      <button type="submit" disabled={!canSubmit || isPending} className={PRIMARY_BUTTON_CLASSNAME}>
        {isPending ? 'Recording…' : 'Record result'}
      </button>
    </form>
  );
};
