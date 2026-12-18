'use client';

import { SlidersHorizontal } from 'lucide-react';

// Only filters the tournament endpoint actually supports: `status` and `type`.
const STATUS_OPTIONS = [
  { value: '', label: 'All statuses' },
  { value: 'PUBLISHED', label: 'Published' },
  { value: 'REGISTRATION_OPEN', label: 'Registration open' },
  { value: 'REGISTRATION_CLOSED', label: 'Registration closed' },
  { value: 'IN_PROGRESS', label: 'In progress' },
  { value: 'COMPLETED', label: 'Completed' },
  { value: 'CANCELLED', label: 'Cancelled' },
];

const TYPE_OPTIONS = [
  { value: '', label: 'All types' },
  { value: 'INDIVIDUAL', label: 'Individual' },
  { value: 'TEAM', label: 'Team' },
];

const SELECT_CLASSNAME =
  'px-3 py-2 rounded-xl bg-[#171717] border border-white/10 text-gray-200 font-heading font-bold text-[11px] uppercase tracking-wider focus:border-[#E10600] outline-none transition-colors';

const FilterSelect = ({ id, label, value, options, onChange }) => (
  <select
    id={id}
    aria-label={label}
    value={value}
    onChange={(event) => onChange(event.target.value)}
    className={SELECT_CLASSNAME}
  >
    {options.map((option) => (
      <option key={option.value} value={option.value}>
        {option.label}
      </option>
    ))}
  </select>
);

export const TournamentFilters = ({ status, type, onStatusChange, onTypeChange }) => (
  <div className="flex flex-col sm:flex-row sm:items-center gap-3">
    <span className="inline-flex items-center gap-2 text-[11px] font-heading font-bold uppercase tracking-widest text-gray-400">
      <SlidersHorizontal className="w-3.5 h-3.5 text-[#E10600]" />
      <span>Filter</span>
    </span>
    <FilterSelect
      id="tournament-status-filter"
      label="Filter by tournament status"
      value={status}
      options={STATUS_OPTIONS}
      onChange={onStatusChange}
    />
    <FilterSelect
      id="tournament-type-filter"
      label="Filter by tournament type"
      value={type}
      options={TYPE_OPTIONS}
      onChange={onTypeChange}
    />
  </div>
);
