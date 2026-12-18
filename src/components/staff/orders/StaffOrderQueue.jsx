'use client';

import { useState } from 'react';
import { useApiResource } from '../../../lib/api/useApiResource';
import { listStaffFoodOrders } from '../../../lib/api/staffApi';
import { describeStaffError, isUnauthenticatedError } from '../../../lib/staff/staffErrors';
import { SectionStateMessage } from '../../ui/SectionStateMessage';
import { StaffPagination } from '../StaffPagination';
import { StaffOrderFilters } from './StaffOrderFilters';
import { StaffOrderCard } from './StaffOrderCard';

const PAGE_SIZE = 10;

/**
 * The live order queue. Filters and paging are server-side query parameters and every list is
 * re-read from the backend, so what is shown is what the venue actually has rather than a
 * locally edited copy.
 */
export const StaffOrderQueue = () => {
  const [filters, setFilters] = useState({ status: '', fulfilmentMethod: '' });
  const [page, setPage] = useState(1);

  const orders = useApiResource(
    () =>
      listStaffFoodOrders({
        page,
        pageSize: PAGE_SIZE,
        status: filters.status,
        fulfilmentMethod: filters.fulfilmentMethod,
      }),
    [page, filters.status, filters.fulfilmentMethod],
  );

  const handleFilterChange = (changes) => {
    setFilters((current) => ({ ...current, ...changes }));
    setPage(1);
  };

  const rows = Array.isArray(orders.data?.data) ? orders.data.data : [];
  const meta = orders.data?.meta ?? {};
  const unauthenticated = orders.status === 'error' && isUnauthenticatedError(orders.error);

  return (
    <div className="space-y-5">
      <StaffOrderFilters {...filters} onChange={handleFilterChange} />

      {orders.status === 'loading' && <SectionStateMessage tone="loading" title="Loading orders" />}

      {orders.status === 'error' && (
        <SectionStateMessage
          tone="error"
          title={unauthenticated ? 'Session ended' : 'Orders unavailable'}
          message={describeStaffError(orders.error, 'The order queue could not be loaded.')}
          onRetry={unauthenticated ? undefined : orders.reload}
        />
      )}

      {orders.status === 'success' && rows.length === 0 && (
        <SectionStateMessage
          tone="empty"
          title="No orders to show"
          message="No orders match the current filters. Clear a filter to widen the queue."
        />
      )}

      {orders.status === 'success' && rows.length > 0 && (
        <div className="space-y-3">
          {rows.map((order) => (
            <StaffOrderCard key={order.id} order={order} onChanged={orders.reload} />
          ))}
        </div>
      )}

      {orders.status === 'success' && (
        <StaffPagination page={meta.page ?? page} totalPages={meta.totalPages} onPageChange={setPage} />
      )}
    </div>
  );
};
