'use client';

import { useApiResource } from '../../lib/api/useApiResource';
import { getTournamentResults } from '../../lib/api/tournamentsApi';
import { SectionStateMessage } from '../ui/SectionStateMessage';
import { TournamentResultRow } from './TournamentResultRow';

const PAGE_SIZE = 20;

/**
 * Final standings the venue recorded, read from the results endpoint. The endpoint can honestly
 * return nothing (a tournament finished with no standings entered), so an empty list is reported as
 * exactly that rather than being padded with a bracket or a leaderboard the backend never produced.
 */
export const TournamentResults = ({ tournamentId }) => {
  const results = useApiResource(
    () => getTournamentResults(tournamentId, { pageSize: PAGE_SIZE }),
    [tournamentId],
  );

  const items = results.data?.data ?? [];

  return (
    <section className="space-y-4">
      <h2 className="font-heading font-extrabold text-xs text-white uppercase tracking-widest">
        Final standings
      </h2>

      {results.status === 'loading' && (
        <SectionStateMessage tone="loading" title="Loading results" />
      )}

      {results.status === 'error' && (
        <SectionStateMessage
          tone="error"
          title="Results unavailable"
          message="We could not load this tournament's results right now. Please try again."
          onRetry={results.reload}
        />
      )}

      {results.status === 'success' && items.length === 0 && (
        <SectionStateMessage
          tone="empty"
          title="No standings recorded"
          message="The venue has not recorded any final standings for this tournament yet."
        />
      )}

      {results.status === 'success' && items.length > 0 && (
        <div className="space-y-3">
          {items.map((result) => (
            <TournamentResultRow key={result.id} result={result} />
          ))}
        </div>
      )}
    </section>
  );
};
