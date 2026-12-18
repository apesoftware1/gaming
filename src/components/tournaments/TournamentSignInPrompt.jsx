'use client';

import { LogIn } from 'lucide-react';
import { ENTRY_ACTION_BUTTON_CLASSNAME, ENTRY_SECTION_CLASSNAME } from './tournamentEntryStyles';

/**
 * Browsing tournaments is public, but an entry belongs to a customer's account, so an anonymous
 * visitor is asked for a session here instead of being offered a registration the backend would
 * refuse with 401.
 */
export const TournamentSignInPrompt = ({ onRequireAuth, isSessionLoading }) => (
  <div className={ENTRY_SECTION_CLASSNAME}>
    <p className="text-[11px] text-gray-400 leading-relaxed">
      Sign in to enter. Browsing tournaments stays open to everyone, but an entry belongs to your
      account.
    </p>
    <button
      type="button"
      onClick={onRequireAuth}
      disabled={isSessionLoading}
      className={ENTRY_ACTION_BUTTON_CLASSNAME}
    >
      <LogIn className="w-4 h-4" />
      <span>SIGN IN TO REGISTER</span>
    </button>
  </div>
);
