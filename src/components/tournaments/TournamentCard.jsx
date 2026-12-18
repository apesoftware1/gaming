import Link from 'next/link';
import { Calendar, ChevronRight, Coins, Users } from 'lucide-react';
import { formatVenueDay } from '../../lib/booking/bookingTime';
import { describeEntryFee } from '../../lib/tournament/entryFee';
import { describeTournamentStatus, describeTournamentType } from '../../lib/tournament/tournamentStatus';
import { TournamentCardMedia } from './TournamentCardMedia';

const DetailRow = ({ icon: Icon, label, value }) => (
  <div className="flex items-center justify-between gap-4 border-b border-white/5 pb-2">
    <span className="flex items-center gap-1.5 text-[11px] text-gray-400">
      <Icon className="w-3.5 h-3.5 text-[#E10600]" /> {label}
    </span>
    <span className="font-heading font-bold text-xs text-white text-right">{value}</span>
  </div>
);

/**
 * One tournament from the public listing. Every value is a backend field — name, game,
 * type, status, start date, the fee the backend set, and the capacity it reports — and no
 * prize pool, participant count or artwork is invented.
 */
export const TournamentCard = ({ tournament }) => (
  <article className="group bg-[#171717] rounded-2xl border border-white/10 hover:border-[#E10600] overflow-hidden transition-all duration-300 flex flex-col">
    <TournamentCardMedia gameTitle={tournament.gameTitle} />

    <div className="p-5 flex-1 flex flex-col justify-between gap-4">
      <div className="space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="px-2.5 py-1 rounded bg-black/60 border border-[#E10600]/40 font-heading font-extrabold text-[10px] text-[#E10600] uppercase tracking-widest">
            {describeTournamentStatus(tournament.status)}
          </span>
          <span className="px-2.5 py-1 rounded bg-black/60 border border-white/10 font-heading font-extrabold text-[10px] text-gray-300 uppercase tracking-widest">
            {describeTournamentType(tournament.type)}
          </span>
        </div>

        <h3 className="font-heading font-black text-lg text-white uppercase tracking-wide">
          {tournament.name}
        </h3>

        <div className="space-y-2 pt-1">
          <DetailRow icon={Calendar} label="Starts" value={formatVenueDay(tournament.startsAt)} />
          <DetailRow
            icon={Coins}
            label="Entry fee"
            value={describeEntryFee(tournament.entryFeeMinor, tournament.currency)}
          />
          <DetailRow
            icon={Users}
            label="Places left"
            value={`${tournament.placesRemaining} of ${tournament.capacity}`}
          />
        </div>
      </div>

      <Link
        href={`/tournaments/${tournament.id}`}
        className="w-full py-3 rounded-xl bg-[#E10600] hover:bg-red-700 text-white font-heading font-extrabold text-xs tracking-widest uppercase transition-all flex items-center justify-center gap-2"
      >
        <span>VIEW &amp; REGISTER</span>
        <ChevronRight className="w-4 h-4" />
      </Link>
    </div>
  </article>
);
