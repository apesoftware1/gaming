const LABEL_CLASSNAME =
  'text-[10px] font-heading font-extrabold uppercase tracking-widest text-gray-400';

/** Consistent labelled control wrapper for the staff forms, including its own error/hint slot. */
export const StaffField = ({ label, error, hint, children }) => (
  <label className="flex flex-col gap-1">
    <span className={LABEL_CLASSNAME}>{label}</span>
    {children}
    {error ? (
      <span className="text-[10px] text-[#E10600]">{error}</span>
    ) : hint ? (
      <span className="text-[10px] text-gray-500">{hint}</span>
    ) : null}
  </label>
);
