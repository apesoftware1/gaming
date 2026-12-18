import { describePaymentStatus } from '../../lib/booking/bookingStatus';
import { formatVenueDay } from '../../lib/booking/bookingTime';
import { formatCurrency } from '../../lib/format/currency';
import { describeFoodOrderStatus, describeFulfilmentMethod } from '../../lib/order/foodOrderStatus';

const DetailRow = ({ label, value, valueClassName = 'text-white' }) => (
  <div className="flex items-center justify-between gap-4">
    <span className="text-[10px] uppercase tracking-wider text-gray-400 font-bold">{label}</span>
    <span className={`text-xs font-heading font-bold text-right ${valueClassName}`}>{value}</span>
  </div>
);

/**
 * One row of a customer's café order history. Order lifecycle and payment settlement are
 * independent backend states, so they are always shown as two separate rows and every
 * value comes straight from the API response — the item names, line totals and order
 * total are the backend's snapshots, not anything recalculated here.
 */
export const OrderHistoryCard = ({ order }) => {
  const isPaid = String(order.paymentStatus).toUpperCase() === 'PAID';

  return (
    <article className="p-4 sm:p-5 rounded-2xl bg-[#171717] border border-white/10 space-y-3">
      <header className="flex items-start justify-between gap-4">
        <div className="space-y-0.5">
          <span className="font-heading font-black text-sm text-white tracking-wide">
            {order.reference}
          </span>
          <p className="text-[11px] text-gray-400">{describeFulfilmentMethod(order.fulfilmentMethod)}</p>
        </div>
        <span className="font-heading font-black text-sm text-[#E10600] whitespace-nowrap">
          {formatCurrency(order.totalMinor, order.currency) ?? 'Confirmed at the café'}
        </span>
      </header>

      <div className="space-y-1 border-y border-white/10 py-2">
        {(order.items ?? []).map((item) => (
          <div
            key={item.id ?? item.productId}
            className="flex justify-between items-center gap-4 text-[11px]"
          >
            <span className="text-gray-300">
              {item.quantity}× {item.productName}
            </span>
            <span className="font-heading font-bold text-gray-400">
              {formatCurrency(item.lineTotalMinor, item.currency)}
            </span>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2">
        <DetailRow label="Date" value={formatVenueDay(order.createdAt)} />
        <DetailRow
          label="Payment"
          value={describePaymentStatus(order.paymentStatus)}
          valueClassName={isPaid ? 'text-emerald-400' : 'text-[#E10600]'}
        />
        <DetailRow
          label="Order"
          value={describeFoodOrderStatus(order.status)}
          valueClassName="text-yellow-400"
        />
      </div>
    </article>
  );
};
