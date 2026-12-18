'use client';

import { useState } from 'react';
import { useApiResource } from '../../../lib/api/useApiResource';
import { listStockMovements } from '../../../lib/api/staffApi';
import { describeStaffError, isUnauthenticatedError } from '../../../lib/staff/staffErrors';
import { STOCK_REASON_OPTIONS, describeStockReason } from '../../../lib/staff/cataloguePresentation';
import { SectionStateMessage } from '../../ui/SectionStateMessage';
import { StaffPagination } from '../StaffPagination';
import { StockMovementRow } from './StockMovementRow';

const PAGE_SIZE = 10;
const FILTER_CLASSNAME =
  'rounded-xl border border-white/10 bg-[#171717] px-3 py-2 text-xs text-white outline-none focus:border-[#E10600]';

/**
 * The product's stock movement history: a read-only, append-only ledger, newest entry first. It
 * can be filtered by reason and paged, but there is no way to add, edit or remove an entry here —
 * new entries only appear through recorded adjustments.
 */
export const StockMovementLedger = ({ productId, reloadToken }) => {
  const [page, setPage] = useState(1);
  const [reason, setReason] = useState('');

  const movements = useApiResource(
    () => listStockMovements(productId, { page, pageSize: PAGE_SIZE, reason: reason || undefined }),
    [productId, page, reason, reloadToken],
  );

  const rows = Array.isArray(movements.data?.data) ? movements.data.data : [];
  const meta = movements.data?.meta ?? {};
  const unauthenticated = movements.status === 'error' && isUnauthenticatedError(movements.error);

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="font-heading text-[11px] font-extrabold uppercase tracking-widest text-gray-300">
          Stock movement ledger
        </p>
        <select
          value={reason}
          onChange={(event) => {
            setReason(event.target.value);
            setPage(1);
          }}
          className={FILTER_CLASSNAME}
        >
          <option value="">All reasons</option>
          {STOCK_REASON_OPTIONS.map((value) => (
            <option key={value} value={value}>
              {describeStockReason(value)}
            </option>
          ))}
        </select>
      </div>

      {movements.status === 'loading' && (
        <SectionStateMessage tone="loading" title="Loading movements" />
      )}

      {movements.status === 'error' && (
        <SectionStateMessage
          tone="error"
          title={unauthenticated ? 'Session ended' : 'Ledger unavailable'}
          message={describeStaffError(movements.error, 'The stock ledger could not be loaded.')}
          onRetry={unauthenticated ? undefined : movements.reload}
        />
      )}

      {movements.status === 'success' && rows.length === 0 && (
        <SectionStateMessage
          tone="empty"
          title="No movements"
          message="No stock has moved for this product yet. The ledger is append-only and shows the newest entry first."
        />
      )}

      {movements.status === 'success' && rows.length > 0 && (
        <div className="space-y-2">
          {rows.map((movement) => (
            <StockMovementRow key={movement.id} movement={movement} />
          ))}
        </div>
      )}

      {movements.status === 'success' && (
        <StaffPagination page={meta.page ?? page} totalPages={meta.totalPages} onPageChange={setPage} />
      )}
    </div>
  );
};
