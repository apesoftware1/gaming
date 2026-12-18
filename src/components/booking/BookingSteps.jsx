export const BOOKING_STEPS = [
  { id: 'station', label: 'Station' },
  { id: 'time', label: 'Date & Time' },
  { id: 'review', label: 'Review' },
];

const badgeClass = (state) => {
  if (state === 'active') {
    return 'bg-[#E10600] border-[#E10600] text-white shadow-[0_0_12px_rgba(225,6,0,0.5)]';
  }
  if (state === 'done') return 'bg-[#E10600]/20 border-[#E10600] text-[#E10600]';
  return 'bg-black/40 border-white/10 text-gray-500';
};

/** Numbered progress rail for the booking wizard. Labels collapse on small screens. */
export const BookingSteps = ({ current }) => {
  const currentIndex = BOOKING_STEPS.findIndex((step) => step.id === current);

  return (
    <ol className="flex items-center gap-2">
      {BOOKING_STEPS.map((step, index) => {
        const state = index < currentIndex ? 'done' : index === currentIndex ? 'active' : 'upcoming';
        return (
          <li key={step.id} className="flex items-center gap-2">
            <span
              className={`flex items-center justify-center w-6 h-6 rounded-full border text-[10px] font-heading font-bold shrink-0 ${badgeClass(state)}`}
            >
              {index + 1}
            </span>
            <span
              className={`hidden sm:inline text-[10px] font-heading font-bold uppercase tracking-wider whitespace-nowrap ${
                state === 'upcoming' ? 'text-gray-500' : 'text-white'
              }`}
            >
              {step.label}
            </span>
            {index < BOOKING_STEPS.length - 1 && <span className="flex-1 min-w-4 h-px bg-white/10" />}
          </li>
        );
      })}
    </ol>
  );
};
