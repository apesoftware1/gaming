'use client';

import { useState } from 'react';
import { createCategory, updateCategory } from '../../../lib/api/staffApi';
import { useStaffMutation } from '../../../lib/staff/useStaffMutation';
import {
  categoryFormFrom,
  buildCategoryPayload,
  validateCategoryForm,
  hasFormErrors,
} from '../../../lib/staff/categoryForm';
import { StaffField } from '../StaffField';
import {
  ACTION_BUTTON_CLASSNAME,
  FIELD_INPUT_CLASSNAME,
  PRIMARY_BUTTON_CLASSNAME,
} from '../staffStyles';

/**
 * Create and edit share this form. Only `name` and `description` are sent — activation is a
 * separate documented endpoint and is never part of this payload. Activation state is unchanged
 * by an edit.
 */
export const StaffCategoryForm = ({ category, onSaved, onCancel }) => {
  const isEdit = Boolean(category?.id);
  const [form, setForm] = useState(() => categoryFormFrom(category ?? {}));
  const [errors, setErrors] = useState({});
  const { isPending, error, run, clearError } = useStaffMutation();

  const update = (changes) => setForm((current) => ({ ...current, ...changes }));

  const handleSubmit = async (event) => {
    event.preventDefault();
    const found = validateCategoryForm(form);
    setErrors(found);
    if (hasFormErrors(found)) return;
    clearError();
    const payload = buildCategoryPayload(form);
    const result = await run(() =>
      isEdit ? updateCategory(category.id, payload) : createCategory(payload),
    );
    if (result.ok) onSaved?.(result.data?.data ?? result.data ?? true);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 rounded-2xl border border-white/10 bg-[#171717] p-4"
    >
      <h3 className="font-heading text-sm font-black uppercase tracking-wide text-white">
        {isEdit ? `Edit ${category.name}` : 'New category'}
      </h3>

      <StaffField label="Name" error={errors.name}>
        <input
          value={form.name}
          onChange={(event) => update({ name: event.target.value })}
          placeholder="Snacks"
          className={FIELD_INPUT_CLASSNAME}
        />
      </StaffField>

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
          {isPending ? 'Saving…' : isEdit ? 'Save changes' : 'Create category'}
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
