'use client';

import { changeTournamentStatus } from '../../../lib/api/staffApi';
import {
  tournamentTransitionsFor,
  isTournamentTerminal,
  isTournamentCancellation,
} from '../../../lib/staff/tournamentTransitions';
import { describeTournamentStatus } from '../../../lib/tournament/tournamentStatus';
import { StatusAction } from '../StatusAction';

const describeTransition = (next) => {
  if (next === 'CANCELLED') {
    return 'Cancelling this tournament is final and cannot be undone. A reason is recorded with the change.';
  }
  return `Move this tournament to ${describeTournamentStatus(next)}?`;
};

/**
 * The documented lifecycle transitions for the tournament's current status. COMPLETED and
 * CANCELLED are terminal, so no action is offered for them and that is stated plainly instead of
 * leaving an empty row. Each change is made by the backend, and the detail is re-read afterwards.
 */
export const StaffTournamentLifecycle = ({ tournament, onChanged }) => {
  const transitions = tournamentTransitionsFor(tournament.status);

  if (transitions.length === 0) {
    return (
      <div className="rounded-xl border border-white/10 bg-black/40 p-3 text-[11px] text-gray-400">
        {isTournamentTerminal(tournament.status)
          ? `${describeTournamentStatus(tournament.status)} is a final state — the lifecycle is closed.`
          : 'No lifecycle transition is documented for this status.'}
      </div>
    );
  }

  return (
    <div className="flex flex-wrap gap-2">
      {transitions.map((next) => (
        <StatusAction
          key={next}
          label={describeTournamentStatus(next)}
          confirmLabel={`Set ${describeTournamentStatus(next)}`}
          description={describeTransition(next)}
          requireReason={isTournamentCancellation(next)}
          onRun={(reason) =>
            changeTournamentStatus(tournament.id, {
              status: next,
              cancellationReason: isTournamentCancellation(next) ? reason : undefined,
            })
          }
          onDone={onChanged}
        />
      ))}
    </div>
  );
};
