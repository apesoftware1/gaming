'use client';

import { ShoppingBag } from 'lucide-react';
import { formatCurrency } from '../../lib/format/currency';

/**
 * A summary of the live cart. The subtotal is an estimate built from the current
 * product prices for display only; the backend calculates the real total when the order
 * is created, so it is labelled as an estimate and never becomes part of the request.
 */
export const MenuCartBar = ({ cart, onReview }) => {
  if (cart.itemCount === 0) return null;

  const subtotal = formatCurrency(cart.subtotalMinor, cart.currency ?? 'ZAR');

  return (
    <div className="sticky bottom-4 z-30 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex items-center justify-between gap-4 p-3 pl-5 rounded-2xl bg-[#171717] border border-[#E10600]/60 shadow-[0_10px_30px_rgba(0,0,0,0.6)]">
        <div className="flex items-center gap-3">
          <span className="relative flex items-center justify-center w-9 h-9 rounded-xl bg-[#E10600]/15 border border-[#E10600]/40">
            <ShoppingBag className="w-4 h-4 text-[#E10600]" />
            <span className="absolute -top-1.5 -right-1.5 min-w-5 h-5 px-1 rounded-full bg-[#E10600] text-white text-[10px] font-heading font-black flex items-center justify-center">
              {cart.itemCount}
            </span>
          </span>
          <div className="leading-tight">
            <p className="text-[10px] uppercase tracking-wider text-gray-400 font-bold">
              Estimated total
            </p>
            <p className="font-heading font-black text-sm text-white">{subtotal ?? '—'}</p>
          </div>
        </div>

        <button
          type="button"
          onClick={onReview}
          className="px-6 py-2.5 bg-[#E10600] hover:bg-red-700 text-white font-heading font-extrabold text-xs tracking-widest uppercase rounded-xl transition-all"
        >
          Review order
        </button>
      </div>
    </div>
  );
};
