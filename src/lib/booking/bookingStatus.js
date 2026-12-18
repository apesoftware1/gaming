// Booking lifecycle state is set by the venue (staff confirm a PENDING booking),
// while payment settlement is driven by the payment webhook. They are independent,
// so they are always labelled and displayed separately.
const BOOKING_STATUS_LABELS = {
  PENDING: 'Awaiting venue confirmation',
  CONFIRMED: 'Confirmed',
  CANCELLED: 'Cancelled',
  COMPLETED: 'Completed',
  NO_SHOW: 'No-show',
};

const PAYMENT_STATUS_LABELS = {
  UNPAID: 'Not yet paid',
  PAID: 'Paid',
  PARTIALLY_REFUNDED: 'Partially refunded',
  REFUNDED: 'Refunded',
};

const labelFor = (labels, status) => {
  if (!status) return 'Unknown';
  return labels[String(status).toUpperCase()] ?? String(status);
};

export const describeBookingStatus = (status) => labelFor(BOOKING_STATUS_LABELS, status);

export const describePaymentStatus = (status) => labelFor(PAYMENT_STATUS_LABELS, status);
