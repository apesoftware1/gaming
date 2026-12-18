import { TournamentHubHeader } from './TournamentHubHeader';
import { TournamentList } from './TournamentList';

/**
 * The tournament hub: the public listing and nothing else. Brackets, live scores,
 * leaderboards and prize breakdowns were removed because the backend has no endpoint behind
 * them, so they can only ever have been fixtures. Final standings are shown on a tournament's
 * own page, where the backend supports them, and entries are managed under My Tournaments.
 */
export const TournamentPage = ({ onBackToHome }) => (
  <div className="min-h-screen bg-[#0A0A0A] text-white pt-24 pb-20 relative overflow-hidden">
    <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-[#E10600]/10 rounded-full blur-[120px] pointer-events-none" />

    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 relative z-10">
      <TournamentHubHeader onBackToHome={onBackToHome} />
      <TournamentList />
    </div>
  </div>
);
