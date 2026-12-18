'use client';

import { Loader2, Save } from 'lucide-react';
import { useProfileEdit } from '../../lib/account/useProfileEdit';
import { ProfileField } from './ProfileField';
import { DateField } from '../ui/DateField';

const MESSAGE_CLASSNAMES = {
  success: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30',
  error: 'text-[#E10600] bg-[#E10600]/10 border-[#E10600]/30',
  info: 'text-gray-300 bg-white/5 border-white/10',
};

/** Edits exactly the four fields the backend accepts; the submission state lives in useProfileEdit. */
export const ProfileEditForm = ({ profile, onUpdated, onRequireAuth }) => {
  const { form, fieldErrors, message, isSubmitting, setField, submit } = useProfileEdit({ profile, onUpdated, onRequireAuth });

  return (
    <form onSubmit={submit} className="bg-[#171717]/60 rounded-2xl border border-white/10 p-5 sm:p-6 space-y-4">
      <header className="space-y-1">
        <h2 className="font-heading font-extrabold text-sm text-white uppercase tracking-widest">Edit profile</h2>
        <p className="text-xs text-gray-400">Only these details are editable. Email, role and status are read-only.</p>
      </header>

      <ProfileField
        label="Display name"
        name="displayName"
        value={form.displayName}
        onChange={setField('displayName')}
        placeholder="Thandi Mokoena"
        maxLength={120}
        error={fieldErrors.displayName?.[0]}
      />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <ProfileField
          label="Phone"
          name="phone"
          value={form.phone}
          onChange={setField('phone')}
          placeholder="0712345678"
          maxLength={32}
          hint="Leave blank to clear."
          error={fieldErrors.phone?.[0]}
        />
        <DateField
          label="Date of birth"
          name="dateOfBirth"
          value={form.dateOfBirth}
          onChange={setField('dateOfBirth')}
          error={fieldErrors.dateOfBirth?.[0]}
        />
      </div>
      <ProfileField
        label="Gaming username"
        name="gamingUsername"
        value={form.gamingUsername}
        onChange={setField('gamingUsername')}
        placeholder="ShadowStrikeZA"
        maxLength={60}
        hint="3–60 characters. Leave blank to clear."
        error={fieldErrors.gamingUsername?.[0]}
      />

      {message && (
        <p className={`text-[11px] border rounded-lg px-3 py-2 ${MESSAGE_CLASSNAMES[message.tone]}`}>
          {message.text}
        </p>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full py-3 rounded-xl bg-[#E10600] hover:bg-red-700 disabled:opacity-60 text-white font-heading font-extrabold text-xs tracking-widest uppercase transition-all flex items-center justify-center gap-2"
      >
        {isSubmitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
        <span>{isSubmitting ? 'SAVING…' : 'SAVE CHANGES'}</span>
      </button>
    </form>
  );
};
