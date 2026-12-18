import { apiRequest } from '../client';
import { toQuery, encodeId } from './staffQuery';

/**
 * Catalogue management. The contract documents `/catalogue/...` as "require STAFF or ADMIN".
 * Products are created unpublished, unavailable and untracked, and a product's `PATCH` accepts
 * no publication, availability or stock change — those each have their own endpoint below.
 */
const categoryPath = (categoryId) => `/catalogue/categories/${encodeId(categoryId)}`;
const productPath = (productId) => `/catalogue/products/${encodeId(productId)}`;

export const listCategories = ({ page, pageSize, search, isActive } = {}) =>
  apiRequest(`/catalogue/categories${toQuery({ page, pageSize, search, isActive })}`);

export const createCategory = (category) =>
  apiRequest('/catalogue/categories', { method: 'POST', body: category });

export const updateCategory = (categoryId, changes) =>
  apiRequest(categoryPath(categoryId), { method: 'PATCH', body: changes });

export const deleteCategory = (categoryId) =>
  apiRequest(categoryPath(categoryId), { method: 'DELETE' });

export const activateCategory = (categoryId) =>
  apiRequest(`${categoryPath(categoryId)}/activate`, { method: 'POST' });

export const deactivateCategory = (categoryId) =>
  apiRequest(`${categoryPath(categoryId)}/deactivate`, { method: 'POST' });

export const listProducts = ({ page, pageSize, categoryId, search, status, availability } = {}) =>
  apiRequest(
    `/catalogue/products${toQuery({ page, pageSize, categoryId, search, status, availability })}`,
  );

export const getProduct = (productId) => apiRequest(productPath(productId));

export const createProduct = (product) =>
  apiRequest('/catalogue/products', { method: 'POST', body: product });

export const updateProduct = (productId, changes) =>
  apiRequest(productPath(productId), { method: 'PATCH', body: changes });

export const publishProduct = (productId) =>
  apiRequest(`${productPath(productId)}/publish`, { method: 'POST' });

export const unpublishProduct = (productId) =>
  apiRequest(`${productPath(productId)}/unpublish`, { method: 'POST' });

export const changeProductAvailability = (productId, availability) =>
  apiRequest(`${productPath(productId)}/availability`, { method: 'PATCH', body: { availability } });
