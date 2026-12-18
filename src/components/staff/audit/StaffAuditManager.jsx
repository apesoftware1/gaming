'use client';

import { useState } from 'react';
import { useApiResource } from '../../../lib/api/useApiResource';
import { listAuditLogs } from '../../../lib/api/staffApi';
import { validateAuditRange } from '../../../lib/staff/auditQuery';
import { StaffPagination } from '../StaffPagination';
import { StaffAuditFilters } from './StaffAuditFilters';
import { StaffAuditRow } from './StaffAuditRow';
import { StaffAuditStates } from './StaffAuditStates';

const PAGE_SIZE = 20;
const FILTER_KEYS = ['from', 'to', 'action', 'resourceType', 'resourceId', 'actorUserId', 'requestId'];
const EMPTY_FILTERS = FILTER_KEYS.reduce((acc, key) => ({ ...acc, [key]: '' }), {});

/**
 * The audit-log viewer: ADMIN-only, strictly read-only. Filters are applied explicitly so a
 * partially typed identifier never issues a request. A range longer than the documented maximum is
 * refused before it leaves the browser, and a `429 RATE_LIMITED` is reported as its own state.
 */
export const StaffAuditManager = () => {
  const [draft, setDraft] = useState(EMPTY_FILTERS);
  const [applied, setApplied] = useState(EMPTY_FILTERS);
  const [page, setPage] = useState(1);
  const [rangeError, setRangeError] = useState('');

  const logs = useApiResource(
    () => listAuditLogs({ page, pageSize: PAGE_SIZE, ...applied }),
    [page, applied],
  );

  const apply = () => {
    const found = validateAuditRange(draft.from, draft.to);
    setRangeError(found);
    if (found) return;
    setPage(1);
    setApplied({ ...draft });
  };

  const reset = () => {
    setDraft(EMPTY_FILTERS);
    setApplied(EMPTY_FILTERS);
    setRangeError('');
    setPage(1);
  };

  const rows = Array.isArray(logs.data?.data) ? logs.data.data : [];
  const meta = logs.data?.meta ?? {};

  return (
    <div className="space-y-5">
      <StaffAuditFilters
        draft={draft}
        onChange={(changes) => setDraft((current) => ({ ...current, ...changes }))}
        rangeError={rangeError}
        onApply={apply}
        onReset={reset}
      />

      <StaffAuditStates
        status={logs.status}
        error={logs.error}
        count={rows.length}
        onRetry={logs.reload}
      />

      {logs.status === 'success' && rows.length > 0 && (
        <div className="space-y-3">
          {rows.map((record) => (
            <StaffAuditRow key={record.id} record={record} />
          ))}
        </div>
      )}

      {logs.status === 'success' && (
        <StaffPagination page={meta.page ?? page} totalPages={meta.totalPages} onPageChange={setPage} />
      )}
    </div>
  );
};
