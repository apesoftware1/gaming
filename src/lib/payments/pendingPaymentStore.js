const PENDING_PAYMENT_KEY = 'nexus.pendingPayment';

/**
 * What the browser already knows when it starts a checkout. Persisted because
 * the PayFast redirect is a full-page navigation that destroys in-memory state,
 * and the return URL is not a trustworthy carrier of these identifiers.
 * sessionStorage (not localStorage) so the record dies with the tab.
 */
export const savePendingPayment = (pendingPayment) => {
  try {
    sessionStorage.setItem(PENDING_PAYMENT_KEY, JSON.stringify(pendingPayment));
  } catch {
    // Storage can be unavailable (private mode / quota). The payment still
    // works; only the return page loses its ability to auto-reconcile.
  }
};

export const readPendingPayment = () => {
  try {
    const storedValue = sessionStorage.getItem(PENDING_PAYMENT_KEY);
    return storedValue ? JSON.parse(storedValue) : null;
  } catch {
    return null;
  }
};

export const clearPendingPayment = () => {
  try {
    sessionStorage.removeItem(PENDING_PAYMENT_KEY);
  } catch {
    // Nothing to clean up if storage is unavailable.
  }
};
