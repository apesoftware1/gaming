import { describeAuditAction, describeResourceType } from '../../../lib/staff/auditVocabulary';
import { formatAuditPayload } from '../../../lib/staff/auditQuery';
import { formatDateTime } from '../../../lib/format/dateTime';

const CAPTION_CLASSNAME =
  'text-[10px] font-heading font-extrabold uppercase tracking-widest text-gray-500';

const Field = ({ label, value }) => (
  <div className="flex flex-col gap-0.5">
    <span className={CAPTION_CLASSNAME}>{label}</span>
    <span className="text-[11px] text-gray-200">{value ?? '—'}</span>
  </div>
);

const Payload = ({ label, value }) => (
  <div className="flex flex-col gap-1">
    <span className={CAPTION_CLASSNAME}>{label}</span>
    <pre className="overflow-x-auto rounded-lg border border-white/10 bg-black/40 p-2 text-[10px] text-gray-300">
      {value ?? '—'}
    </pre>
  </div>
);

/** One immutable audit record, rendered exactly as the backend returned it. */
export const StaffAuditRow = ({ record }) => {
  const showPayload = record.before != null || record.after != null;

  return (
    <article className="space-y-3 rounded-2xl border border-white/10 bg-[#171717] p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="font-heading text-sm font-black text-white">
            {describeAuditAction(record.action)}
          </p>
          <p className="text-[11px] text-gray-400">
            {describeResourceType(record.resourceType)}
            {record.resourceId ? ` · ${record.resourceId}` : ''}
          </p>
        </div>
        <span className="font-heading text-[11px] uppercase tracking-wider text-gray-400">
          {formatDateTime(record.createdAt)}
        </span>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <Field label="Actor" value={record.actorLabel ?? record.actorUserId} />
        <Field label="Actor role" value={record.actorRole} />
        <Field label="Actor user id" value={record.actorUserId} />
        <Field label="Request id" value={record.requestId} />
      </div>

      {showPayload && (
        <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
          <Payload label="Before" value={formatAuditPayload(record.before)} />
          <Payload label="After" value={formatAuditPayload(record.after)} />
        </div>
      )}
    </article>
  );
};
