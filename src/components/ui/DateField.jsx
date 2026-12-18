'use client';

import { useRef } from 'react';
import { Calendar } from 'lucide-react';

const FIELD_CLASS_NAME =
  'w-full bg-black/60 border border-white/10 rounded-xl px-3 py-2.5 text-sm focus:border-[#E10600] focus:outline-none transition-colors';

const formatSelectedDate = (isoValue) => {
  if (!isoValue) return null;
  const [year, month, day] = isoValue.split('-');
  return year && month && day
    ? new Date(`${isoValue}T00:00:00`).toLocaleDateString(undefined, {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      })
    : isoValue;
};

/**
 * Date picker whose value is always chosen from the browser's native calendar, so no typing is
 * required. The transparent native input is overlaid on the styled display, keeping the standard
 * YYYY-MM-DD value and change events the callers already rely on.
 */
export const DateField = ({ label, name, value, onChange, hint, error, ...inputProps }) => {
  const inputRef = useRef(null);
  const selectedLabel = formatSelectedDate(value);

  const openCalendar = () => {
    try {
      inputRef.current?.showPicker?.();
    } catch {
      // The browser declined to open it programmatically; the native input still works.
    }
  };

  return (
    <label className="block space-y-1.5">
      <span className="block text-[10px] font-heading font-bold text-gray-400 uppercase tracking-wider">
        {label}
      </span>
      <div className="relative">
        <div
          className={`${FIELD_CLASS_NAME} pointer-events-none flex items-center justify-between ${
            selectedLabel ? 'text-white' : 'text-gray-600'
          } ${error ? 'border-[#E10600]' : ''}`}
        >
          <span>{selectedLabel ?? 'Select date'}</span>
          <Calendar className="w-4 h-4 text-gray-400" />
        </div>
        <input
          ref={inputRef}
          type="date"
          name={name}
          value={value ?? ''}
          onChange={onChange}
          onClick={openCalendar}
          aria-label={label}
          className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
          {...inputProps}
        />
      </div>
      {hint && !error && <span className="block text-[10px] text-gray-500">{hint}</span>}
      {error && <span className="block text-[10px] text-[#E10600]">{error}</span>}
    </label>
  );
};
