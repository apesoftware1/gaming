/**
 * Food-order status machine (verified M7 contract): PENDING → CONFIRMED → PREPARING → READY →
 * COMPLETED, with CANCELLED reachable from PENDING or CONFIRMED only (else 409
 * FOOD_ORDER_STATUS_TRANSITION_INVALID). Moving into PREPARING deducts managed stock server-side
 * in the same transaction; the frontend must never deduct stock and must not advance the order
 * on the screen if the backend refused.
 */
const TRANSITIONS = {
  PENDING: ['CONFIRMED', 'CANCELLED'],
  CONFIRMED: ['PREPARING', 'CANCELLED'],
  PREPARING: ['READY'],
  READY: ['COMPLETED'],
  COMPLETED: [],
  CANCELLED: [],
};

export const foodOrderTransitionsFor = (status) =>
  TRANSITIONS[String(status ?? '').toUpperCase()] ?? [];

/** The one transition that deducts managed stock, so the operator is told before it runs. */
export const STOCK_DEDUCTING_ORDER_STATUS = 'PREPARING';

export const FOOD_ORDER_ACTION_LABELS = {
  CONFIRMED: 'Confirm order',
  PREPARING: 'Start preparing',
  READY: 'Mark ready',
  COMPLETED: 'Mark completed',
  CANCELLED: 'Cancel order',
};
