'use client';

import { useState } from 'react';
import { Plus } from 'lucide-react';
import { useApiResource } from '../../../lib/api/useApiResource';
import { listTeams } from '../../../lib/api/staffApi';
import { StaffListStates } from '../StaffListStates';
import { PRIMARY_BUTTON_CLASSNAME } from '../staffStyles';
import { StaffTeamFilters } from './StaffTeamFilters';
import { StaffTeamForm } from './StaffTeamForm';
import { StaffTeamList } from './StaffTeamList';

const PAGE_SIZE = 10;
const EMPTY_FILTERS = { status: '', captainUserId: '' };
const STATES = {
  loading: 'Loading teams',
  unavailable: 'Teams unavailable',
  fallback: 'The team list could not be loaded.',
  emptyTitle: 'No teams',
  emptyMessage: 'No teams match the current filters. Create one for an existing customer.',
};

/**
 * Team administration: a server-filtered, server-paged list of every team, disbanded ones
 * included. The selected team's roster and actions are shown below the list.
 */
export const StaffTeamManager = () => {
  const [filters, setFilters] = useState(EMPTY_FILTERS);
  const [page, setPage] = useState(1);
  const [formTarget, setFormTarget] = useState(undefined);
  const [selectedId, setSelectedId] = useState(null);

  const teams = useApiResource(
    () =>
      listTeams({
        page,
        pageSize: PAGE_SIZE,
        status: filters.status || undefined,
        captainUserId: filters.captainUserId.trim() || undefined,
      }),
    [page, filters.status, filters.captainUserId],
  );

  const rows = Array.isArray(teams.data?.data) ? teams.data.data : [];
  const meta = teams.data?.meta ?? {};
  const selected = rows.find((item) => item.id === selectedId) ?? null;

  const handleFilterChange = (changes) => {
    setFilters((current) => ({ ...current, ...changes }));
    setPage(1);
  };

  const handleSaved = () => {
    setFormTarget(undefined);
    teams.reload();
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <StaffTeamFilters {...filters} onChange={handleFilterChange} />
        <button type="button" onClick={() => setFormTarget(null)} className={`${PRIMARY_BUTTON_CLASSNAME} flex items-center gap-2`}>
          <Plus className="h-3.5 w-3.5" />
          New team
        </button>
      </div>

      {formTarget !== undefined && (
        <StaffTeamForm team={formTarget} onSaved={handleSaved} onCancel={() => setFormTarget(undefined)} />
      )}

      <StaffListStates status={teams.status} error={teams.error} onRetry={teams.reload} count={rows.length} labels={STATES} />

      {teams.status === 'success' && rows.length > 0 && (
        <StaffTeamList
          rows={rows}
          meta={meta}
          page={page}
          selected={selected}
          onSelect={(id) => setSelectedId((current) => (current === id ? null : id))}
          onPageChange={setPage}
          onEdit={setFormTarget}
          onChanged={teams.reload}
          onClose={() => setSelectedId(null)}
        />
      )}
    </div>
  );
};
