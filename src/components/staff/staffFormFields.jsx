import { StaffField } from './StaffField';
import { FIELD_INPUT_CLASSNAME, FIELD_SELECT_CLASSNAME } from './staffStyles';

/**
 * Shared field builders for the staff create/edit forms, so every operational form renders the
 * same labelled controls and keeps its own file small. Each builder takes a `{ form, errors,
 * update }` context, reads and writes a single field, and never transforms the value it holds.
 */

export const textField = ({ form, errors, update }, name, label, extra = {}) => (
  <StaffField key={name} label={label} error={errors[name]} hint={extra.hint}>
    <input
      type={extra.type ?? 'text'}
      value={form[name]}
      onChange={(event) => update({ [name]: event.target.value })}
      placeholder={extra.placeholder}
      className={FIELD_INPUT_CLASSNAME}
    />
  </StaffField>
);

export const selectField = ({ form, errors, update }, name, label, options, describe) => (
  <StaffField key={name} label={label} error={errors[name]}>
    <select
      value={form[name]}
      onChange={(event) => update({ [name]: event.target.value })}
      className={FIELD_SELECT_CLASSNAME}
    >
      {options.map((value) => (
        <option key={value} value={value}>
          {describe(value)}
        </option>
      ))}
    </select>
  </StaffField>
);

export const checkboxField = ({ form, update }, name, label, text) => (
  <StaffField key={name} label={label}>
    <label className="flex items-center gap-2 rounded-xl border border-white/10 bg-[#0A0A0A] px-3 py-2 text-xs text-gray-200">
      <input
        type="checkbox"
        checked={form[name]}
        onChange={(event) => update({ [name]: event.target.checked })}
      />
      <span>{text}</span>
    </label>
  </StaffField>
);
