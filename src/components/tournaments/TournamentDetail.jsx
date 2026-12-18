'use client';

import { useApiResource } from '../../lib/api/useApiResource';
import { getTournament } from '../../lib/api/tournamentsApi';
import { ApiError } from '../../lib/api/ApiError';
import { SectionStateMessage } from '../ui/SectionStateMessage';
import { TournamentDetailHeader } from './TournamentDetailHeader';
import { TournamentRegistrationPanel } from './TournamentRegistrationPanel';
import { TournamentResults } from './TournamentResults';
import { TournamentRules } from './TournamentRules';

/**
 * One tournament's page, assembled only from the detail endpoint's own response. Standings are
 * requested only for a COMPLETED tournament, because that is where the backend records them; no
 * bracket, match feed or prize breakdown is shown, since none of them exist server-side.
 */
export const TournamentDetail = ({ tournamentId, onRequireAuth }) => {
  const tournament = useApiResource(() => getTournament(tournamentId), [tournamentId]);

  if (tournament.status === 'loading') {
    return <SectionStateMessage tone="loading" title="Loading tournament" />;
  }

  if (tournament.status === 'error') {
    const isMissing = tournament.error instanceof ApiError && tournament.error.statusCode === 404;

    return (
      <SectionStateMessage
        tone={isMissing ? 'empty' : 'error'}
        title={isMissing ? 'Tournament not found' : 'Tournament unavailable'}
        message={
          isMissing
            ? 'This tournament is not published. It may have been removed, or the link may be wrong.'
            : 'We could not load this tournament right now. Please try again.'
        }
        onRetry={isMissing ? undefined : tournament.reload}
      />
    );
  }

  const data = tournament.data;

  return (
    <div className="space-y-8">
      <TournamentDetailHeader tournament={data} />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <TournamentRules rules={data.rules} />
          {String(data.status).toUpperCase() === 'COMPLETED' && (
            <TournamentResults tournamentId={data.id} />
          )}
        </div>

        <TournamentRegistrationPanel tournament={data} onRequireAuth={onRequireAuth} />
      </div>
    </div>
  );
};
