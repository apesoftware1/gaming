'use client';

import { useState } from 'react';
import { adjustStock } from '../../../lib/api/staffApi';
import { useStaffMutation } from '../../../lib/staff/useStaffMutation';
import { STOCK_REASON_OPTIONS, describeStockReason } from '../../../lib/staff/cataloguePresentation';
import { StaffField } from '../StaffField';
import {
  FIELD_INPUT_CLASSNAME,
  FIELD_SELECT_CLASSNAME,
  PRIMARY_BUTTON_CLASSNAME,
} from '../staffStyles';

/**
 * Submits exactly `AdjustStockDto { delta, reason, note? }`. `delta` is a signed whole number and
 * zero is refused locally as well as by the backend, because a zero adjustment would record
 * nothing. A stock quantity is never set directly — this only ever records a change.
 */
export const StockAdjustmentForm = ({ productId, onAdjusted }) => {
  const [delta, setDelta] = useState('');
  const [reason, setReason] = useState(STOCK_REASON_OPTIONS[0]);
  const [note, setNote] = useState('');
  const [fieldError, setFieldError] = useState(null);
  const { isPending, error: mutationError, run, clearError } = useStaffMutation();

  const handleSubmit = async (event) => {
    event.preventDefault();
    const value = Number(delta);
    if (delta === '' || !Number.isInteger(value) || value === 0) {
      setFieldError('Enter a non-zero signed whole number, for example 24 or -3.');
      return;
    }
    setFieldError(null);
    clearError();
    const result = await run(() =>
      adjustStock(productId, { delta: value, reason, note: note.trim() || undefined }),
    );
    if (result.ok) {
      onAdjusted?.(result.data);
      setDelta('');
      setNote('');
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-3 rounded-xl border border-white/10 bg-black/20 p-3"
    >
      <p className="font-heading text-[11px] font-extrabold uppercase tracking-widest text-gray-300">
        Record a stock adjustment
      </p>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <StaffField
          label="Change (delta)"
          error={fieldError}
          hint="Signed units — the change, never an absolute count."
        >
          <input
            type="number"
            value={delta}
            onChange={(event) => setDelta(event.target.value)}
            placeholder="24 or -3"
            className={FIELD_INPUT_CLASSNAME}
          />
        </StaffField>

        <StaffField label="Reason">
          <select
            value={reason}
            onChange={(event) => setReason(event.target.value)}
            className={FIELD_SELECT_CLASSNAME}
          >
            {STOCK_REASON_OPTIONS.map((value) => (
              <option key={value} value={value}>
                {describeStockReason(value)}
              </option>
            ))}
          </select>
        </StaffField>

        <StaffField label="Note" hint="Optional">
          <input
            value={note}
            onChange={(event) => setNote(event.target.value)}
            className={FIELD_INPUT_CLASSNAME}
          />
        </StaffField>
      </div>

      {mutationError && <p className="text-xs text-[#E10600]">{mutationError}</p>}

      <button type="submit" disabled={isPending} className={PRIMARY_BUTTON_CLASSNAME}>
        {isPending ? 'Recording…' : 'Record adjustment'}
      </button>
    </form>
  );
};
