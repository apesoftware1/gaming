'use client';

import { useApiResource } from '../../../lib/api/useApiResource';
import { getDashboardReport } from '../../../lib/api/staffApi';
import { useAuth } from '../../../lib/auth/useAuth';
import { reportEntries, unwrapReport } from '../../../lib/staff/reportPresentation';
import {
  describeStaffError,
  isForbiddenError,
  isUnauthenticatedError,
} from '../../../lib/staff/staffErrors';
import { SectionStateMessage } from '../../ui/SectionStateMessage';
import { ReportEntry } from './ReportEntry';
import { StaffShortcuts } from './StaffShortcuts';

/**
 * The operations dashboard, built only from `GET /staff/reports/dashboard`. Every figure comes
 * from the response; nothing is defaulted to zero and no mock data is used. When the endpoint
 * reports nothing, an honest empty state is shown instead of placeholder statistics.
 */
export const DashboardReport = () => {
  const { user } = useAuth();
  const report = useApiResource(() => getDashboardReport(), []);

  if (report.status === 'loading') {
    return <SectionStateMessage tone="loading" title="Loading the venue report" />;
  }

  if (report.status === 'error') {
    const forbidden = isForbiddenError(report.error);
    const unauthenticated = isUnauthenticatedError(report.error);

    return (
      <SectionStateMessage
        tone="error"
        title={forbidden ? 'Reports not permitted' : 'Report unavailable'}
        message={
          forbidden
            ? 'Your account is not permitted to read venue reports.'
            : unauthenticated
              ? 'Your session has ended. Please sign in again to read the venue report.'
              : describeStaffError(report.error, 'The venue report could not be loaded.')
        }
        onRetry={unauthenticated ? undefined : report.reload}
      />
    );
  }

  const entries = reportEntries(unwrapReport(report.data));

  if (entries.length === 0) {
    return (
      <div className="space-y-8">
        <SectionStateMessage
          tone="empty"
          title="No figures reported yet"
          message="The venue report returned no statistics. Nothing is estimated here — figures appear once the backend has operational data for the period."
        />
        <StaffShortcuts role={user?.role} />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {entries.map(([fieldKey, value]) => (
          <ReportEntry key={fieldKey} fieldKey={fieldKey} value={value} />
        ))}
      </div>
      <StaffShortcuts role={user?.role} />
    </div>
  );
};
