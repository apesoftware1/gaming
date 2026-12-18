const Hint = ({ children }) => (
  <p className="text-[11px] text-gray-400 leading-relaxed">{children}</p>
);

/**
 * The estimate and guidance block of the order review. The subtotal is the cart's own
 * display estimate built from live product prices — the backend calculates the real
 * total at creation — so it is labelled as an estimate, and the copy makes clear an
 * unpaid order is not a failed order. Kept presentational so the review component stays
 * focused on cart state and submission.
 */
export const FoodOrderReviewNotes = ({
  subtotal,
  isAuthenticated,
  isDelivery,
  deliveryAvailable,
  errorMessage,
}) => (
  <div className="space-y-3">
    <div className="flex items-center justify-between gap-4 p-3 rounded-xl bg-black border border-white/10">
      <span className="text-[10px] uppercase tracking-wider text-gray-400 font-bold">
        Estimated total
      </span>
      <span className="font-heading font-black text-sm text-[#E10600]">{subtotal ?? '—'}</span>
    </div>

    {isAuthenticated && isDelivery && !deliveryAvailable && (
      <Hint>None of your bookings can receive station delivery right now, so collect at the counter.</Hint>
    )}

    {!isAuthenticated && (
      <Hint>Sign in to place your order and to see whether station delivery is available.</Hint>
    )}

    {errorMessage && (
      <p className="text-[11px] text-[#E10600] bg-[#E10600]/10 border border-[#E10600]/30 rounded-lg px-3 py-2">
        {errorMessage}
      </p>
    )}

    <p className="text-[11px] text-gray-500 leading-relaxed">
      The amount shown is an estimate. The café confirms the final total when your order is
      created, and payment is settled separately — an unpaid order is not a failed order.
    </p>
  </div>
);
