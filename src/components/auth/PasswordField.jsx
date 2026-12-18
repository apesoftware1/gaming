'use client';

import { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { FIELD_CLASS_NAME } from './AuthField';

/**
 * Same field styling as AuthField, with a show/hide toggle. The revealed state is local UI only —
 * it never changes what is submitted — so the password is still sent exactly as typed.
 */
export const PasswordField = ({
  label,
  name,
  value,
  onChange,
  placeholder,
  autoComplete,
  minLength,
  hint,
  error,
}) => {
  const [revealed, setRevealed] = useState(false);

  return (
    <label className="block space-y-1.5">
      <span className="block text-[10px] font-heading font-bold text-gray-400 uppercase tracking-wider">
        {label}
      </span>
      <div className="relative">
        <input
          name={name}
          type={revealed ? 'text' : 'password'}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          autoComplete={autoComplete}
          minLength={minLength}
          className={`${FIELD_CLASS_NAME} pr-10 ${error ? 'border-[#E10600]' : ''}`}
        />
        <button
          type="button"
          onClick={() => setRevealed((previous) => !previous)}
          aria-label={revealed ? 'Hide password' : 'Show password'}
          aria-pressed={revealed}
          className="absolute inset-y-0 right-2 flex items-center px-1 text-gray-400 hover:text-white transition-colors"
        >
          {revealed ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
        </button>
      </div>
      {hint && !error && <span className="block text-[10px] text-gray-500">{hint}</span>}
      {error && <span className="block text-[10px] text-[#E10600]">{error}</span>}
    </label>
  );
};
