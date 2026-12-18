import { apiRequest } from './client';
import { startCheckout } from '../payments/startCheckout';

const FOOD_ORDERS_PATH = '/food-orders';
const foodOrderPath = (orderId) => `${FOOD_ORDERS_PATH}/${encodeURIComponent(orderId)}`;

/**
 * Creates a food order. Only product ids and quantities are sent — the backend prices
 * and validates every line, so no price, name or total ever leaves the client. The
 * backend requires an Idempotency-Key so a retry of the same intent cannot create a
 * second order. `bookingId` is only meaningful for STATION_DELIVERY and is omitted
 * for counter collection.
 */
export const createFoodOrder = ({ items, fulfilmentMethod, bookingId, idempotencyKey }) => {
  const body = bookingId ? { items, fulfilmentMethod, bookingId } : { items, fulfilmentMethod };
  return apiRequest(FOOD_ORDERS_PATH, { method: 'POST', idempotencyKey, body });
};

export const getFoodOrder = (orderId) => apiRequest(foodOrderPath(orderId));

export const listMyFoodOrders = ({ page = 1, pageSize = 10, status } = {}) => {
  const params = new URLSearchParams({ page: String(page), pageSize: String(pageSize) });
  if (status) params.set('status', status);
  return apiRequest(`${FOOD_ORDERS_PATH}?${params.toString()}`);
};

/**
 * Delegates to the shared checkout helper so the hosted-checkout call and the stored
 * pending-payment context are identical to every other payable type. Checkout never
 * proves payment — the order must be re-read afterwards.
 */
export const startFoodOrderCheckout = (orderId) =>
  startCheckout({ payableType: 'FOOD_ORDER', payableId: orderId });

/**
 * Service only. Cancellation is not surfaced in the customer UI until the
 * cancellation/refund policy is confirmed, but the endpoint is kept ready.
 */
export const cancelFoodOrder = ({ orderId, reason }) =>
  apiRequest(`${foodOrderPath(orderId)}/cancel`, {
    method: 'POST',
    body: reason ? { reason } : {},
  });
