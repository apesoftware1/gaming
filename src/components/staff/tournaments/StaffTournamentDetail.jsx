'use client';

import { formatVenueDay } from '../../../lib/booking/bookingTime';
import { describeEntryFee } from '../../../lib/tournament/entryFee';
import {
  describeTournamentStatus,
  describeTournamentType,
} from '../../../lib/tournament/tournamentStatus';
import { StatusBadge } from '../StatusBadge';
import { ACTION_BUTTON_CLASSNAME } from '../staffStyles';
import { StaffTournamentLifecycle } from './StaffTournamentLifecycle';
import { StaffTournamentRegistrations } from './StaffTournamentRegistrations';
import { StaffTournamentResultForm } from './StaffTournamentResultForm';
import { StaffTournamentReport } from './StaffTournamentReport';

const Detail = ({ label, value }) => (
  <div className="flex items-baseline justify-between gap-3">
    <dt className="text-gray-400">{label}</dt>
    <dd className="font-heading font-bold text-white">{value}</dd>
  </div>
);

const SectionTitle = ({ children }) => (
  <h3 className="font-heading text-xs font-extrabold uppercase tracking-widest text-gray-400">
    {children}
  </h3>
);

/**
 * The operational panel for one tournament: its backend facts, the documented lifecycle actions,
 * its registrations and the recorded standings. Every figure is a backend value, and sections that
 * the backend has nothing for say so instead of showing invented content.
 */
export const StaffTournamentDetail = ({ tournament, onEdit, onChanged, onClose }) => (
  <section className="space-y-5 rounded-2xl border border-[#E10600]/30 bg-black/30 p-4">
    <header className="flex flex-wrap items-start justify-between gap-3">
      <div className="space-y-0.5">
        <p className="font-heading text-lg font-black text-white">{tournament.name}</p>
        <p className="text-[11px] text-gray-400">
          {tournament.gameTitle} · {describeTournamentType(tournament.type)}
        </p>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <StatusBadge
          value={tournament.status}
          label={describeTournamentStatus(tournament.status)}
        />
        <button type="button" onClick={() => onEdit(tournament)} className={ACTION_BUTTON_CLASSNAME}>
          Edit
        </button>
      </div>
    </header>

    <dl className="grid grid-cols-1 gap-x-8 gap-y-1 text-[11px] sm:grid-cols-3">
      <Detail label="Starts" value={formatVenueDay(tournament.startsAt)} />
      <Detail
        label="Entry fee"
        value={describeEntryFee(tournament.entryFeeMinor, tournament.currency)}
      />
      <Detail
        label="Places"
        value={`${tournament.placesRemaining ?? '—'} of ${tournament.capacity ?? '—'}`}
      />
    </dl>

    <div className="space-y-2">
      <SectionTitle>Lifecycle</SectionTitle>
      <StaffTournamentLifecycle tournament={tournament} onChanged={onChanged} />
    </div>

    <StaffTournamentRegistrations tournamentId={tournament.id} />

    <div className="space-y-2">
      <SectionTitle>Record a standing</SectionTitle>
      <StaffTournamentResultForm tournamentId={tournament.id} onRecorded={onChanged} />
    </div>

    <StaffTournamentReport tournamentId={tournament.id} />

    <button type="button" onClick={onClose} className={ACTION_BUTTON_CLASSNAME}>
      Close panel
    </button>
  </section>
);
