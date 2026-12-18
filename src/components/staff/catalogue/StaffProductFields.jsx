import { StaffField } from '../StaffField';
import { checkboxField, textField } from '../staffFormFields';
import { FIELD_INPUT_CLASSNAME, FIELD_SELECT_CLASSNAME } from '../staffStyles';

/**
 * The documented descriptive fields and price for a product. Publication, availability and stock
 * are not part of the product payload, so they are deliberately absent here — a new product is
 * created unpublished, unavailable and untracked, and those are changed on their own endpoints.
 */
export const StaffProductFields = ({ form, errors, update, categories }) => {
  const ctx = { form, errors, update };

  return (
    <>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <StaffField label="Category" error={errors.categoryId}>
          <select
            value={form.categoryId}
            onChange={(event) => update({ categoryId: event.target.value })}
            className={FIELD_SELECT_CLASSNAME}
          >
            <option value="">Select a category</option>
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>
        </StaffField>

        {textField(ctx, 'name', 'Name')}
        {textField(ctx, 'priceMinor', 'Price (minor units)', {
          type: 'number',
          hint: 'Whole minor units — 3500 is R35.00.',
        })}
        {textField(ctx, 'currency', 'Currency', {
          hint: 'ISO 4217 code. Leave blank to use the venue currency.',
        })}
        {textField(ctx, 'imageUrl', 'Image URL', { placeholder: 'https://…' })}
        {checkboxField(ctx, 'inventoryManaged', 'Inventory', 'Track a physical stock count')}
        {form.inventoryManaged &&
          textField(ctx, 'lowStockThreshold', 'Low-stock threshold', {
            type: 'number',
            hint: 'Reported low at or below this count. Leave blank for none.',
          })}
      </div>

      <StaffField label="Description" error={errors.description}>
        <textarea
          rows={2}
          value={form.description}
          onChange={(event) => update({ description: event.target.value })}
          className={FIELD_INPUT_CLASSNAME}
        />
      </StaffField>
    </>
  );
};
