'use client';

import {
  describeStaffError,
  isUnauthenticatedError,
  isForbiddenError,
  isRateLimitedError,
} from '../../../lib/staff/staffErrors';
import { SectionStateMessage } from '../../ui/SectionStateMessage';

const titleFor = (error) => {
  if (isRateLimitedError(error)) return 'Too many requests';
  if (isUnauthenticatedError(error)) return 'Session ended';
  if (isForbiddenError(error)) return 'Not available to your role';
  return 'Audit log unavailable';
};

/**
 * Loading / error / empty states for the audit viewer. A `429 RATE_LIMITED` and a `403` each get
 * their own title; neither the session-ended nor the forbidden state offers a retry that would
 * simply fail again.
 */
export const StaffAuditStates = ({ status, error, count, onRetry }) => {
  if (status === 'loading') {
    return <SectionStateMessage tone="loading" title="Loading audit log" />;
  }

  if (status === 'error') {
    const retryable = !isUnauthenticatedError(error) && !isForbiddenError(error);
    return (
      <SectionStateMessage
        tone="error"
        title={titleFor(error)}
        message={describeStaffError(error, 'The audit log could not be loaded.')}
        onRetry={retryable ? onRetry : undefined}
      />
    );
  }

  if (status === 'success' && count === 0) {
    return (
      <SectionStateMessage
        tone="empty"
        title="No audit records"
        message="No audited actions match the current filters."
      />
    );
  }

  return null;
};
