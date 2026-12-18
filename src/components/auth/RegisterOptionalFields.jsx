import { AuthField } from './AuthField';
import { DateField } from '../ui/DateField';

const OPTIONAL_FIELDS = [
  {
    name: 'phone',
    label: 'Phone (optional)',
    placeholder: '0712345678',
    autoComplete: 'tel',
    maxLength: 32,
    hint: 'Up to 32 characters.',
  },
  {
    name: 'dateOfBirth',
    label: 'Date of birth (optional)',
    type: 'date',
    autoComplete: 'bday',
    hint: 'Used for age-restricted tournaments.',
  },
  {
    name: 'gamingUsername',
    label: 'Gaming username (optional)',
    placeholder: 'ShadowStrikeZA',
    autoComplete: 'username',
    maxLength: 60,
    hint: '3–60 characters.',
  },
];

/**
 * The optional profile fields the registration contract accepts. They are extras layered on the
 * core credentials and are labelled optional; leaving one blank omits it from the request, so
 * registration keeps working exactly as before.
 */
export const RegisterOptionalFields = ({ values, onChange, errors }) => (
  <div className="space-y-4 pt-1">
    <p className="text-[10px] font-heading font-bold text-gray-500 uppercase tracking-wider">
      Optional profile details
    </p>
    {OPTIONAL_FIELDS.map((field) => {
      const FieldComponent = field.type === 'date' ? DateField : AuthField;
      return (
        <FieldComponent
          key={field.name}
          {...field}
          value={values[field.name]}
          onChange={onChange(field.name)}
          error={errors[field.name]?.[0]}
        />
      );
    })}
  </div>
);
