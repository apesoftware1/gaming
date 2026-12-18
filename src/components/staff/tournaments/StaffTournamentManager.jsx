'use client';

import { useState } from 'react';
import { Plus } from 'lucide-react';
import { useApiResource } from '../../../lib/api/useApiResource';
import { listStaffTournaments } from '../../../lib/api/staffApi';
import { describeStaffError, isUnauthenticatedError } from '../../../lib/staff/staffErrors';
import { SectionStateMessage } from '../../ui/SectionStateMessage';
import { PRIMARY_BUTTON_CLASSNAME } from '../staffStyles';
import { StaffTournamentCard } from './StaffTournamentCard';
import { StaffTournamentDetail } from './StaffTournamentDetail';
import { StaffTournamentForm } from './StaffTournamentForm';

/**
 * Tournament administration: the venue's whole tournament list (drafts included) with create and
 * edit, plus a detail panel for the selected tournament. A tournament with no participants or
 * results shows honest empty states; no bracket or live-score feature is invented. Every write is
 * followed by a re-read of the list, so the panel always reflects the backend's own state.
 */
export const StaffTournamentManager = () => {
  const tournaments = useApiResource(() => listStaffTournaments({ pageSize: 50 }), []);
  const [formTarget, setFormTarget] = useState(undefined);
  const [selectedId, setSelectedId] = useState(null);

  const rows = Array.isArray(tournaments.data?.data) ? tournaments.data.data : [];
  const unauthenticated = tournaments.status === 'error' && isUnauthenticatedError(tournaments.error);
  const selected = rows.find((item) => item.id === selectedId) ?? null;

  const handleSaved = () => {
    setFormTarget(undefined);
    tournaments.reload();
  };

  const handleManage = (id) => setSelectedId((current) => (current === id ? null : id));
  return (
    <div className="space-y-5">
      <div className="flex justify-end">
        <button
          type="button"
          onClick={() => setFormTarget(null)}
          className={`${PRIMARY_BUTTON_CLASSNAME} flex items-center gap-2`}
        >
          <Plus className="h-3.5 w-3.5" />
          New tournament
        </button>
      </div>

      {formTarget !== undefined && (
        <StaffTournamentForm
          tournament={formTarget}
          onSaved={handleSaved}
          onCancel={() => setFormTarget(undefined)}
        />
      )}

      {tournaments.status === 'loading' && (
        <SectionStateMessage tone="loading" title="Loading tournaments" />
      )}

      {tournaments.status === 'error' && (
        <SectionStateMessage
          tone="error"
          title={unauthenticated ? 'Session ended' : 'Tournaments unavailable'}
          message={describeStaffError(tournaments.error, 'The tournament list could not be loaded.')}
          onRetry={unauthenticated ? undefined : tournaments.reload}
        />
      )}

      {tournaments.status === 'success' && rows.length === 0 && (
        <SectionStateMessage
          tone="empty"
          title="No tournaments yet"
          message="The venue reports no tournaments. Create one to publish it to players."
        />
      )}

      {tournaments.status === 'success' && rows.length > 0 && (
        <div className="space-y-3">
          {rows.map((tournament) => (
            <StaffTournamentCard
              key={tournament.id}
              tournament={tournament}
              isSelected={tournament.id === selectedId}
              onManage={handleManage}
            />
          ))}
        </div>
      )}

      {selected && (
        <StaffTournamentDetail
          tournament={selected}
          onEdit={setFormTarget}
          onChanged={tournaments.reload}
          onClose={() => setSelectedId(null)}
        />
      )}
    </div>
  );
};
