import React, { useState } from 'react';
import { LEADERBOARD_ENTRIES } from '../../data/mockData';
import { Trophy, Search, Flame, Award, Zap, ShieldCheck } from 'lucide-react';

export const LeaderboardTable: React.FC = () => {
  const [selectedGame, setSelectedGame] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const games = ['ALL', 'VALORANT', 'CS2', 'EA SPORTS FC 24', 'TEKKEN 8'];

  const filteredEntries = LEADERBOARD_ENTRIES.filter((entry) => {
    const matchesGame = selectedGame === 'ALL' || entry.game.toUpperCase().includes(selectedGame);
    const matchesSearch =
      entry.gamerTag.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (entry.teamOrClan && entry.teamOrClan.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesGame && matchesSearch;
  });

  return (
    <div className="space-y-6">
      {/* Top Controls & Filters */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-[#171717] p-4 rounded-2xl border border-white/10">
        {/* Game Filter Buttons */}
        <div className="flex flex-wrap items-center gap-1.5 overflow-x-auto pb-1 md:pb-0">
          {games.map((g) => (
            <button
              key={g}
              onClick={() => setSelectedGame(g)}
              className={`px-3.5 py-1.5 rounded-xl font-heading font-extrabold text-xs tracking-wider uppercase transition-all whitespace-nowrap ${
                selectedGame === g
                  ? 'bg-[#E10600] text-white shadow-[0_0_15px_rgba(225,6,0,0.5)]'
                  : 'bg-black/50 text-gray-400 hover:text-white hover:bg-white/10'
              }`}
            >
              {g}
            </button>
          ))}
        </div>

        {/* Search Input */}
        <div className="relative min-w-[240px]">
          <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search Player or Clan..."
            className="w-full bg-black/60 border border-white/15 rounded-xl pl-10 pr-4 py-2 text-xs font-heading font-semibold text-white placeholder-gray-500 focus:border-[#E10600] focus:outline-none transition-all"
          />
        </div>
      </div>

      {/* Leaderboard Table Container */}
      <div className="bg-[#171717] rounded-2xl border border-white/10 overflow-hidden shadow-2xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-black/80 border-b border-white/10 text-gray-400 font-heading font-black tracking-widest uppercase text-[11px]">
                <th className="py-4 px-4 sm:px-6">RANK</th>
                <th className="py-4 px-4 sm:px-6">PLAYER & CLAN</th>
                <th className="py-4 px-4 sm:px-6">GAME</th>
                <th className="py-4 px-4 sm:px-6 text-center">W / L</th>
                <th className="py-4 px-4 sm:px-6 text-center">POINTS</th>
                <th className="py-4 px-4 sm:px-6 text-right">CASH EARNINGS</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 font-medium text-gray-200">
              {filteredEntries.map((player) => {
                const isTop3 = player.rank <= 3;
                return (
                  <tr
                    key={player.gamerTag}
                    className={`hover:bg-white/5 transition-colors group ${
                      player.isMvp ? 'bg-[#E10600]/10 border-l-4 border-l-[#E10600]' : ''
                    }`}
                  >
                    {/* Rank Badge Column */}
                    <td className="py-4 px-4 sm:px-6 font-heading font-black text-sm">
                      <div className="flex items-center gap-2">
                        {player.rank === 1 && (
                          <div className="w-7 h-7 rounded-lg bg-yellow-500/20 border border-yellow-500/50 flex items-center justify-center text-yellow-400 font-bold shadow-[0_0_10px_rgba(234,179,8,0.3)]">
                            <Trophy className="w-4 h-4" />
                          </div>
                        )}
                        {player.rank === 2 && (
                          <div className="w-7 h-7 rounded-lg bg-slate-300/20 border border-slate-300/50 flex items-center justify-center text-slate-200 font-bold">
                            <Award className="w-4 h-4" />
                          </div>
                        )}
                        {player.rank === 3 && (
                          <div className="w-7 h-7 rounded-lg bg-amber-700/20 border border-amber-600/50 flex items-center justify-center text-amber-500 font-bold">
                            <Award className="w-4 h-4" />
                          </div>
                        )}
                        {player.rank > 3 && (
                          <span className="w-7 text-center font-bold text-gray-400">
                            #{player.rank}
                          </span>
                        )}
                      </div>
                    </td>

                    {/* Player Info Column */}
                    <td className="py-4 px-4 sm:px-6">
                      <div className="flex items-center gap-3">
                        <img
                          src={player.avatar}
                          alt={player.gamerTag}
                          className="w-10 h-10 rounded-xl object-cover border border-white/10 group-hover:border-[#E10600] transition-all"
                        />
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-heading font-black text-sm text-white group-hover:text-[#E10600] transition-colors">
                              {player.gamerTag}
                            </span>
                            {player.isMvp && (
                              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#E10600] text-white text-[9px] font-heading font-black uppercase tracking-wider shadow-[0_0_10px_rgba(225,6,0,0.5)]">
                                <Zap className="w-3 h-3 text-yellow-300" /> MVP
                              </span>
                            )}
                          </div>
                          <div className="flex items-center gap-2 text-gray-400 text-[11px] mt-0.5">
                            <span>{player.teamOrClan || 'Solo Player'}</span>
                            <span>•</span>
                            <span className="text-[#E10600] font-bold">{player.rankBadge}</span>
                          </div>
                        </div>
                      </div>
                    </td>

                    {/* Game Column */}
                    <td className="py-4 px-4 sm:px-6 font-heading font-bold text-gray-300">
                      {player.game}
                    </td>

                    {/* W/L Column */}
                    <td className="py-4 px-4 sm:px-6 text-center font-heading font-semibold">
                      <span className="text-emerald-400 font-bold">{player.wins}W</span>{' '}
                      <span className="text-gray-500">/</span>{' '}
                      <span className="text-red-400">{player.losses}L</span>
                    </td>

                    {/* Points Column */}
                    <td className="py-4 px-4 sm:px-6 text-center font-heading font-extrabold text-white text-sm">
                      {player.points.toLocaleString()} PTS
                    </td>

                    {/* Earnings Column */}
                    <td className="py-4 px-4 sm:px-6 text-right font-heading font-black text-sm text-[#E10600]">
                      {player.earnings}
                    </td>
                  </tr>
                );
              })}

              {filteredEntries.length === 0 && (
                <tr>
                  <td colSpan={6} className="py-12 text-center text-gray-500 font-heading">
                    No players found matching search criteria.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
