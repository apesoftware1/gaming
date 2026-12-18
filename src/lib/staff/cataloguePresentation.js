/**
 * Presentation helpers for catalogue and inventory administration. Every value is shown exactly
 * as the backend reports it; only the visible label is human-facing and no enum value is rewritten.
 * `lowStock` and `publiclyListed` are the backend's own computed flags and are never recalculated.
 */
export const PUBLICATION_STATUSES = ['UNPUBLISHED', 'PUBLISHED'];
export const AVAILABILITIES = ['AVAILABLE', 'UNAVAILABLE'];
export const PUBLICATION_FILTERS = ['', ...PUBLICATION_STATUSES];
export const AVAILABILITY_FILTERS = ['', ...AVAILABILITIES];
export const CATEGORY_ACTIVE_FILTERS = ['', 'true', 'false'];

/** The documented `AdjustStockDto.reason` values, in contract order. */
export const STOCK_REASON_OPTIONS = [
  'STOCK_RECEIVED',
  'WASTAGE',
  'STOCK_COUNT_CORRECTION',
  'RETURNED_TO_SUPPLIER',
  'ORDER_PREPARATION',
  'OTHER',
];

const REASON_LABELS = {
  STOCK_RECEIVED: 'Stock received',
  WASTAGE: 'Wastage',
  STOCK_COUNT_CORRECTION: 'Stock count correction',
  RETURNED_TO_SUPPLIER: 'Returned to supplier',
  ORDER_PREPARATION: 'Order preparation',
  OTHER: 'Other',
};
const STATUS_LABELS = { UNPUBLISHED: 'Unpublished', PUBLISHED: 'Published' };
const AVAILABILITY_LABELS = { AVAILABLE: 'Available', UNAVAILABLE: 'Unavailable' };

const up = (value) => String(value ?? '').toUpperCase();

export const describeProductStatus = (value) =>
  STATUS_LABELS[up(value)] ?? (value ? up(value) : 'Unknown');

export const describeAvailability = (value) =>
  AVAILABILITY_LABELS[up(value)] ?? (value ? up(value) : 'Unknown');

export const describeStockReason = (value) =>
  REASON_LABELS[up(value)] ?? (value ? up(value) : 'Unknown');

export const isInventoryManaged = (product) => product?.inventoryManaged === true;
export const isLowStock = (product) => product?.lowStock === true;
export const isPubliclyListed = (product) => product?.publiclyListed === true;

export const categoryName = (categoryId, categories) =>
  categories?.find((category) => category.id === categoryId)?.name ?? 'Unknown category';

/** Renders a signed adjustment as reported by the backend, keeping the sign visible. */
export const signedDelta = (delta) => {
  const value = Number(delta);
  if (!Number.isFinite(value)) return String(delta ?? '');
  return value > 0 ? `+${value}` : String(value);
};
