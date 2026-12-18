import {
  ACTION_FILTERS,
  RESOURCE_TYPE_FILTERS,
  describeAuditAction,
  describeResourceType,
} from '../../../lib/staff/auditVocabulary';
import { MAX_RANGE_DAYS } from '../../../lib/staff/auditQuery';
import { ACTION_BUTTON_CLASSNAME, PRIMARY_BUTTON_CLASSNAME } from '../staffStyles';

const LABEL_CLASSNAME =
  'text-[10px] font-heading font-extrabold uppercase tracking-widest text-gray-400';
const CONTROL_CLASSNAME =
  'rounded-xl border border-white/10 bg-[#171717] px-3 py-2 text-xs text-white outline-none focus:border-[#E10600]';

/**
 * The documented audit filters. Text/id and date fields are edited as a draft and only sent when
 * Apply is pressed, so a partially typed identifier never fires a request per keystroke. The
 * 366-day window is checked before the draft is applied.
 */
export const StaffAuditFilters = ({ draft, onChange, rangeError, onApply, onReset }) => (
  <div className="space-y-3 rounded-2xl border border-white/10 bg-[#171717] p-4">
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
      <label className="flex flex-col gap-1">
        <span className={LABEL_CLASSNAME}>From</span>
        <input type="date" value={draft.from} onChange={(e) => onChange({ from: e.target.value })} className={CONTROL_CLASSNAME} />
      </label>
      <label className="flex flex-col gap-1">
        <span className={LABEL_CLASSNAME}>To</span>
        <input type="date" value={draft.to} onChange={(e) => onChange({ to: e.target.value })} className={CONTROL_CLASSNAME} />
      </label>
      <label className="flex flex-col gap-1">
        <span className={LABEL_CLASSNAME}>Action</span>
        <select value={draft.action} onChange={(e) => onChange({ action: e.target.value })} className={CONTROL_CLASSNAME}>
          {ACTION_FILTERS.map((value) => (
            <option key={value || 'any'} value={value}>{value ? describeAuditAction(value) : 'Any action'}</option>
          ))}
        </select>
      </label>
      <label className="flex flex-col gap-1">
        <span className={LABEL_CLASSNAME}>Resource type</span>
        <select value={draft.resourceType} onChange={(e) => onChange({ resourceType: e.target.value })} className={CONTROL_CLASSNAME}>
          {RESOURCE_TYPE_FILTERS.map((value) => (
            <option key={value || 'any'} value={value}>{value ? describeResourceType(value) : 'Any resource'}</option>
          ))}
        </select>
      </label>
      <label className="flex flex-col gap-1">
        <span className={LABEL_CLASSNAME}>Resource id</span>
        <input value={draft.resourceId} onChange={(e) => onChange({ resourceId: e.target.value })} placeholder="Resource identifier" className={CONTROL_CLASSNAME} />
      </label>
      <label className="flex flex-col gap-1">
        <span className={LABEL_CLASSNAME}>Actor user id</span>
        <input value={draft.actorUserId} onChange={(e) => onChange({ actorUserId: e.target.value })} placeholder="Account id" className={CONTROL_CLASSNAME} />
      </label>
      <label className="flex flex-col gap-1">
        <span className={LABEL_CLASSNAME}>Request id</span>
        <input value={draft.requestId} onChange={(e) => onChange({ requestId: e.target.value })} placeholder="Correlation id" className={CONTROL_CLASSNAME} />
      </label>
    </div>

    <p className="text-[10px] text-gray-500">
      Dates are venue-local. The window may not exceed {MAX_RANGE_DAYS} days.
    </p>
    {rangeError && <p className="text-[11px] text-[#E10600]">{rangeError}</p>}

    <div className="flex items-center gap-2">
      <button type="button" onClick={onApply} className={PRIMARY_BUTTON_CLASSNAME}>Apply filters</button>
      <button type="button" onClick={onReset} className={ACTION_BUTTON_CLASSNAME}>Reset</button>
    </div>
  </div>
);
