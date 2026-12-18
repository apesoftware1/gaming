'use client';

import { ExternalLink, ListOrdered, Trophy } from 'lucide-react';
import { useApiResource } from '../../lib/api/useApiResource';
import { listTournaments } from '../../lib/api/tournamentsApi';
import { SectionStateMessage } from '../ui/SectionStateMessage';
import { TournamentCard } from './TournamentCard';

const HOME_TOURNAMENT_COUNT = 3;

/**
 * The home page tournament section, read live from the public listing. When the backend holds
 * no published tournaments it says so rather than falling back to mock events, and nothing on
 * a card is invented — names, fees, dates and places all come from the API.
 */
export const TournamentSection = ({ onOpenTournamentPage }) => {
  const tournaments = useApiResource(
    () => listTournaments({ page: 1, pageSize: HOME_TOURNAMENT_COUNT }),
    [],
  );

  const items = tournaments.data?.data ?? [];

  return (
    <section id="tournaments" className="py-24 bg-[#0A0A0A] relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#E10600]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#171717] border border-[#E10600]/40 text-[#E10600] text-xs font-heading font-extrabold uppercase tracking-widest">
            <Trophy className="w-3.5 h-3.5 text-yellow-400" />
            <span>LAN COMPETITIONS</span>
          </div>
          <h2 className="font-heading font-black text-3xl sm:text-4xl md:text-5xl text-white uppercase tracking-tight">
            CURRENT <span className="text-[#E10600] text-glow-red">TOURNAMENTS</span>
          </h2>
          <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
            Every tournament below is published by the venue and read live from our backend.
            Register with your account and track your entry under My Tournaments.
          </p>

          {onOpenTournamentPage && (
            <div className="pt-2">
              <button
                onClick={onOpenTournamentPage}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#171717] hover:bg-[#E10600] text-white border border-[#E10600]/40 hover:border-[#E10600] font-heading font-black text-xs uppercase tracking-widest transition-all shadow-lg hover:shadow-[0_0_25px_rgba(225,6,0,0.6)] hover:scale-105"
              >
                <ListOrdered className="w-4 h-4 text-yellow-400" />
                <span>VIEW THE FULL TOURNAMENT HUB</span>
                <ExternalLink className="w-4 h-4 ml-1" />
              </button>
            </div>
          )}
        </div>

        {tournaments.status === 'loading' && (
          <SectionStateMessage tone="loading" title="Loading tournaments" />
        )}

        {tournaments.status === 'error' && (
          <SectionStateMessage
            tone="error"
            title="Tournaments unavailable"
            message="We could not load the tournament listing right now. Please try again."
            onRetry={tournaments.reload}
          />
        )}

        {tournaments.status === 'success' && items.length === 0 && (
          <SectionStateMessage
            tone="empty"
            title="No tournaments published yet"
            message="The venue has not published any tournaments at the moment. New events appear here as soon as staff publish them."
          />
        )}

        {tournaments.status === 'success' && items.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {items.map((tournament) => (
              <TournamentCard key={tournament.id} tournament={tournament} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
