'use client';

import { useCallback, useRef, useState } from 'react';
import { createFoodOrder } from '../api/foodOrdersApi';
import { createIdempotencyKey } from '../api/idempotencyKey';
import { describeFoodOrderError } from './foodOrderErrors';

/**
 * Owns the create-order call, the in-flight lock and the per-intent Idempotency-Key.
 * The key is regenerated whenever the cart contents or fulfilment details change and is
 * reused for retries of the same intent, so a retry can never create a second order —
 * while a changed intent always gets a new key. An in-flight ref, not state, is the
 * duplicate-submission guard because state does not update synchronously.
 */
export const useFoodOrderSubmission = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const idempotencyRef = useRef({ signature: null, key: null });
  const inFlightRef = useRef(false);

  const submit = useCallback(async ({ items, fulfilmentMethod, bookingId }) => {
    if (inFlightRef.current) return null;
    if (!items.length) {
      setErrorMessage('Add at least one item before placing your order.');
      return null;
    }

    const signature = JSON.stringify({
      items,
      fulfilmentMethod,
      bookingId: bookingId ?? null,
    });
    if (idempotencyRef.current.signature !== signature) {
      idempotencyRef.current = { signature, key: createIdempotencyKey() };
    }

    inFlightRef.current = true;
    setIsSubmitting(true);
    setErrorMessage('');
    try {
      return await createFoodOrder({
        items,
        fulfilmentMethod,
        bookingId,
        idempotencyKey: idempotencyRef.current.key,
      });
    } catch (error) {
      setErrorMessage(describeFoodOrderError(error).message);
      return null;
    } finally {
      inFlightRef.current = false;
      setIsSubmitting(false);
    }
  }, []);

  const clearError = useCallback(() => setErrorMessage(''), []);

  return { submit, isSubmitting, errorMessage, clearError };
};
