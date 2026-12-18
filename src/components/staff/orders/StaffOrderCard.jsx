'use client';

import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { formatCurrency } from '../../../lib/format/currency';
import { formatVenueDay } from '../../../lib/booking/bookingTime';
import { describePaymentStatus } from '../../../lib/booking/bookingStatus';
import { describeFoodOrderStatus, describeFulfilmentMethod } from '../../../lib/order/foodOrderStatus';
import { updateFoodOrderStatus } from '../../../lib/api/staffApi';
import {
  foodOrderTransitionsFor,
  FOOD_ORDER_ACTION_LABELS,
  STOCK_DEDUCTING_ORDER_STATUS,
} from '../../../lib/staff/foodOrderTransitions';
import { StatusBadge } from '../StatusBadge';
import { StatusAction } from '../StatusAction';
import { StaffOrderDetail } from './StaffOrderDetail';

const describeTransition = (next) => {
  if (next === STOCK_DEDUCTING_ORDER_STATUS) {
    return 'Starting preparation deducts managed stock for every line on this order. The deduction is done by the backend and cannot be reversed here.';
  }
  if (next === 'CANCELLED') {
    return 'Cancelling this order is final. Any amount already paid is not refunded by this action.';
  }
  return `Move this order to ${describeFoodOrderStatus(next)}?`;
};

/**
 * One order in the operational queue. Order lifecycle and payment settlement are shown as two
 * separate badges, the total is the backend's own figure, and only the transitions the backend
 * documents for the current status are offered. After a successful change the list is re-read
 * from the backend rather than being edited locally.
 */
export const StaffOrderCard = ({ order, onChanged }) => {
  const [isOpen, setIsOpen] = useState(false);
  const transitions = foodOrderTransitionsFor(order.status);

  return (
    <article className="space-y-3 rounded-2xl border border-white/10 bg-[#171717] p-4">
      <header className="flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-0.5">
          <span className="font-heading text-sm font-black tracking-wide text-white">
            {order.reference}
          </span>
          <p className="text-[11px] text-gray-400">
            {describeFulfilmentMethod(order.fulfilmentMethod)} · {formatVenueDay(order.createdAt)}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <StatusBadge value={order.status} label={describeFoodOrderStatus(order.status)} />
          <StatusBadge
            value={order.paymentStatus}
            label={describePaymentStatus(order.paymentStatus)}
          />
        </div>
      </header>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="font-heading text-sm font-bold text-[#E10600]">
          {formatCurrency(order.totalMinor, order.currency) ?? 'Total set by the venue'}
        </span>
        <button
          type="button"
          onClick={() => setIsOpen((value) => !value)}
          className="flex items-center gap-1.5 font-heading text-[11px] font-bold uppercase tracking-wider text-gray-300 hover:text-white"
        >
          {isOpen ? 'Hide details' : 'View details'}
          {isOpen ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
        </button>
      </div>

      {isOpen && <StaffOrderDetail orderId={order.id} />}

      {transitions.length > 0 ? (
        <div className="flex flex-wrap gap-2 border-t border-white/10 pt-3">
          {transitions.map((next) => (
            <StatusAction
              key={next}
              label={FOOD_ORDER_ACTION_LABELS[next] ?? next}
              confirmLabel={FOOD_ORDER_ACTION_LABELS[next] ?? next}
              description={describeTransition(next)}
              requireReason={next === 'CANCELLED'}
              onRun={() => updateFoodOrderStatus(order.id, next)}
              onDone={onChanged}
            />
          ))}
        </div>
      ) : (
        <p className="border-t border-white/10 pt-3 text-[11px] text-gray-500">
          This order is {describeFoodOrderStatus(order.status).toLowerCase()} — no further change
          is possible.
        </p>
      )}
    </article>
  );
};
