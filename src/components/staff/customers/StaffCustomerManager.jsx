'use client';

import { useState } from 'react';
import { useApiResource } from '../../../lib/api/useApiResource';
import { listCustomers } from '../../../lib/api/staffApi';
import { describeStaffError, isUnauthenticatedError } from '../../../lib/staff/staffErrors';
import { SectionStateMessage } from '../../ui/SectionStateMessage';
import { StaffPagination } from '../StaffPagination';
import { StaffCustomerFilters } from './StaffCustomerFilters';
import { StaffCustomerRow } from './StaffCustomerRow';
import { StaffCustomerDetail } from './StaffCustomerDetail';

const PAGE_SIZE = 10;
const EMPTY_FILTERS = { status: '', role: '', search: '' };

/**
 * Customer administration: a server-filtered, server-paged list, with one selected customer's
 * detail and its administrative actions below. Every list is re-read from the backend.
 */
export const StaffCustomerManager = () => {
  const [filters, setFilters] = useState(EMPTY_FILTERS);
  const [page, setPage] = useState(1);
  const [selectedId, setSelectedId] = useState(null);

  const customers = useApiResource(
    () => listCustomers({ page, pageSize: PAGE_SIZE, ...filters }),
    [page, filters.status, filters.role, filters.search],
  );

  const handleFilterChange = (changes) => {
    setFilters((current) => ({ ...current, ...changes }));
    setPage(1);
  };

  const rows = Array.isArray(customers.data?.data) ? customers.data.data : [];
  const meta = customers.data?.meta ?? {};
  const unauthenticated = customers.status === 'error' && isUnauthenticatedError(customers.error);

  return (
    <div className="space-y-5">
      <StaffCustomerFilters {...filters} onChange={handleFilterChange} />

      {customers.status === 'loading' && (
        <SectionStateMessage tone="loading" title="Loading customers" />
      )}

      {customers.status === 'error' && (
        <SectionStateMessage
          tone="error"
          title={unauthenticated ? 'Session ended' : 'Customers unavailable'}
          message={describeStaffError(customers.error, 'The customer list could not be loaded.')}
          onRetry={unauthenticated ? undefined : customers.reload}
        />
      )}

      {customers.status === 'success' && rows.length === 0 && (
        <SectionStateMessage
          tone="empty"
          title="No customers to show"
          message="No accounts match the current filters. Clear a filter to widen the list."
        />
      )}

      {customers.status === 'success' && rows.length > 0 && (
        <div className="space-y-3">
          {rows.map((customer) => (
            <StaffCustomerRow
              key={customer.id}
              customer={customer}
              isSelected={customer.id === selectedId}
              onSelect={() => setSelectedId(customer.id === selectedId ? null : customer.id)}
            />
          ))}
        </div>
      )}

      {customers.status === 'success' && (
        <StaffPagination page={meta.page ?? page} totalPages={meta.totalPages} onPageChange={setPage} />
      )}

      {selectedId && (
        <StaffCustomerDetail
          customerId={selectedId}
          onClose={() => setSelectedId(null)}
          onChanged={customers.reload}
        />
      )}
    </div>
  );
};
