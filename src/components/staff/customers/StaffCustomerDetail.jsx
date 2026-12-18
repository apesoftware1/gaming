'use client';

import { X } from 'lucide-react';
import { useApiResource } from '../../../lib/api/useApiResource';
import { getCustomer } from '../../../lib/api/staffApi';
import { describeStaffError, isUnauthenticatedError } from '../../../lib/staff/staffErrors';
import {
  customerDisplayName,
  describeCustomerRole,
} from '../../../lib/staff/customerPresentation';
import { formatDate, formatDateTime } from '../../../lib/format/dateTime';
import { SectionStateMessage } from '../../ui/SectionStateMessage';
import { StatusBadge } from '../StatusBadge';
import { StaffCustomerActions } from './StaffCustomerActions';

const Row = ({ label, value }) => (
  <div className="flex items-baseline justify-between gap-3">
    <dt className="text-gray-400">{label}</dt>
    <dd className="font-heading font-bold text-white">{value ?? '—'}</dd>
  </div>
);

/**
 * Read-only detail for one customer, re-read from the backend, plus the administrative actions.
 * A successful action re-reads both this record and the list behind it.
 */
export const StaffCustomerDetail = ({ customerId, onClose, onChanged }) => {
  const customer = useApiResource(() => getCustomer(customerId), [customerId]);
  const record = customer.data ?? null;
  const unauthenticated = customer.status === 'error' && isUnauthenticatedError(customer.error);

  const handleChanged = () => {
    customer.reload();
    onChanged?.();
  };

  return (
    <section className="space-y-4 rounded-2xl border border-[#E10600]/40 bg-[#171717] p-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="font-heading text-sm font-black text-white">
            {record ? customerDisplayName(record) : 'Customer'}
          </p>
          <p className="text-[11px] text-gray-400">{record?.email}</p>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close customer detail"
          className="rounded-lg border border-white/10 p-2 text-gray-400 transition-colors hover:text-white"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {customer.status === 'loading' && (
        <SectionStateMessage tone="loading" title="Loading customer" />
      )}

      {customer.status === 'error' && (
        <SectionStateMessage
          tone="error"
          title={unauthenticated ? 'Session ended' : 'Customer unavailable'}
          message={describeStaffError(customer.error, 'This customer could not be loaded.')}
          onRetry={unauthenticated ? undefined : customer.reload}
        />
      )}

      {customer.status === 'success' && record && (
        <>
          <div className="flex flex-wrap items-center gap-2">
            <StatusBadge value={record.role} label={describeCustomerRole(record.role)} />
            <StatusBadge value={record.status} />
          </div>

          <dl className="grid grid-cols-1 gap-x-8 gap-y-1 text-[11px] sm:grid-cols-2">
            <Row label="Phone" value={record.phone} />
            <Row label="Date of birth" value={formatDate(record.dateOfBirth)} />
            <Row label="Gaming username" value={record.gamingUsername} />
            <Row label="Created" value={formatDateTime(record.createdAt)} />
            <Row label="Last updated" value={formatDateTime(record.updatedAt)} />
          </dl>

          <StaffCustomerActions customer={record} onChanged={handleChanged} />
        </>
      )}
    </section>
  );
};
