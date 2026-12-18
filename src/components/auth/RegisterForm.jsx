'use client';

import { useState } from 'react';
import { UserPlus, Loader2 } from 'lucide-react';
import { AuthField } from './AuthField';
import { PasswordField } from './PasswordField';
import { RegisterOptionalFields } from './RegisterOptionalFields';
import { useAuth } from '../../lib/auth/useAuth';
import { useAuthSubmission } from '../../lib/auth/useAuthSubmission';

const MINIMUM_PASSWORD_LENGTH = 12;

export const RegisterForm = ({ onAuthenticated }) => {
  const { register } = useAuth();
  const [registrationDetails, setRegistrationDetails] = useState({
    displayName: '',
    email: '',
    password: '',
    phone: '',
    dateOfBirth: '',
    gamingUsername: '',
  });
  const { fieldErrors, formError, isSubmitting, submit } = useAuthSubmission({
    submitAction: register,
    fallbackErrorMessage: 'Could not create your account. Try again.',
  });

  const handleFieldChange = (fieldName) => (event) => {
    setRegistrationDetails((previous) => ({ ...previous, [fieldName]: event.target.value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    // Only the core credentials plus whatever optional details were actually filled in are
    // sent, so a blank optional never becomes an invalid empty value on the request.
    const { displayName, email, password, phone, dateOfBirth, gamingUsername } = registrationDetails;
    const payload = { displayName, email, password };
    if (phone.trim()) payload.phone = phone.trim();
    if (dateOfBirth) payload.dateOfBirth = dateOfBirth;
    if (gamingUsername.trim()) payload.gamingUsername = gamingUsername.trim();
    submit(payload, onAuthenticated);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <AuthField
        label="Gamer Tag / Display Name"
        name="displayName"
        value={registrationDetails.displayName}
        onChange={handleFieldChange('displayName')}
        placeholder="NightRaid"
        autoComplete="nickname"
        error={fieldErrors.displayName?.[0]}
      />
      <AuthField
        label="Email"
        name="email"
        type="email"
        value={registrationDetails.email}
        onChange={handleFieldChange('email')}
        placeholder="you@example.com"
        autoComplete="email"
        error={fieldErrors.email?.[0]}
      />
      <PasswordField
        label="Password"
        name="password"
        value={registrationDetails.password}
        onChange={handleFieldChange('password')}
        placeholder="••••••••"
        autoComplete="new-password"
        minLength={MINIMUM_PASSWORD_LENGTH}
        hint={`At least ${MINIMUM_PASSWORD_LENGTH} characters`}
        error={fieldErrors.password?.[0]}
      />

      <RegisterOptionalFields
        values={registrationDetails}
        onChange={handleFieldChange}
        errors={fieldErrors}
      />

      {formError && (
        <p className="text-[11px] text-[#E10600] bg-[#E10600]/10 border border-[#E10600]/30 rounded-lg px-3 py-2">
          {formError}
        </p>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full py-3.5 bg-[#E10600] hover:bg-red-700 disabled:opacity-60 text-white font-heading font-black text-xs tracking-widest uppercase rounded-xl transition-all flex items-center justify-center gap-2"
      >
        {isSubmitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <UserPlus className="w-4 h-4" />}
        <span>{isSubmitting ? 'CREATING ACCOUNT…' : 'CREATE ACCOUNT'}</span>
      </button>
    </form>
  );
};
