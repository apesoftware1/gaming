'use client';

import { useEffect, useState } from 'react';
import { ApiError } from '../api/ApiError';
import { updateMyProfile } from '../api/customersApi';
import { buildProfilePayload, toProfileForm, validateProfileForm } from './profileForm';
import { describeProfileError } from './profileErrors';

/**
 * Owns the profile editor's state and submission. Only changed fields are sent, so an untouched
 * value is preserved and a cleared optional is sent as an explicit null; the form is re-seeded
 * from the profile the backend returns, so the UI never shows an unconfirmed edit.
 */
export const useProfileEdit = ({ profile, onUpdated, onRequireAuth }) => {
  const [form, setForm] = useState(() => toProfileForm(profile));
  const [fieldErrors, setFieldErrors] = useState({});
  const [message, setMessage] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    setForm(toProfileForm(profile));
    setFieldErrors({});
  }, [profile]);

  const setField = (field) => (event) => {
    setForm((previous) => ({ ...previous, [field]: event.target.value }));
  };

  const submit = async (event) => {
    event.preventDefault();
    if (isSubmitting) return;

    const clientErrors = validateProfileForm(form);
    if (Object.keys(clientErrors).length > 0) {
      setFieldErrors(clientErrors);
      setMessage(null);
      return;
    }

    const payload = buildProfilePayload(form, profile);
    if (Object.keys(payload).length === 0) {
      setMessage({ tone: 'info', text: 'No changes to save.' });
      return;
    }

    setIsSubmitting(true);
    setFieldErrors({});
    setMessage(null);

    try {
      const updated = await updateMyProfile(payload);
      onUpdated(updated);
      setForm(toProfileForm(updated));
      setMessage({ tone: 'success', text: 'Your profile has been updated.' });
    } catch (error) {
      if (error instanceof ApiError && error.code === 'UNAUTHENTICATED') {
        onRequireAuth();
        return;
      }
      setFieldErrors(error?.fieldErrors ?? {});
      setMessage({ tone: 'error', text: describeProfileError(error) });
    } finally {
      setIsSubmitting(false);
    }
  };

  return { form, fieldErrors, message, isSubmitting, setField, submit };
};
