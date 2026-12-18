'use client';

import { Loader2 } from 'lucide-react';
import { useState } from 'react';
import { createTournamentRegistration } from '../../lib/api/tournamentsApi';
import { useAuth } from '../../lib/auth/useAuth';
import { tournamentEntryState } from '../../lib/tournament/tournamentEligibility';
import { useRegistrationIntent } from '../../lib/tournament/useRegistrationIntent';
import {
  describeTournamentError,
  REGISTRATION_ERROR_MESSAGES,
} from '../../lib/tournament/tournamentErrors';
import { TournamentEntryNotice } from './TournamentEntryNotice';
import { TournamentSignInPrompt } from './TournamentSignInPrompt';
import { TournamentTeamSelect } from './TournamentTeamSelect';
import {
  ENTRY_ACTION_BUTTON_CLASSNAME,
  ENTRY_ERROR_CLASSNAME,
  ENTRY_SECTION_CLASSNAME,
} from './tournamentEntryStyles';

/**
 * The one action a customer may take on this tournament right now. The backend accepts an entry
 * only while the tournament is REGISTRATION_OPEN, so any other state is explained rather than
 * offered. Only `tournamentId` (plus a team the caller captains) is submitted — the fee is never
 * sent, because the backend owns it. One Idempotency-Key is kept per intent, so a repeated attempt
 * returns the same entry instead of creating a second one.
 */
export const TournamentEntryActions = ({ tournament, onRequireAuth, onRegistered }) => {
  const { status } = useAuth();
  const nextIdempotencyKey = useRegistrationIntent();
  const [teamId, setTeamId] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const isTeamTournament = String(tournament.type).toUpperCase() === 'TEAM';
  const entryState = tournamentEntryState(tournament);

  const handleRegister = async () => {
    setIsSubmitting(true);
    setErrorMessage('');
    try {
      const created = await createTournamentRegistration({
        tournamentId: tournament.id,
        teamId: isTeamTournament ? teamId : undefined,
        idempotencyKey: nextIdempotencyKey(
          `${tournament.id}:${isTeamTournament ? teamId : 'INDIVIDUAL'}`,
        ),
      });
      onRegistered(created);
    } catch (error) {
      setErrorMessage(
        describeTournamentError(
          error,
          REGISTRATION_ERROR_MESSAGES,
          'We could not submit your entry. Please try again.',
        ),
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  if (entryState !== 'open') {
    return <TournamentEntryNotice entryState={entryState} />;
  }

  if (status !== 'authenticated') {
    return (
      <TournamentSignInPrompt onRequireAuth={onRequireAuth} isSessionLoading={status === 'loading'} />
    );
  }

  return (
    <div className={ENTRY_SECTION_CLASSNAME}>
      {isTeamTournament && <TournamentTeamSelect value={teamId} onChange={setTeamId} />}
      {errorMessage && <p className={ENTRY_ERROR_CLASSNAME}>{errorMessage}</p>}
      <button
        type="button"
        onClick={handleRegister}
        disabled={isSubmitting || (isTeamTournament && !teamId)}
        className={ENTRY_ACTION_BUTTON_CLASSNAME}
      >
        {isSubmitting && <Loader2 className="w-4 h-4 animate-spin" />}
        <span>{isSubmitting ? 'SUBMITTING…' : 'ENTER TOURNAMENT'}</span>
      </button>
      <p className="text-[10px] text-gray-500 leading-relaxed">
        The venue sets the entry fee and our backend snapshots it when you register — nothing is
        chosen here. A free tournament is confirmed straight away; a paid entry holds its place until
        payment is confirmed.
      </p>
    </div>
  );
};
