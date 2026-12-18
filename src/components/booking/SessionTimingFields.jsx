import { Calendar } from 'lucide-react';
import { formatDurationLabel } from '../../lib/booking/bookingTime';

const FIELD_CLASS_NAME =
  'w-full bg-black/60 border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-xs text-white focus:border-[#E10600] focus:outline-none';

/**
 * Date and session-length controls. Durations are supplied by the caller from the
 * station's own min/max booking window, so no option here is hardcoded.
 */
export const SessionTimingFields = ({
  date,
  minDate,
  onDateChange,
  durationMinutes,
  durationOptions,
  onDurationChange,
}) => (
  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
    <div>
      <label className="block text-[10px] font-heading font-bold text-gray-400 uppercase tracking-wider mb-1">
        DATE OF SESSION *
      </label>
      <div className="relative">
        <Calendar className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
        <input
          type="date"
          value={date}
          min={minDate}
          onChange={(event) => onDateChange(event.target.value)}
          className={FIELD_CLASS_NAME}
        />
      </div>
    </div>

    <div>
      <label className="block text-[10px] font-heading font-bold text-gray-400 uppercase tracking-wider mb-1">
        DURATION *
      </label>
      <div className="flex items-center gap-1.5 bg-black/60 border border-white/10 rounded-xl p-1.5 h-[42px]">
        {durationOptions.length === 0 && (
          <span className="px-2 text-[11px] text-gray-500">Select a station first</span>
        )}
        {durationOptions.map((minutes) => (
          <button
            key={minutes}
            type="button"
            onClick={() => onDurationChange(minutes)}
            className={`flex-1 h-full rounded-lg font-heading font-extrabold text-[11px] uppercase tracking-wider transition-all ${
              durationMinutes === minutes
                ? 'bg-[#E10600] text-white shadow-[0_0_12px_rgba(225,6,0,0.5)]'
                : 'text-gray-400 hover:text-white hover:bg-white/5'
            }`}
          >
            {formatDurationLabel(minutes)}
          </button>
        ))}
      </div>
    </div>
  </div>
);
