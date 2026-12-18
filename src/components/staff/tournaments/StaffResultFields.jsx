import { StaffField } from '../StaffField';
import { FIELD_INPUT_CLASSNAME, FIELD_SELECT_CLASSNAME } from '../staffStyles';

/**
 * The recorded-standing fields the backend itself returns on a result: the entry, a placement,
 * and optional score and notes. No extra field is invented, and the entry list is whatever the
 * backend reported for this tournament.
 */
export const StaffResultFields = ({ entries, values, onChange }) => (
  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
    <StaffField label="Entry">
      <select
        value={values.registrationId}
        onChange={(event) => onChange({ registrationId: event.target.value })}
        className={FIELD_SELECT_CLASSNAME}
      >
        <option value="">Select an entry</option>
        {entries.map((registration) => (
          <option key={registration.id} value={registration.id}>
            {registration.teamName ??
              registration.participantName ??
              registration.reference ??
              registration.id}
          </option>
        ))}
      </select>
    </StaffField>

    <StaffField label="Placement">
      <input
        type="number"
        value={values.placement}
        onChange={(event) => onChange({ placement: event.target.value })}
        placeholder="1"
        className={FIELD_INPUT_CLASSNAME}
      />
    </StaffField>

    <StaffField label="Score (optional)">
      <input
        value={values.score}
        onChange={(event) => onChange({ score: event.target.value })}
        className={FIELD_INPUT_CLASSNAME}
      />
    </StaffField>

    <StaffField label="Notes (optional)">
      <input
        value={values.notes}
        onChange={(event) => onChange({ notes: event.target.value })}
        className={FIELD_INPUT_CLASSNAME}
      />
    </StaffField>
  </div>
);
