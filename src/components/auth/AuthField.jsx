export const FIELD_CLASS_NAME =
  'w-full bg-black/60 border border-white/10 rounded-xl px-3 py-2.5 text-sm text-white placeholder:text-gray-600 focus:border-[#E10600] focus:outline-none transition-colors';

export const AuthField = ({
  label,
  name,
  type = 'text',
  value,
  onChange,
  placeholder,
  autoComplete,
  error,
  hint,
  minLength,
  maxLength,
}) => (
  <label className="block space-y-1.5">
    <span className="block text-[10px] font-heading font-bold text-gray-400 uppercase tracking-wider">
      {label}
    </span>
    <input
      name={name}
      type={type}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      autoComplete={autoComplete}
      minLength={minLength}
      maxLength={maxLength}
      className={`${FIELD_CLASS_NAME} ${error ? 'border-[#E10600]' : ''}`}
    />
    {hint && !error && <span className="block text-[10px] text-gray-500">{hint}</span>}
    {error && <span className="block text-[10px] text-[#E10600]">{error}</span>}
  </label>
);
