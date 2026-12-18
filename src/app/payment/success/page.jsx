import { PaymentSuccessPoller } from '../../../components/payments/PaymentSuccessPoller';

export const metadata = { title: 'Payment Successful | Game Arena' };

/**
 * The real status is fetched by the client component after the redirect, so this
 * route carries no payment logic and never reads a query string as proof.
 */
export default function PaymentSuccessPage() {
  return <PaymentSuccessPoller />;
}
