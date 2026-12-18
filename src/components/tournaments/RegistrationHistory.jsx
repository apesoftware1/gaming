'use client';

import { useState } from 'react';
import { useApiResource } from '../../lib/api/useApiResource';
import { listMyTournamentRegistrations } from '../../lib/api/tournamentsApi';
import { ApiError } from '../../lib/api/ApiError';
import { SectionStateMessage } from '../ui/SectionStateMessage';
import { RegistrationHistoryCard } from './RegistrationHistoryCard';
import { RegistrationHistorySignInPrompt } from './RegistrationHistorySignInPrompt';
import { TournamentPagination } from './TournamentPagination';

const PAGE_SIZE = 10;

/**
 * The customer's own tournament entries, read from the paginated registrations endpoint. Paging
 * issues a fresh request, and after a withdrawal the list is reloaded so the card shows the status
 * the backend actually returned rather than a locally assumed one.
 */
export const RegistrationHistory = ({ onRequireAuth }) => {
  const [page, setPage] = useState(1);
  const registrations = useApiResource(
    () => listMyTournamentRegistrations({ page, pageSize: PAGE_SIZE }),
    [page],
  );

  if (registrations.status === 'loading') {
    return <SectionStateMessage tone="loading" title="Loading your tournament entries" />;
  }

  if (registrations.status === 'error') {
    const isUnauthenticated =
      registrations.error instanceof ApiError &&
      registrations.error.code === 'UNAUTHENTICATED';

    if (isUnauthenticated) {
      return <RegistrationHistorySignInPrompt onRequireAuth={onRequireAuth} />;
    }

    return (
      <SectionStateMessage
        tone="error"
        title="Entries unavailable"
        message="We could not load your tournament entries right now. Please try again."
        onRetry={registrations.reload}
      />
    );
  }

  const items = registrations.data?.data ?? [];
  const meta = registrations.data?.meta ?? {};

  if (items.length === 0) {
    return (
      <SectionStateMessage
        tone="empty"
        title="No tournament entries yet"
        message="Once you register for a tournament your entry will appear here with its entry and payment status."
      />
    );
  }

  return (
    <div className="space-y-4">
      <div className="space-y-3">
        {items.map((registration) => (
          <RegistrationHistoryCard
            key={registration.id}
            registration={registration}
            onWithdrawn={registrations.reload}
          />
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
  );
};
