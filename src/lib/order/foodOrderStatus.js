// Food-order lifecycle state is set by venue staff, while payment settlement is driven
// by the payment webhook. They are independent, so they are always labelled separately.
// PaymentStatus is shared with bookings, so its labels live in the booking module.
const ORDER_STATUS_LABELS = {
  PENDING: 'Awaiting confirmation',
  CONFIRMED: 'Confirmed',
  PREPARING: 'Preparing',
  READY: 'Ready',
  COMPLETED: 'Completed',
  CANCELLED: 'Cancelled',
};

const FULFILMENT_METHOD_LABELS = {
  COUNTER_COLLECTION: 'Counter collection',
  STATION_DELIVERY: 'Station delivery',
};

const labelFor = (labels, value) => {
  if (!value) return 'Unknown';
  return labels[String(value).toUpperCase()] ?? String(value);
};

export const describeFoodOrderStatus = (status) => labelFor(ORDER_STATUS_LABELS, status);

export const describeFulfilmentMethod = (method) => labelFor(FULFILMENT_METHOD_LABELS, method);
