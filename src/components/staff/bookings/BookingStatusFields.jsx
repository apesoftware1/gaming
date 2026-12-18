import { BOOKING_ACTION_LABELS } from '../../../lib/staff/bookingTransitions';
import { FIELD_INPUT_CLASSNAME, FIELD_SELECT_CLASSNAME } from '../staffStyles';

const LABEL_CLASSNAME =
  'text-[10px] font-heading font-extrabold uppercase tracking-widest text-gray-400';

const TARGET_STATUSES = Object.keys(BOOKING_ACTION_LABELS);

/** The identifying fields of a booking status change, so the console itself stays small. */
export const BookingStatusFields = ({ values, needsReason, onChange }) => (
  <>
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
      <label className="flex flex-col gap-1">
        <span className={LABEL_CLASSNAME}>Booking id or reference</span>
        <input
          value={values.bookingId}
          onChange={(event) => onChange({ bookingId: event.target.value })}
          placeholder="e.g. BK-1042"
          className={FIELD_INPUT_CLASSNAME}
        />
      </label>

      <label className="flex flex-col gap-1">
        <span className={LABEL_CLASSNAME}>New status</span>
        <select
          value={values.nextStatus}
          onChange={(event) => onChange({ nextStatus: event.target.value })}
          className={FIELD_SELECT_CLASSNAME}
        >
          {TARGET_STATUSES.map((value) => (
            <option key={value} value={value}>
              {BOOKING_ACTION_LABELS[value]}
            </option>
          ))}
        </select>
      </label>
    </div>

    {needsReason && (
      <label className="flex flex-col gap-1">
        <span className={LABEL_CLASSNAME}>Cancellation reason (required)</span>
        <input
          value={values.reason}
          onChange={(event) => onChange({ reason: event.target.value })}
          placeholder="Why is this booking being cancelled?"
          className={FIELD_INPUT_CLASSNAME}
        />
      </label>
    )}
  </>
);
