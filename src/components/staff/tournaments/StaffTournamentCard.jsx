import { formatVenueDay } from '../../../lib/booking/bookingTime';
import { describeEntryFee } from '../../../lib/tournament/entryFee';
import {
  describeTournamentStatus,
  describeTournamentType,
} from '../../../lib/tournament/tournamentStatus';
import { StatusBadge } from '../StatusBadge';
import { ACTION_BUTTON_CLASSNAME } from '../staffStyles';

/** One tournament in the staff listing. Drafts are included, since staff see the whole venue. */
export const StaffTournamentCard = ({ tournament, isSelected, onManage }) => (
  <article
    className={`space-y-3 rounded-2xl border p-4 ${
      isSelected ? 'border-[#E10600] bg-[#E10600]/5' : 'border-white/10 bg-[#171717]'
    }`}
  >
    <header className="flex flex-wrap items-start justify-between gap-3">
      <div className="space-y-0.5">
        <p className="font-heading text-sm font-black text-white">{tournament.name}</p>
        <p className="text-[11px] text-gray-400">
          {tournament.gameTitle} · {describeTournamentType(tournament.type)}
        </p>
      </div>
      <StatusBadge
        value={tournament.status}
        label={describeTournamentStatus(tournament.status)}
      />
    </header>

    <dl className="grid grid-cols-1 gap-x-8 gap-y-1 text-[11px] sm:grid-cols-3">
      <div className="flex items-baseline justify-between gap-3">
        <dt className="text-gray-400">Starts</dt>
        <dd className="font-heading font-bold text-white">{formatVenueDay(tournament.startsAt)}</dd>
      </div>
      <div className="flex items-baseline justify-between gap-3">
        <dt className="text-gray-400">Entry fee</dt>
        <dd className="font-heading font-bold text-white">
          {describeEntryFee(tournament.entryFeeMinor, tournament.currency)}
        </dd>
      </div>
      <div className="flex items-baseline justify-between gap-3">
        <dt className="text-gray-400">Places left</dt>
        <dd className="font-heading font-bold text-white">
          {tournament.placesRemaining ?? '—'} of {tournament.capacity ?? '—'}
        </dd>
      </div>
    </dl>

    <div className="border-t border-white/10 pt-3">
      <button type="button" onClick={() => onManage(tournament.id)} className={ACTION_BUTTON_CLASSNAME}>
        {isSelected ? 'Close' : 'Manage'}
      </button>
    </div>
  </article>
);
