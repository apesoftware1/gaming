import React from 'react';
import { Calendar, Clock } from 'lucide-react';

interface TimeSelectorProps {
  selectedDate: string;
  selectedTime: string;
  durationHours: number;
  onDateChange: (date: string) => void;
  onTimeChange: (time: string) => void;
  onDurationChange: (duration: number) => void;
}

export const TimeSelector: React.FC<TimeSelectorProps> = ({
  selectedDate,
  selectedTime,
  durationHours,
  onDateChange,
  onTimeChange,
  onDurationChange,
}) => {
  const times = [
    '10:00 AM',
    '12:00 PM',
    '02:00 PM',
    '04:00 PM',
    '06:00 PM',
    '08:00 PM',
    '10:00 PM (Night Owl)',
  ];

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Date Selector */}
        <div>
          <label className="block text-[10px] font-heading font-bold text-gray-400 uppercase tracking-wider mb-1">
            DATE OF SESSION *
          </label>
          <div className="relative">
            <Calendar className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => onDateChange(e.target.value)}
              className="w-full bg-black/60 border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-xs text-white focus:border-[#E10600] focus:outline-none"
            />
          </div>
        </div>

        {/* Start Time */}
        <div>
          <label className="block text-[10px] font-heading font-bold text-gray-400 uppercase tracking-wider mb-1">
            START TIME *
          </label>
          <div className="relative">
            <Clock className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
            <select
              value={selectedTime}
              onChange={(e) => onTimeChange(e.target.value)}
              className="w-full bg-black/60 border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-xs text-white focus:border-[#E10600] focus:outline-none"
            >
              {times.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Duration Pills */}
      <div>
        <label className="block text-[10px] font-heading font-bold text-gray-400 uppercase tracking-wider mb-1">
          DURATION (HOURS)
        </label>
        <div className="grid grid-cols-4 gap-2">
          {[1, 2, 3, 5].map((h) => (
            <button
              key={h}
              type="button"
              onClick={() => onDurationChange(h)}
              className={`py-2 rounded-xl font-heading font-extrabold text-xs uppercase transition-all ${
                durationHours === h
                  ? 'bg-[#E10600] text-white shadow-[0_0_15px_rgba(225,6,0,0.4)]'
                  : 'bg-black/60 text-gray-400 hover:text-white border border-white/10'
              }`}
            >
              {h} {h === 1 ? 'Hour' : 'Hours'}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
