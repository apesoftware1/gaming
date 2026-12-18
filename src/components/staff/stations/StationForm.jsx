'use client';

import { useState } from 'react';
import { createStation, updateStation } from '../../../lib/api/staffApi';
import { useStaffMutation } from '../../../lib/staff/useStaffMutation';
import {
  STATION_TYPE_OPTIONS,
  STATION_STATUS_OPTIONS,
  stationFormFrom,
  buildStationPayload,
  validateStationForm,
  hasFormErrors,
  describeStationStatus,
} from '../../../lib/staff/stationForm';
import { getStationTypePresentation } from '../../stations/stationPresentation';
import { StaffField } from '../StaffField';
import { checkboxField, selectField, textField } from '../staffFormFields';
import {
  ACTION_BUTTON_CLASSNAME,
  FIELD_INPUT_CLASSNAME,
  PRIMARY_BUTTON_CLASSNAME,
} from '../staffStyles';

const stationTypeLabel = (value) => getStationTypePresentation(value).label;

/**
 * Create and edit share this form. `hourlyRateMinor` is entered and submitted in whole minor
 * units — no major-unit price is computed or sent — and a station cannot be flagged for online
 * booking without a positive rate, matching the backend rule. The write itself is the backend's.
 */
export const StationForm = ({ station, onSaved, onCancel }) => {
  const isEdit = Boolean(station?.id);
  const [form, setForm] = useState(() => stationFormFrom(station ?? {}));
  const [errors, setErrors] = useState({});
  const { isPending, error, run, clearError } = useStaffMutation();

  const update = (changes) => setForm((current) => ({ ...current, ...changes }));
  const ctx = { form, errors, update };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const found = validateStationForm(form);
    setErrors(found);
    if (hasFormErrors(found)) return;
    clearError();
    const payload = buildStationPayload(form);
    const result = await run(() =>
      isEdit ? updateStation(station.id, payload) : createStation(payload),
    );
    if (result.ok) onSaved?.(result.data?.data ?? result.data ?? true);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 rounded-2xl border border-white/10 bg-[#171717] p-4"
    >
      <h3 className="font-heading text-sm font-black uppercase tracking-wide text-white">
        {isEdit ? `Edit ${station.code}` : 'New station'}
      </h3>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {textField(ctx, 'code', 'Code', { placeholder: 'PC-01' })}
        {textField(ctx, 'name', 'Name')}
        {selectField(ctx, 'type', 'Type', STATION_TYPE_OPTIONS, stationTypeLabel)}
        {selectField(ctx, 'status', 'Operational status', STATION_STATUS_OPTIONS, describeStationStatus)}
        {textField(ctx, 'minBookingMinutes', 'Min booking minutes', { type: 'number' })}
        {textField(ctx, 'maxBookingMinutes', 'Max booking minutes', { type: 'number' })}
        {textField(ctx, 'hourlyRateMinor', 'Hourly rate (minor units)', {
          type: 'number',
          hint: 'Whole minor units — 15000 is R150.00.',
        })}
        {checkboxField(ctx, 'onlineBookable', 'Online booking', 'Eligible for online booking')}
      </div>
      <StaffField label="Description" error={errors.description}>
        <textarea
          rows={2}
          value={form.description}
          onChange={(event) => update({ description: event.target.value })}
          className={FIELD_INPUT_CLASSNAME}
        />
      </StaffField>
      {error && <p className="text-xs text-[#E10600]">{error}</p>}
      <div className="flex items-center gap-3">
        <button type="submit" disabled={isPending} className={PRIMARY_BUTTON_CLASSNAME}>
          {isPending ? 'Saving…' : isEdit ? 'Save changes' : 'Create station'}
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
