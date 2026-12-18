'use client';

import { useApiResource } from '../../../lib/api/useApiResource';
import { getTournamentReport } from '../../../lib/api/staffApi';
import { reportEntries, unwrapReport } from '../../../lib/staff/reportPresentation';
import { SectionStateMessage } from '../../ui/SectionStateMessage';
import { ReportEntry } from '../dashboard/ReportEntry';

/**
 * The tournament report the backend exposes for this tournament, rendered field by field. An empty
 * report is reported as empty rather than filled with estimates, money stays per currency, and a
 * report the role may not read is surfaced honestly rather than hidden.
 */
export const StaffTournamentReport = ({ tournamentId }) => {
  const report = useApiResource(() => getTournamentReport(tournamentId), [tournamentId]);
  const entries = report.status === 'success' ? reportEntries(unwrapReport(report.data)) : [];

  return (
    <section className="space-y-3">
      <h3 className="font-heading text-xs font-extrabold uppercase tracking-widest text-gray-400">
        Report
      </h3>

      {report.status === 'loading' && <SectionStateMessage tone="loading" title="Loading report" />}

      {report.status === 'error' && (
        <SectionStateMessage
          tone="error"
          title="Report unavailable"
          message="This tournament's report could not be loaded."
          onRetry={report.reload}
        />
      )}

      {report.status === 'success' && entries.length === 0 && (
        <SectionStateMessage
          tone="empty"
          title="No report figures"
          message="The backend returned no figures for this tournament."
        />
      )}

      {report.status === 'success' && entries.length > 0 && (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {entries.map(([fieldKey, value]) => (
            <ReportEntry key={fieldKey} fieldKey={fieldKey} value={value} />
          ))}
        </div>
      )}
    </section>
  );
};
