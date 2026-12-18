'use client';

import { useState } from 'react';
import { LogIn, Loader2 } from 'lucide-react';
import { AuthField } from './AuthField';
import { PasswordField } from './PasswordField';
import { useAuth } from '../../lib/auth/useAuth';
import { useAuthSubmission } from '../../lib/auth/useAuthSubmission';

export const LoginForm = ({ onAuthenticated }) => {
  const { login } = useAuth();
  const [credentials, setCredentials] = useState({ email: '', password: '' });
  const { fieldErrors, formError, isSubmitting, submit } = useAuthSubmission({
    submitAction: login,
    fallbackErrorMessage: 'Sign in failed. Please try again.',
  });

  const handleFieldChange = (fieldName) => (event) => {
    setCredentials((previous) => ({ ...previous, [fieldName]: event.target.value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    submit(credentials, onAuthenticated);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <AuthField
        label="Email"
        name="email"
        type="email"
        value={credentials.email}
        onChange={handleFieldChange('email')}
        placeholder="you@example.com"
        autoComplete="email"
        error={fieldErrors.email?.[0]}
      />
      <PasswordField
        label="Password"
        name="password"
        value={credentials.password}
        onChange={handleFieldChange('password')}
        placeholder="••••••••"
        autoComplete="current-password"
        error={fieldErrors.password?.[0]}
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
        {isSubmitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <LogIn className="w-4 h-4" />}
        <span>{isSubmitting ? 'SIGNING IN…' : 'SIGN IN'}</span>
      </button>
    </form>
  );
};
