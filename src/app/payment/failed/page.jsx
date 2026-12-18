import { PaymentRecovery } from '../../../components/payments/PaymentRecovery';

export const metadata = { title: 'Payment Failed | Game Arena' };

/**
 * Retry lives in the client component because it needs a brand-new checkout
 * attempt from our backend, not a reuse of the cancelled one.
 */
export default function PaymentFailedPage() {
  return <PaymentRecovery />;
}
