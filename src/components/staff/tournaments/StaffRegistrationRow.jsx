'use client';

import { changeRegistrationStatus } from '../../../lib/api/staffApi';
import {
  registrationDecisionsFor,
  REGISTRATION_ACTION_LABELS,
} from '../../../lib/staff/tournamentTransitions';
import { registrationEntryName } from '../../../lib/staff/registrationPresentation';
import { describePaymentStatus } from '../../../lib/booking/bookingStatus';
import { describeRegistrationStatus } from '../../../lib/tournament/tournamentStatus';
import { StatusBadge } from '../StatusBadge';
import { StatusAction } from '../StatusAction';

const describeDecision = (decision, registration) => {
  const name = registrationEntryName(registration);
  if (decision === 'CANCELLED') {
    return `Cancel ${name}'s entry? This is final and does not refund.`;
  }
  if (decision === 'REJECTED') return `Reject ${name}'s entry?`;
  return `Confirm ${name}'s entry?`;
};

/**
 * One tournament entry with the documented decisions. The entry's lifecycle and its payment
 * settlement are independent backend states, so they are always shown as two separate badges, and
 * each decision is a backend operation after which the caller re-reads the list.
 */
export const StaffRegistrationRow = ({ tournamentId, registration, onChanged }) => (
  <article className="space-y-3 rounded-xl border border-white/10 bg-[#171717] p-3">
    <div className="flex flex-wrap items-start justify-between gap-3">
      <div className="space-y-0.5">
        <p className="font-heading text-xs font-bold text-white">
          {registrationEntryName(registration)}
        </p>
        <p className="text-[10px] text-gray-400">{registration.reference}</p>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <StatusBadge
          value={registration.status}
          label={describeRegistrationStatus(registration.status)}
        />
        <StatusBadge
          value={registration.paymentStatus}
          label={describePaymentStatus(registration.paymentStatus)}
        />
      </div>
    </div>

    <div className="flex flex-wrap gap-2 border-t border-white/10 pt-2">
      {registrationDecisionsFor(registration.status).map((decision) => (
        <StatusAction
          key={decision}
          label={REGISTRATION_ACTION_LABELS[decision]}
          confirmLabel={REGISTRATION_ACTION_LABELS[decision]}
          description={describeDecision(decision, registration)}
          requireReason={decision === 'CANCELLED'}
          onRun={(reason) =>
            changeRegistrationStatus(tournamentId, registration.id, {
              status: decision,
              reason: decision === 'CANCELLED' ? reason : undefined,
            })
          }
          onDone={onChanged}
        />
      ))}
    </div>
  </article>
);
