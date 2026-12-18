import { ApiError } from '../api/ApiError';

const MESSAGE_BY_CODE = {
  FOOD_ORDER_EMPTY: 'Add at least one item before placing your order.',
  FOOD_ORDER_DUPLICATE_PRODUCT: 'The same item is in your cart more than once. Please review your order.',
  FOOD_ORDER_INVALID_QUANTITY: 'One of the quantities is not valid. Please review your order.',
  FOOD_ORDER_TOO_MANY_ITEMS: 'Your order has too many different items. Please place a smaller order.',
  FOOD_ORDER_TOTAL_TOO_LARGE: 'This order is larger than we can accept online. Please order at the counter.',
  FOOD_ORDER_CURRENCY_UNSUPPORTED: 'This order uses a currency we cannot process online. Please order at the counter.',
  FOOD_ORDER_BOOKING_REQUIRED: 'Station delivery needs one of your bookings. Choose a booking or collect at the counter.',
  FOOD_ORDER_BOOKING_NOT_DELIVERABLE: 'That booking cannot receive station delivery. Choose another booking or collect at the counter.',
  INSUFFICIENT_STOCK: 'Some items are no longer available in the quantity you asked for. Please review your order.',
  PRODUCT_NOT_FOUND: 'One of the products is no longer on the menu. Please review your order.',
  IDEMPOTENCY_KEY_CONFLICT: 'This order was already submitted. Please review your cart and try again.',
  UNAUTHENTICATED: 'Please sign in to place your order.',
  VALIDATION_FAILED: 'Please review your order and try again.',
};

// A stock problem is about the venue's availability, not the customer's input, so the
// cart is kept intact and the customer is asked to review it before retrying.
const REVIEW_CART_CODES = new Set(['INSUFFICIENT_STOCK', 'PRODUCT_NOT_FOUND', 'FOOD_ORDER_INVALID_QUANTITY']);

/**
 * Turns a failed order creation into one actionable sentence, branching on the backend
 * error code — never the message. `reviewCart` tells the caller to keep the cart and
 * point the customer back at it instead of blaming their input.
 */
export const describeFoodOrderError = (error) => {
  if (!(error instanceof ApiError)) {
    return { message: 'We could not place your order. Please try again.', reviewCart: false };
  }

  if (error.statusCode === 429) {
    return {
      message: `Too many attempts. Please wait ${error.details?.retryAfterSeconds ?? 'a few'} seconds and try again.`,
      reviewCart: false,
    };
  }

  return {
    message:
      MESSAGE_BY_CODE[error.code] ?? error.message ?? 'We could not place your order. Please try again.',
    reviewCart: REVIEW_CART_CODES.has(error.code),
  };
};
