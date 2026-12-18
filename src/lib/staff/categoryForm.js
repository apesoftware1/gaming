/**
 * Form state for the documented category DTOs. Only `name` and `description` exist on
 * `CreateProductCategoryDto` / `UpdateProductCategoryDto`; activation is a separate endpoint and
 * is never part of this payload.
 */
export const categoryFormFrom = (category = {}) => ({
  name: category.name ?? '',
  description: category.description ?? '',
});

export const buildCategoryPayload = (form) => ({
  name: form.name.trim(),
  description: form.description.trim() ? form.description.trim() : null,
});

export const validateCategoryForm = (form) => {
  const errors = {};
  if (!form.name.trim()) errors.name = 'A category name is required.';
  return errors;
};

export const hasFormErrors = (errors) => Object.keys(errors).length > 0;
