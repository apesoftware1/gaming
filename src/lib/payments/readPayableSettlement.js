import { apiRequest } from '../api/client';
import { resolvePayablePath } from './resolvePayablePath';

const PAID_STATUSES = new Set(['PAID', 'SUCCEEDED', 'COMPLETE']);
const FAILED_STATUSES = new Set(['FAILED', 'CANCELLED', 'EXPIRED']);

/**
 * Reads the payable itself (never a payment-attempt lookup) because the payable
 * is the only resource the backend exposes to a customer, and it is the record
 * our webhook actually settles.
 */
export const readPayableSettlement = async (payableType, payableId) => {
  const payablePath = resolvePayablePath(payableType, payableId);
  if (!payablePath) return { state: 'unknown', payable: null };

  const payable = await apiRequest(payablePath);
  const paymentStatus = String(payable?.paymentStatus ?? '').toUpperCase();

  if (PAID_STATUSES.has(paymentStatus)) return { state: 'paid', payable };
  if (FAILED_STATUSES.has(paymentStatus)) return { state: 'failed', payable };
  return { state: 'pending', payable };
};
