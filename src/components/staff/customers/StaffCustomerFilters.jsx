import { ROLE_FILTERS, STATUS_FILTERS, describeCustomerRole, describeCustomerStatus } from '../../../lib/staff/customerPresentation';

const LABEL_CLASSNAME =
  'text-[10px] font-heading font-extrabold uppercase tracking-widest text-gray-400';
const CONTROL_CLASSNAME =
  'rounded-xl border border-white/10 bg-[#171717] px-3 py-2 text-xs text-white outline-none focus:border-[#E10600]';

/** Server-side filters for the customer list: status, role and a substring search. */
export const StaffCustomerFilters = ({ status, role, search, onChange }) => (
  <div className="flex flex-wrap items-end gap-3">
    <label className="flex flex-col gap-1">
      <span className={LABEL_CLASSNAME}>Search</span>
      <input
        type="search"
        value={search}
        placeholder="Email or display name"
        onChange={(event) => onChange({ search: event.target.value })}
        className={`${CONTROL_CLASSNAME} w-56`}
      />
    </label>

    <label className="flex flex-col gap-1">
      <span className={LABEL_CLASSNAME}>Status</span>
      <select
        value={status}
        onChange={(event) => onChange({ status: event.target.value })}
        className={CONTROL_CLASSNAME}
      >
        {STATUS_FILTERS.map((value) => (
          <option key={value || 'all'} value={value}>
            {value ? describeCustomerStatus(value) : 'All statuses'}
          </option>
        ))}
      </select>
    </label>

    <label className="flex flex-col gap-1">
      <span className={LABEL_CLASSNAME}>Role</span>
      <select
        value={role}
        onChange={(event) => onChange({ role: event.target.value })}
        className={CONTROL_CLASSNAME}
      >
        {ROLE_FILTERS.map((value) => (
          <option key={value || 'all'} value={value}>
            {value ? describeCustomerRole(value) : 'All roles'}
          </option>
        ))}
      </select>
    </label>
  </div>
);
