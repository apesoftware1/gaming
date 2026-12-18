'use client';

import { useState } from 'react';
import { describeEntryFee } from '../../lib/tournament/entryFee';
import { TournamentEntryActions } from './TournamentEntryActions';
import { TournamentRegistrationResult } from './TournamentRegistrationResult';

const PANEL_CLASSNAME =
  'lg:col-span-1 p-5 rounded-2xl bg-[#171717] border border-white/10 space-y-4 h-fit';

/**
 * The registration panel on a tournament page. It shows the fee and remaining capacity exactly
 * as the backend reports them and swaps to the backend's own registration response the moment
 * an entry is created — nothing is shown as confirmed before that response arrives.
 */
export const TournamentRegistrationPanel = ({ tournament, onRequireAuth }) => {
  const [registration, setRegistration] = useState(null);

  if (registration) {
    return <TournamentRegistrationResult registration={registration} />;
  }

  return (
    <aside className={PANEL_CLASSNAME}>
      <div className="space-y-1">
        <span className="text-[10px] uppercase tracking-widest text-gray-400 font-heading font-bold">
          Entry fee
        </span>
        <p className="font-heading font-black text-2xl text-[#E10600]">
          {describeEntryFee(tournament.entryFeeMinor, tournament.currency)}
        </p>
        <p className="text-[11px] text-gray-400">
          {tournament.placesRemaining} of {tournament.capacity} places remaining
        </p>
      </div>

      <TournamentEntryActions
        tournament={tournament}
        onRequireAuth={onRequireAuth}
        onRegistered={setRegistration}
      />
    </aside>
  );
};
