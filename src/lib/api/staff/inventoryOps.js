import { apiRequest } from '../client';
import { toQuery, encodeId } from './staffQuery';

/**
 * Inventory. Stock only ever moves through a signed adjustment (`AdjustStockDto { delta, reason,
 * note? }`) — an absolute quantity is never written. The response is `StockAdjustmentResponseDto
 * { product, movement }`, so the resulting balance is taken from the backend rather than computed
 * on the client, and the movement ledger is read-only and append-only.
 */
export const adjustStock = (productId, { delta, reason, note } = {}) => {
  const body = { delta, reason };
  if (note) body.note = note;
  return apiRequest(`/catalogue/products/${encodeId(productId)}/stock-adjustments`, {
    method: 'POST',
    body,
  });
};

export const listStockMovements = (productId, { page, pageSize, reason } = {}) =>
  apiRequest(
    `/catalogue/products/${encodeId(productId)}/stock-movements${toQuery({ page, pageSize, reason })}`,
  );
