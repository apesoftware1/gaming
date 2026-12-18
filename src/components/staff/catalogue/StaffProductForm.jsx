'use client';

import { useState } from 'react';
import { createProduct, updateProduct } from '../../../lib/api/staffApi';
import { useStaffMutation } from '../../../lib/staff/useStaffMutation';
import {
  productFormFrom,
  buildProductPayload,
  validateProductForm,
  hasFormErrors,
} from '../../../lib/staff/productForm';
import { ACTION_BUTTON_CLASSNAME, PRIMARY_BUTTON_CLASSNAME } from '../staffStyles';
import { StaffProductFields } from './StaffProductFields';

/**
 * Create and edit share this form. Only the documented descriptive fields and price are sent —
 * this form never publishes, changes availability or touches stock, because the contract rejects
 * those on create/update. A new product is created unpublished, unavailable and untracked.
 */
export const StaffProductForm = ({ product, categories, onSaved, onCancel }) => {
  const isEdit = Boolean(product?.id);
  const [form, setForm] = useState(() => productFormFrom(product ?? {}));
  const [errors, setErrors] = useState({});
  const { isPending, error, run, clearError } = useStaffMutation();

  const update = (changes) => setForm((current) => ({ ...current, ...changes }));

  const handleSubmit = async (event) => {
    event.preventDefault();
    const found = validateProductForm(form);
    setErrors(found);
    if (hasFormErrors(found)) return;
    clearError();
    const payload = buildProductPayload(form);
    const result = await run(() =>
      isEdit ? updateProduct(product.id, payload) : createProduct(payload),
    );
    if (result.ok) onSaved?.(result.data?.data ?? result.data ?? true);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 rounded-2xl border border-white/10 bg-[#171717] p-4"
    >
      <h3 className="font-heading text-sm font-black uppercase tracking-wide text-white">
        {isEdit ? `Edit ${product.name}` : 'New product'}
      </h3>

      {!isEdit && (
        <p className="rounded-xl border border-white/10 bg-black/20 p-3 text-[11px] leading-relaxed text-gray-400">
          A new product starts unpublished, unavailable and untracked. Publish it and set its
          availability from its detail panel afterwards.
        </p>
      )}

      <StaffProductFields form={form} errors={errors} update={update} categories={categories} />

      {error && <p className="text-xs text-[#E10600]">{error}</p>}

      <div className="flex items-center gap-3">
        <button type="submit" disabled={isPending} className={PRIMARY_BUTTON_CLASSNAME}>
          {isPending ? 'Saving…' : isEdit ? 'Save changes' : 'Create product'}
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
