import { SectionStateMessage } from '../ui/SectionStateMessage';
import { describeStaffError, isUnauthenticatedError } from '../../lib/staff/staffErrors';

/**
 * The loading / error / empty states shared by the administration lists, so each manager only
 * supplies its own nouns. On a 401 the retry is withheld and the session is reported as ended
 * rather than as a retryable failure. A non-empty successful list is left to the caller to render.
 */
export const StaffListStates = ({ status, error, onRetry, count, labels }) => {
  const unauthenticated = status === 'error' && isUnauthenticatedError(error);

  if (status === 'loading') {
    return <SectionStateMessage tone="loading" title={labels.loading} />;
  }

  if (status === 'error') {
    return (
      <SectionStateMessage
        tone="error"
        title={unauthenticated ? 'Session ended' : labels.unavailable}
        message={describeStaffError(error, labels.fallback)}
        onRetry={unauthenticated ? undefined : onRetry}
      />
    );
  }

  if (status === 'success' && count === 0) {
    return <SectionStateMessage tone="empty" title={labels.emptyTitle} message={labels.emptyMessage} />;
  }

  return null;
};
