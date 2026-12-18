/**
 * Copy and appearance per payable-reconciliation outcome, shared by the success
 * return page and the failed-page recovery view so both describe the same backend
 * state identically. "Confirming" is the honest default: a browser redirect proves
 * nothing, so nothing is claimed as successful until our backend reports settlement.
 *
 * A booking's paymentStatus never reports a hard failure, so recovery uses
 * "unsettled" (amber) rather than "failed" for a payable that is simply not yet
 * confirmed — never asserting that money was not taken.
 */
export const PRESENTATION_BY_OUTCOME = {
  confirming: {
    variant: 'pending',
    statusLabel: 'Confirming Payment',
    heading: 'Almost there…',
    message:
      'The payment provider has returned you to us, but confirmation can take a few seconds to reach our backend. Please keep this page open.',
  },
  paid: {
    variant: 'success',
    statusLabel: 'Payment Confirmed',
    heading: 'You are all set!',
    message:
      'Our backend has confirmed your payment. Keep this reference handy and present it at reception.',
    showTournamentsLink: true,
  },
  unsettled: {
    variant: 'pending',
    statusLabel: 'Payment Not Yet Confirmed',
    heading: 'Payment not yet confirmed',
    message:
      'We could not confirm that this payment settled, so nothing has been marked as paid yet. You can start a fresh checkout, or pay at reception on arrival.',
  },
  failed: {
    variant: 'failed',
    statusLabel: 'Payment Not Completed',
    heading: 'Payment failed',
    message:
      'No payment was taken and nothing is confirmed. You can start a fresh checkout or pay at reception on arrival.',
  },
  'no-pending': {
    variant: 'failed',
    statusLabel: 'Status Unconfirmed',
    heading: 'No pending payment found',
    message:
      'We could not match this page to a payment started in this browser. If money left your account, contact the desk with your bank reference — please do not pay again.',
  },
  unknown: {
    variant: 'failed',
    statusLabel: 'Status Unavailable',
    heading: 'We cannot check this payment',
    message:
      'This browser is holding a payment record we do not recognise, so its status cannot be checked here. If money left your account, contact the desk with your bank reference — please do not pay again.',
  },
  unauthenticated: {
    variant: 'failed',
    statusLabel: 'Status Unconfirmed',
    heading: 'Please sign in again',
    message:
      'Your session ended while you were paying. Sign in to view the confirmed status of your payment.',
  },
  error: {
    variant: 'failed',
    statusLabel: 'Status Unconfirmed',
    heading: 'We could not confirm yet',
    message:
      'Confirmation took longer than expected. Your payment may still be processing — reopen this page in a moment to check again.',
  },
};
