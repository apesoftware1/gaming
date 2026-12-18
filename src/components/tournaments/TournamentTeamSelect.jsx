'use client';

import { useApiResource } from '../../lib/api/useApiResource';
import { listMyTeams } from '../../lib/api/teamsApi';
import { useAuth } from '../../lib/auth/useAuth';

const SELECT_CLASSNAME =
  'w-full px-3 py-2.5 rounded-xl bg-black/60 border border-white/10 text-gray-200 text-xs focus:border-[#E10600] outline-none transition-colors disabled:opacity-50';

/**
 * A team tournament is entered by the team's captain, and the backend refuses any other team
 * with TOURNAMENT_TEAM_FORBIDDEN. The teams endpoint returns every roster the account belongs
 * to, so the list is narrowed by the team's own `captainUserId` — a documented field, not a
 * guess about who may enter.
 */
export const TournamentTeamSelect = ({ value, onChange }) => {
  const { user } = useAuth();
  const teams = useApiResource(() => listMyTeams({ status: 'ACTIVE' }), []);
  const captainTeams = (teams.data?.data ?? []).filter((team) => team.captainUserId === user?.id);

  return (
    <div className="space-y-2">
      <label
        htmlFor="tournament-team"
        className="block text-[10px] uppercase tracking-widest text-gray-400 font-heading font-bold"
      >
        Team to enter
      </label>
      <select
        id="tournament-team"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        disabled={teams.status !== 'success' || captainTeams.length === 0}
        className={SELECT_CLASSNAME}
      >
        <option value="">
          {teams.status === 'loading' ? 'Loading your teams…' : 'Select one of your teams'}
        </option>
        {captainTeams.map((team) => (
          <option key={team.id} value={team.id}>
            {team.name}
          </option>
        ))}
      </select>
      {teams.status === 'error' && (
        <p className="text-[11px] text-[#E10600]">We could not load your teams. Please try again.</p>
      )}
      {teams.status === 'success' && captainTeams.length === 0 && (
        <p className="text-[11px] text-gray-400 leading-relaxed">
          You do not captain an active team yet. A team tournament is entered by its captain, so
          there is no team you can submit for this tournament.
        </p>
      )}
    </div>
  );
};
