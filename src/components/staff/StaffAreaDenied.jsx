import { SectionStateMessage } from '../ui/SectionStateMessage';

/**
 * Shown when a signed-in staff member reaches an area their role may not operate — for example an
 * ADMIN opening the STAFF-only food-order queue. It states the restriction plainly instead of
 * rendering an empty screen that would look like there is nothing to do.
 */
export const StaffAreaDenied = ({ area }) => (
  <SectionStateMessage
    tone="error"
    title="Not available to your role"
    message={`Your account role cannot open the ${area} area of the operations portal.`}
  />
);
