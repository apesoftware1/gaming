'use client';

import { useRef } from 'react';
import { createIdempotencyKey } from '../api/idempotencyKey';

/**
 * Keeps one Idempotency-Key per registration intent. Retrying the same intent reuses the key,
 * so the backend returns the same entry rather than creating a second one, and the key
 * survives re-renders. Changing the intent (a different tournament or team) mints a fresh key,
 * because reusing a key with a different body is refused with IDEMPOTENCY_KEY_CONFLICT.
 */
export const useRegistrationIntent = () => {
  const intent = useRef(null);

  return (signature) => {
    if (intent.current?.signature !== signature) {
      intent.current = { signature, key: createIdempotencyKey() };
    }
    return intent.current.key;
  };
};
