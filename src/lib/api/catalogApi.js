import { apiRequest } from './client';

export const listProductCategories = () =>
  apiRequest('/product-categories').then((response) =>
    Array.isArray(response?.data) ? response.data : [],
  );

/**
 * Public product menu. The backend only ever returns published, available, in-stock
 * products, so the response is a safe list to display and never carries stock counts
 * or a publish flag. Filters and paging are applied server-side.
 */
export const listProducts = ({ categoryId, page, pageSize, search } = {}) => {
  const params = new URLSearchParams();
  if (categoryId) params.set('categoryId', categoryId);
  if (page) params.set('page', String(page));
  if (pageSize) params.set('pageSize', String(pageSize));
  if (search) params.set('search', search);

  const query = params.toString();
  return apiRequest(`/products${query ? `?${query}` : ''}`);
};

export const getProduct = (productId) =>
  apiRequest(`/products/${encodeURIComponent(productId)}`);
