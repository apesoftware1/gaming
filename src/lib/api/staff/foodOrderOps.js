import { apiRequest } from '../client';
import { toQuery, encodeId } from './staffQuery';

/** Food order operations (STAFF) — the venue's order queue, every order in the venue. */
export const listStaffFoodOrders = ({
  page,
  pageSize,
  status,
  fulfilmentMethod,
  customerId,
  bookingId,
} = {}) =>
  apiRequest(
    `/staff/food-orders${toQuery({ page, pageSize, status, fulfilmentMethod, customerId, bookingId })}`,
  );

export const getStaffFoodOrder = (orderId) =>
  apiRequest(`/staff/food-orders/${encodeId(orderId)}`);

/** PATCH — advancing into PREPARING deducts managed stock server-side in the same
    transaction; the frontend never deducts stock and never advances the order on screen
    unless the backend accepted the change. */
export const updateFoodOrderStatus = (orderId, status) =>
  apiRequest(`/staff/food-orders/${encodeId(orderId)}/status`, {
    method: 'PATCH',
    body: { status },
  });
