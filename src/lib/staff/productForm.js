/**
 * Form state for `CreateProductDto` / `UpdateProductDto`. Publication, availability and stock are
 * deliberately absent: the contract rejects them on create/update and each has its own endpoint.
 * `priceMinor` is whole MINOR units and is never derived from a major-unit price.
 */
const nullish = (value) => value === null || value === undefined;

export const productFormFrom = (product = {}) => ({
  categoryId: product.categoryId ?? '',
  name: product.name ?? '',
  description: product.description ?? '',
  imageUrl: product.imageUrl ?? '',
  priceMinor: nullish(product.priceMinor) ? '' : String(product.priceMinor),
  currency: product.currency ?? '',
  inventoryManaged: product.inventoryManaged === true,
  lowStockThreshold: nullish(product.lowStockThreshold) ? '' : String(product.lowStockThreshold),
});

const isHttpUrl = (value) => {
  try {
    const url = new URL(value);
    return url.protocol === 'http:' || url.protocol === 'https:';
  } catch {
    return false;
  }
};

/** Built only from documented fields. `currency` is sent only when typed, so a blank field lets
 * the backend apply the venue currency rather than the frontend guessing one. */
export const buildProductPayload = (form) => {
  const payload = {
    categoryId: form.categoryId,
    name: form.name.trim(),
    description: form.description.trim() ? form.description.trim() : null,
    imageUrl: form.imageUrl.trim() ? form.imageUrl.trim() : null,
    priceMinor: Number(form.priceMinor),
    inventoryManaged: Boolean(form.inventoryManaged),
    lowStockThreshold:
      form.inventoryManaged && form.lowStockThreshold !== ''
        ? Number(form.lowStockThreshold)
        : null,
  };
  if (form.currency.trim()) payload.currency = form.currency.trim().toUpperCase();
  return payload;
};

export const validateProductForm = (form) => {
  const errors = {};
  if (!form.categoryId) errors.categoryId = 'Select a category.';
  if (!form.name.trim()) errors.name = 'A product name is required.';

  const price = Number(form.priceMinor);
  if (form.priceMinor === '' || !Number.isInteger(price) || price < 0) {
    errors.priceMinor = 'Enter whole minor units — 3500 is R35.00.';
  }
  if (form.imageUrl.trim() && !isHttpUrl(form.imageUrl.trim())) {
    errors.imageUrl = 'Enter an absolute http(s) image URL.';
  }
  if (form.inventoryManaged && form.lowStockThreshold !== '') {
    const threshold = Number(form.lowStockThreshold);
    if (!Number.isInteger(threshold) || threshold < 0) {
      errors.lowStockThreshold = 'Enter a whole number, or leave blank for no threshold.';
    }
  }
  return errors;
};

export const hasFormErrors = (errors) => Object.keys(errors).length > 0;
