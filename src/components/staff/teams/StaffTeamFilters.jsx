import { TEAM_STATUS_FILTERS, describeTeamStatus } from '../../../lib/staff/teamPresentation';

const LABEL_CLASSNAME =
  'text-[10px] font-heading font-extrabold uppercase tracking-widest text-gray-400';
const CONTROL_CLASSNAME =
  'rounded-xl border border-white/10 bg-[#171717] px-3 py-2 text-xs text-white outline-none focus:border-[#E10600]';

/** Server-side filters for the team list: a status and the captain's account id. */
export const StaffTeamFilters = ({ status, captainUserId, onChange }) => (
  <div className="flex flex-wrap items-end gap-3">
    <label className="flex flex-col gap-1">
      <span className={LABEL_CLASSNAME}>Status</span>
      <select
        value={status}
        onChange={(event) => onChange({ status: event.target.value })}
        className={CONTROL_CLASSNAME}
      >
        {TEAM_STATUS_FILTERS.map((value) => (
          <option key={value || 'all'} value={value}>
            {value ? describeTeamStatus(value) : 'All teams'}
          </option>
        ))}
      </select>
    </label>

    <label className="flex flex-col gap-1">
      <span className={LABEL_CLASSNAME}>Captain account id</span>
      <input
        type="search"
        value={captainUserId}
        placeholder="Filter by captain"
        onChange={(event) => onChange({ captainUserId: event.target.value })}
        className={`${CONTROL_CLASSNAME} w-56`}
      />
    </label>
  </div>
);
