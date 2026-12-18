const TONES = {
  positive: 'border-emerald-500/40 bg-emerald-500/15 text-emerald-400',
  warning: 'border-yellow-500/40 bg-yellow-500/15 text-yellow-400',
  danger: 'border-[#E10600]/40 bg-[#E10600]/15 text-[#E10600]',
  neutral: 'border-white/20 bg-white/10 text-gray-300',
};

const POSITIVE = ['AVAILABLE', 'CONFIRMED', 'COMPLETED', 'READY', 'PAID', 'ACTIVE', 'REGISTRATION_OPEN'];
const WARNING = [
  'PENDING',
  'IN_USE',
  'PREPARING',
  'MAINTENANCE',
  'DRAFT',
  'PUBLISHED',
  'REGISTRATION_CLOSED',
  'IN_PROGRESS',
  'UNPAID',
  'PARTIALLY_REFUNDED',
  'PENDING_PAYMENT',
];
const DANGER = ['CANCELLED', 'NO_SHOW', 'OUT_OF_SERVICE', 'REJECTED', 'SUSPENDED', 'EXPIRED'];

const normalise = (value) => String(value ?? '').toUpperCase();

/** Maps a backend status/state value to a badge tone without changing the value itself. */
export const statusTone = (value) => {
  const status = normalise(value);
  if (POSITIVE.includes(status)) return 'positive';
  if (WARNING.includes(status)) return 'warning';
  if (DANGER.includes(status)) return 'danger';
  return 'neutral';
};

/** Shows an operational state exactly as the backend reports it, only colour-coded by tone. */
export const StatusBadge = ({ value, label, tone }) => {
  if (!value && !label) return null;
  const resolvedTone = tone ?? statusTone(value);

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-heading font-extrabold uppercase tracking-widest ${TONES[resolvedTone]}`}
    >
      {label ?? value}
    </span>
  );
};
