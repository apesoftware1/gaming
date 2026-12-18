import { apiRequest } from '../api/client';
import { resolvePayablePath } from './resolvePayablePath';
import { savePendingPayment } from './pendingPaymentStore';

/**
 * Asks our backend for a hosted-checkout link for an existing payable. Always
 * issues a fresh request — a consumed checkout attempt must never be reused,
 * which is what makes the retry path on the failed page correct.
 */
export const startCheckout = async ({ payableType, payableId }) => {
  const payablePath = resolvePayablePath(payableType, payableId);
  if (!payablePath) throw new Error(`Unknown payable type: ${payableType}`);

  const checkout = await apiRequest(`${payablePath}/checkout`, { method: 'POST' });
  savePendingPayment({
    payableType,
    payableId,
    paymentAttemptId: checkout.paymentAttemptId,
  });

  return checkout;
};
