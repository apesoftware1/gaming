'use client';

import { useState } from 'react';
import { useApiResource } from '../../lib/api/useApiResource';
import { listTournaments } from '../../lib/api/tournamentsApi';
import { SectionStateMessage } from '../ui/SectionStateMessage';
import { TournamentCard } from './TournamentCard';
import { TournamentFilters } from './TournamentFilters';
import { TournamentPagination } from './TournamentPagination';

const PAGE_SIZE = 12;

/**
 * The public tournament listing, driven entirely by the backend. The filters map straight
 * onto the `status` and `type` query parameters the endpoint documents, so an empty result is
 * the backend saying nothing is published rather than a fixture being filtered out.
 */
export const TournamentList = () => {
  const [page, setPage] = useState(1);
  const [status, setStatus] = useState('');
  const [type, setType] = useState('');
  const tournaments = useApiResource(
    () => listTournaments({ page, pageSize: PAGE_SIZE, status, type }),
    [page, status, type],
  );

  const changeStatus = (value) => {
    setStatus(value);
    setPage(1);
  };

  const changeType = (value) => {
    setType(value);
    setPage(1);
  };

  const items = tournaments.data?.data ?? [];
  const meta = tournaments.data?.meta ?? {};

  return (
    <div className="space-y-6">
      <TournamentFilters
        status={status}
        type={type}
        onStatusChange={changeStatus}
        onTypeChange={changeType}
      />

      {tournaments.status === 'loading' && (
        <SectionStateMessage tone="loading" title="Loading tournaments" />
      )}

      {tournaments.status === 'error' && (
        <SectionStateMessage
          tone="error"
          title="Tournaments unavailable"
          message="We could not load the tournament listing right now. Please try again."
          onRetry={tournaments.reload}
        />
      )}

      {tournaments.status === 'success' && items.length === 0 && (
        <SectionStateMessage
          tone="empty"
          title="No tournaments to show"
          message="The venue has not published any tournament matching this filter. Events appear here the moment staff publish them."
        />
      )}

      {tournaments.status === 'success' && items.length > 0 && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {items.map((tournament) => (
              <TournamentCard key={tournament.id} tournament={tournament} />
            ))}
          </div>
          {(meta.totalPages ?? 1) > 1 && (
            <TournamentPagination
              page={meta.page ?? page}
              totalPages={meta.totalPages}
              onPageChange={setPage}
            />
          )}
        </div>
      )}
    </div>
  );
};
