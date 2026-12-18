'use client';

import { useApiResource } from '../../../lib/api/useApiResource';
import { listTournamentRegistrations } from '../../../lib/api/staffApi';
import { describeStaffError, isUnauthenticatedError } from '../../../lib/staff/staffErrors';
import { SectionStateMessage } from '../../ui/SectionStateMessage';
import { StaffRegistrationRow } from './StaffRegistrationRow';

/**
 * Registrations for one tournament with the documented decisions. Confirming, rejecting and
 * cancelling an entry are all backend operations; the list is re-read afterwards. A tournament
 * with no participants shows an honest empty state rather than a fabricated field.
 */
export const StaffTournamentRegistrations = ({ tournamentId }) => {
  const registrations = useApiResource(
    () => listTournamentRegistrations(tournamentId),
    [tournamentId],
  );
  const rows = Array.isArray(registrations.data?.data) ? registrations.data.data : [];
  const unauthenticated =
    registrations.status === 'error' && isUnauthenticatedError(registrations.error);

  return (
    <section className="space-y-3">
      <h3 className="font-heading text-xs font-extrabold uppercase tracking-widest text-gray-400">
        Registrations
      </h3>

      {registrations.status === 'loading' && (
        <SectionStateMessage tone="loading" title="Loading registrations" />
      )}

      {registrations.status === 'error' && (
        <SectionStateMessage
          tone="error"
          title={unauthenticated ? 'Session ended' : 'Registrations unavailable'}
          message={describeStaffError(
            registrations.error,
            'The registration list could not be loaded.',
          )}
          onRetry={unauthenticated ? undefined : registrations.reload}
        />
      )}

      {registrations.status === 'success' && rows.length === 0 && (
        <SectionStateMessage
          tone="empty"
          title="No entries yet"
          message="No one has registered for this tournament yet."
        />
      )}

      {registrations.status === 'success' &&
        rows.map((registration) => (
          <StaffRegistrationRow
            key={registration.id}
            tournamentId={tournamentId}
            registration={registration}
            onChanged={registrations.reload}
          />
        ))}
    </section>
  );
};
