import { CATEGORY_ACTIVE_FILTERS } from '../../../lib/staff/cataloguePresentation';

const LABEL_CLASSNAME =
  'text-[10px] font-heading font-extrabold uppercase tracking-widest text-gray-400';
const CONTROL_CLASSNAME =
  'rounded-xl border border-white/10 bg-[#171717] px-3 py-2 text-xs text-white outline-none focus:border-[#E10600]';
const ACTIVE_LABELS = { '': 'All categories', true: 'Active only', false: 'Inactive only' };

/** Server-side filters for the category list: a name search and an activation state. */
export const StaffCategoryFilters = ({ search, isActive, onChange }) => (
  <div className="flex flex-wrap items-end gap-3">
    <label className="flex flex-col gap-1">
      <span className={LABEL_CLASSNAME}>Search</span>
      <input
        type="search"
        value={search}
        placeholder="Category name"
        onChange={(event) => onChange({ search: event.target.value })}
        className={`${CONTROL_CLASSNAME} w-56`}
      />
    </label>

    <label className="flex flex-col gap-1">
      <span className={LABEL_CLASSNAME}>State</span>
      <select
        value={isActive}
        onChange={(event) => onChange({ isActive: event.target.value })}
        className={CONTROL_CLASSNAME}
      >
        {CATEGORY_ACTIVE_FILTERS.map((value) => (
          <option key={value || 'all'} value={value}>
            {ACTIVE_LABELS[value] ?? value}
          </option>
        ))}
      </select>
    </label>
  </div>
);
