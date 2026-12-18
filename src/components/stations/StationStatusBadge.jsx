// Backend status values are UPPERCASE and come straight from the API, so they must
// never be assumed to be lowercase. An unrecognised status falls back to a neutral
// badge rather than rendering nothing, so a new backend value stays visible.
const STATUS_STYLES = {
  AVAILABLE: {
    wrapper: 'bg-emerald-500/20 border-emerald-500/40 text-emerald-400',
    dot: 'bg-emerald-400 animate-ping',
    label: 'AVAILABLE',
  },
  MAINTENANCE: {
    wrapper: 'bg-amber-500/20 border-amber-500/40 text-amber-400',
    dot: 'bg-amber-400',
    label: 'MAINTENANCE',
  },
};

const FALLBACK_STYLE = {
  wrapper: 'bg-white/10 border-white/20 text-gray-300',
  dot: 'bg-gray-400',
  label: 'STATUS UNKNOWN',
};

export const StationStatusBadge = ({ status }) => {
  const statusStyle = STATUS_STYLES[status] ?? (status ? FALLBACK_STYLE : null);

  if (!statusStyle) return null;

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-xs font-bold ${statusStyle.wrapper}`}
    >
      <span className={`w-2 h-2 rounded-full ${statusStyle.dot}`} />
      {statusStyle.label}
    </span>
  );
};
