'use client';

import { useApiResource } from '../../../lib/api/useApiResource';
import { getStaffFoodOrder } from '../../../lib/api/staffApi';
import { formatCurrency } from '../../../lib/format/currency';
import { describePaymentStatus } from '../../../lib/booking/bookingStatus';
import { describeFoodOrderStatus } from '../../../lib/order/foodOrderStatus';
import { SectionStateMessage } from '../../ui/SectionStateMessage';

const Row = ({ label, value }) => (
  <div className="flex items-baseline justify-between gap-4">
    <dt className="text-[10px] font-bold uppercase tracking-wider text-gray-400">{label}</dt>
    <dd className="text-right font-heading text-xs font-bold text-white">{value}</dd>
  </div>
);

/**
 * Full detail of one order from `GET /staff/food-orders/{id}`. Item names and line totals are the
 * backend's own snapshots — the client never recomputes a total — and payment status is shown
 * separately from the order status because the two are independent backend states.
 */
export const StaffOrderDetail = ({ orderId }) => {
  const detail = useApiResource(() => getStaffFoodOrder(orderId), [orderId]);

  if (detail.status === 'loading') {
    return <SectionStateMessage tone="loading" title="Loading order details" />;
  }

  if (detail.status === 'error') {
    return (
      <SectionStateMessage
        tone="error"
        title="Details unavailable"
        message="This order's detail could not be loaded. The summary above is unchanged."
        onRetry={detail.reload}
      />
    );
  }

  const order = detail.data ?? {};

  return (
    <div className="space-y-3 rounded-xl border border-white/10 bg-black/40 p-3">
      <div className="space-y-1 border-b border-white/10 pb-2">
        {(order.items ?? []).length === 0 && (
          <p className="text-[11px] text-gray-500">This order reports no line items.</p>
        )}
        {(order.items ?? []).map((item) => (
          <div
            key={item.id ?? item.productId}
            className="flex items-center justify-between gap-4 text-[11px]"
          >
            <span className="text-gray-300">
              {item.quantity}× {item.productName}
            </span>
            <span className="font-heading font-bold text-gray-400">
              {formatCurrency(item.lineTotalMinor, item.currency) ?? '—'}
            </span>
          </div>
        ))}
      </div>

      <dl className="grid grid-cols-1 gap-1.5 sm:grid-cols-2 sm:gap-x-8">
        <Row label="Order status" value={describeFoodOrderStatus(order.status)} />
        <Row label="Payment status" value={describePaymentStatus(order.paymentStatus)} />
        <Row label="Total" value={formatCurrency(order.totalMinor, order.currency) ?? 'Confirmed by venue'} />
        {order.customerId && <Row label="Customer" value={order.customerId} />}
        {order.bookingId && <Row label="Booking" value={order.bookingId} />}
      </dl>
    </div>
  );
};
