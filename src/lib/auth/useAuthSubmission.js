'use client';

import { useState } from 'react';
import { ApiError } from '../api/ApiError';

/**
 * Shared submit lifecycle for the auth forms. Login and register need the same
 * loading flag, the same `code`-driven error branching and the same field-error
 * extraction, so it lives in one place rather than being duplicated.
 */
export const useAuthSubmission = ({ submitAction, fallbackErrorMessage }) => {
  const [fieldErrors, setFieldErrors] = useState({});
  const [formError, setFormError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const submit = async (payload, onSuccess) => {
    setIsSubmitting(true);
    setFormError('');
    setFieldErrors({});

    try {
      await submitAction(payload);
      onSuccess?.();
    } catch (error) {
      const apiError = error instanceof ApiError ? error : null;
      setFieldErrors(apiError?.fieldErrors ?? {});
      setFormError(apiError?.message ?? fallbackErrorMessage);
    } finally {
      setIsSubmitting(false);
    }
  };

  return { fieldErrors, formError, isSubmitting, submit };
};
