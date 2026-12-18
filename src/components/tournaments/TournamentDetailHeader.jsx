import { Calendar, Clock, Coins, Users } from 'lucide-react';
import { formatVenueClock, formatVenueDay } from '../../lib/booking/bookingTime';
import { describeEntryFee } from '../../lib/tournament/entryFee';
import { describeTournamentStatus, describeTournamentType } from '../../lib/tournament/tournamentStatus';

const StatCard = ({ icon: Icon, label, value }) => (
  <div className="p-4 rounded-2xl bg-[#171717] border border-white/10 space-y-1">
    <span className="flex items-center gap-1.5 text-[10px] uppercase tracking-widest text-gray-400 font-heading font-bold">
      <Icon className="w-3.5 h-3.5 text-[#E10600]" /> {label}
    </span>
    <p className="font-heading font-bold text-sm text-white">{value}</p>
  </div>
);

const BADGE_CLASSNAME =
  'px-2.5 py-1 rounded bg-black/60 border font-heading font-extrabold text-[10px] uppercase tracking-widest';

/** The backend's own roster bounds, in the words the tournament actually declares. */
const describeRoster = (tournament) => {
  const minimum = tournament.minimumTeamSize;
  const maximum = tournament.maximumTeamSize;
  if (!minimum && !maximum) return null;
  if (minimum && maximum && minimum !== maximum) return `${minimum}–${maximum} players per team`;
  return `${minimum ?? maximum} players per team`;
};

/**
 * Everything the backend publishes about a tournament: its name, game, status, type, schedule,
 * entry fee and remaining capacity. No prize pool, broadcast or participant count is shown,
 * because the API has no field for any of them.
 */
export const TournamentDetailHeader = ({ tournament }) => {
  const roster = describeRoster(tournament);

  return (
    <header className="space-y-6">
      <div className="flex flex-wrap items-center gap-2">
        <span className={`${BADGE_CLASSNAME} border-[#E10600]/40 text-[#E10600]`}>
          {describeTournamentStatus(tournament.status)}
        </span>
        <span className={`${BADGE_CLASSNAME} border-white/10 text-gray-300`}>
          {describeTournamentType(tournament.type)}
        </span>
        <span className={`${BADGE_CLASSNAME} border-white/10 text-gray-400`}>
          {tournament.reference}
        </span>
      </div>

      <div className="space-y-2">
        <h1 className="font-heading font-black text-3xl sm:text-4xl text-white uppercase tracking-tight">
          {tournament.name}
        </h1>
        <p className="text-xs font-heading font-bold uppercase tracking-widest text-[#E10600]">
          {tournament.gameTitle}
        </p>
        {tournament.description && (
          <p className="text-sm text-gray-300 leading-relaxed max-w-3xl">{tournament.description}</p>
        )}
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <StatCard icon={Calendar} label="Starts" value={formatVenueDay(tournament.startsAt)} />
        <StatCard icon={Clock} label="Start time" value={formatVenueClock(tournament.startsAt)} />
        <StatCard
          icon={Coins}
          label="Entry fee"
          value={describeEntryFee(tournament.entryFeeMinor, tournament.currency)}
        />
        <StatCard
          icon={Users}
          label="Places left"
          value={`${tournament.placesRemaining} of ${tournament.capacity}`}
        />
      </div>

      {(roster || tournament.minimumAge) && (
        <ul className="flex flex-wrap gap-x-6 gap-y-1 text-[11px] text-gray-400">
          {roster && <li>Roster: {roster}</li>}
          {tournament.minimumAge && <li>Minimum age: {tournament.minimumAge}</li>}
        </ul>
      )}
    </header>
  );
};
