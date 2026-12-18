'use client';

import { CheckCircle2 } from 'lucide-react';
import { describePaymentStatus } from '../../lib/booking/bookingStatus';
import { formatCurrency } from '../../lib/format/currency';
import { describeFoodOrderStatus, describeFulfilmentMethod } from '../../lib/order/foodOrderStatus';
import { FoodOrderPaymentActions } from './FoodOrderPaymentActions';

const ConfirmationRow = ({ label, value, valueClassName = 'text-white', withDivider = true }) => (
  <div
    className={`flex justify-between items-center gap-4 text-xs ${withDivider ? 'border-b border-white/10 pb-2' : ''}`}
  >
    <span className="text-gray-400">{label}</span>
    <span className={`font-heading font-bold text-right ${valueClassName}`}>{value}</span>
  </div>
);

/**
 * Shown only after the backend has created the order. Every value — reference, items,
 * total and statuses — comes from that response; nothing is fabricated, and order status
 * is always shown separately from payment status because they are independent.
 */
export const FoodOrderConfirmation = ({ order, onDone }) => {
  const isPaid = String(order.paymentStatus).toUpperCase() === 'PAID';

  return (
    <div className="text-center py-4 space-y-6">
      <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 mx-auto flex items-center justify-center border border-emerald-500/40">
        <CheckCircle2 className="w-9 h-9" />
      </div>

      <div className="space-y-1">
        <span className="text-xs font-heading font-extrabold text-[#E10600] tracking-widest uppercase">
          ORDER CREATED
        </span>
        <h3 className="font-heading font-black text-2xl sm:text-3xl text-white uppercase">
          REFERENCE {order.reference}
        </h3>
      </div>

      <div className="p-5 rounded-2xl bg-black border border-white/10 max-w-md mx-auto space-y-3 text-left">
        <div className="space-y-1.5 border-b border-white/10 pb-2">
          {(order.items ?? []).map((item) => (
            <div
              key={item.id ?? item.productId}
              className="flex justify-between items-center gap-4 text-xs"
            >
              <span className="text-gray-300">
                {item.quantity}× {item.productName}
              </span>
              <span className="font-heading font-bold text-white">
                {formatCurrency(item.lineTotalMinor, item.currency)}
              </span>
            </div>
          ))}
        </div>

        <ConfirmationRow
          label="TOTAL:"
          value={formatCurrency(order.totalMinor, order.currency) ?? 'Confirmed at the café'}
        />
        <ConfirmationRow
          label="FULFILMENT:"
          value={describeFulfilmentMethod(order.fulfilmentMethod)}
        />
        <ConfirmationRow
          label="ORDER:"
          value={describeFoodOrderStatus(order.status)}
          valueClassName="text-yellow-400"
        />
        <ConfirmationRow
          label="PAYMENT:"
          value={describePaymentStatus(order.paymentStatus)}
          valueClassName={isPaid ? 'text-emerald-400' : 'text-[#E10600]'}
          withDivider={false}
        />
      </div>

      <FoodOrderPaymentActions orderId={order.id} isPaid={isPaid} onDone={onDone} />

      <p className="text-[11px] text-gray-500 max-w-sm mx-auto">
        Your order stays pending until the café confirms it, and payment is only marked paid
        once the backend confirms it.
      </p>
    </div>
  );
};
