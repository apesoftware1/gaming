'use client';

import { useCallback, useState } from 'react';
import { describeStaffError } from './staffErrors';

/**
 * Runs one consequential staff write and reports the outcome explicitly. A failed request never
 * looks successful: the caller receives `{ ok: false }` and the backend's own message, so an
 * order or booking is only shown as advanced when the backend accepted the change.
 */
export const useStaffMutation = () => {
  const [isPending, setIsPending] = useState(false);
  const [error, setError] = useState(null);

  const run = useCallback(async (operation) => {
    setIsPending(true);
    setError(null);
    try {
      const data = await operation();
      return { ok: true, data };
    } catch (caught) {
      const message = describeStaffError(caught);
      setError(message);
      return { ok: false, error: caught, message };
    } finally {
      setIsPending(false);
    }
  }, []);

  const clearError = useCallback(() => setError(null), []);

  return { isPending, error, run, clearError };
};
