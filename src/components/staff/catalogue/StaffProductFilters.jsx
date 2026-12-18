import {
  AVAILABILITY_FILTERS,
  PUBLICATION_FILTERS,
  describeAvailability,
  describeProductStatus,
} from '../../../lib/staff/cataloguePresentation';

const LABEL_CLASSNAME =
  'text-[10px] font-heading font-extrabold uppercase tracking-widest text-gray-400';
const CONTROL_CLASSNAME =
  'rounded-xl border border-white/10 bg-[#171717] px-3 py-2 text-xs text-white outline-none focus:border-[#E10600]';

/** Server-side filters for the product list: category, name search, publication and availability. */
export const StaffProductFilters = ({ categoryId, search, status, availability, categories, onChange }) => (
  <div className="flex flex-wrap items-end gap-3">
    <label className="flex flex-col gap-1">
      <span className={LABEL_CLASSNAME}>Search</span>
      <input
        type="search"
        value={search}
        placeholder="Product name or description"
        onChange={(event) => onChange({ search: event.target.value })}
        className={`${CONTROL_CLASSNAME} w-56`}
      />
    </label>

    <label className="flex flex-col gap-1">
      <span className={LABEL_CLASSNAME}>Category</span>
      <select
        value={categoryId}
        onChange={(event) => onChange({ categoryId: event.target.value })}
        className={CONTROL_CLASSNAME}
      >
        <option value="">All categories</option>
        {categories.map((category) => (
          <option key={category.id} value={category.id}>
            {category.name}
          </option>
        ))}
      </select>
    </label>

    <label className="flex flex-col gap-1">
      <span className={LABEL_CLASSNAME}>Publication</span>
      <select
        value={status}
        onChange={(event) => onChange({ status: event.target.value })}
        className={CONTROL_CLASSNAME}
      >
        {PUBLICATION_FILTERS.map((value) => (
          <option key={value || 'all'} value={value}>
            {value ? describeProductStatus(value) : 'All'}
          </option>
        ))}
      </select>
    </label>

    <label className="flex flex-col gap-1">
      <span className={LABEL_CLASSNAME}>Availability</span>
      <select
        value={availability}
        onChange={(event) => onChange({ availability: event.target.value })}
        className={CONTROL_CLASSNAME}
      >
        {AVAILABILITY_FILTERS.map((value) => (
          <option key={value || 'all'} value={value}>
            {value ? describeAvailability(value) : 'All'}
          </option>
        ))}
      </select>
    </label>
  </div>
);
