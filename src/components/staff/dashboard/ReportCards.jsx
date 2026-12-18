const CARD_CLASSNAME = 'rounded-2xl border border-white/10 bg-[#171717] p-4 space-y-3';
const LABEL_CLASSNAME =
  'text-[10px] font-heading font-extrabold uppercase tracking-widest text-gray-400';

/** A single reported figure. `percent` draws a meter for rate-style fields; null when the value
    is not a rate, so no meter is implied where the backend did not report one. */
export const StatCard = ({ label, value, percent }) => (
  <article className={CARD_CLASSNAME}>
    <p className={LABEL_CLASSNAME}>{label}</p>
    <p className="font-heading text-2xl font-black text-white">{value}</p>
    {percent !== null && (
      <div className="h-1.5 overflow-hidden rounded-full bg-black">
        <div
          className="h-full rounded-full bg-[#E10600]"
          style={{ width: `${Math.min(Math.max(percent, 0), 100)}%` }}
        />
      </div>
    )}
  </article>
);

/** A labelled list of reported rows. `footer` carries a caveat such as per-currency money. */
export const RowsCard = ({ label, rows, footer }) => (
  <article className={CARD_CLASSNAME}>
    <p className={LABEL_CLASSNAME}>{label}</p>
    <dl className="space-y-1.5">
      {rows.map(([rowKey, rowValue]) => (
        <div key={rowKey} className="flex items-baseline justify-between gap-4">
          <dt className="text-[11px] text-gray-400">{rowKey}</dt>
          <dd className="text-right font-heading text-xs font-bold text-white">{rowValue}</dd>
        </div>
      ))}
    </dl>
    {footer && <p className="text-[10px] text-gray-500">{footer}</p>}
  </article>
);
