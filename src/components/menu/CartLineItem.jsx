import { Minus, Plus, Trash2 } from 'lucide-react';
import { formatCurrency } from '../../lib/format/currency';

const QUANTITY_BUTTON_CLASSNAME =
  'p-1.5 rounded-lg bg-white/10 text-white hover:bg-white/20 disabled:opacity-40 transition-colors';

/**
 * One cart line. Quantity is changed through the cart's intentions rather than local
 * state, so the estimate and the submitted items always agree, and the line total is
 * derived here for display only.
 */
export const CartLineItem = ({ item, onChangeQuantity, onRemove }) => (
  <div className="flex items-center justify-between gap-3 p-3 rounded-xl bg-black border border-white/10">
    <div className="min-w-0 space-y-0.5">
      <p className="font-heading font-bold text-xs text-white uppercase truncate">{item.name}</p>
      <p className="text-[10px] text-gray-400">
        {formatCurrency(item.priceMinor, item.currency)} each
      </p>
    </div>

    <div className="flex items-center gap-2 shrink-0">
      <button
        type="button"
        aria-label={`Decrease ${item.name}`}
        onClick={() => onChangeQuantity(item.productId, -1)}
        disabled={item.quantity <= 1}
        className={QUANTITY_BUTTON_CLASSNAME}
      >
        <Minus className="w-3.5 h-3.5" />
      </button>
      <span className="w-6 text-center font-heading font-black text-sm text-white">
        {item.quantity}
      </span>
      <button
        type="button"
        aria-label={`Increase ${item.name}`}
        onClick={() => onChangeQuantity(item.productId, 1)}
        className={QUANTITY_BUTTON_CLASSNAME}
      >
        <Plus className="w-3.5 h-3.5" />
      </button>
    </div>

    <div className="flex items-center gap-2 shrink-0">
      <span className="w-16 text-right font-heading font-black text-xs text-[#E10600]">
        {formatCurrency(item.priceMinor * item.quantity, item.currency)}
      </span>
      <button
        type="button"
        aria-label={`Remove ${item.name}`}
        onClick={() => onRemove(item.productId)}
        className="p-1.5 rounded-lg text-gray-400 hover:text-[#E10600] hover:bg-white/5 transition-colors"
      >
        <Trash2 className="w-4 h-4" />
      </button>
    </div>
  </div>
);
