/**
 * One recorded standing. Placement, score, notes and the entrant's name are all backend values —
 * for a team entry the snapshot name is the team's, for an individual entry it is the entrant's.
 */
export const TournamentResultRow = ({ result }) => {
  const displayName =
    result.teamName ?? result.participants?.[0]?.displayName ?? result.registrationReference;
  const hasScore = result.score !== null && result.score !== undefined;

  return (
    <article className="flex items-center gap-4 p-4 rounded-2xl bg-[#171717] border border-white/10">
      <span className="w-10 h-10 shrink-0 rounded-xl bg-black border border-white/10 flex items-center justify-center font-heading font-black text-sm text-[#E10600]">
        #{result.placement}
      </span>
      <div className="flex-1 min-w-0">
        <p className="font-heading font-bold text-sm text-white truncate">{displayName}</p>
        <p className="text-[11px] text-gray-400 truncate">
          {result.registrationReference}
          {hasScore ? ` · Score ${result.score}` : ''}
        </p>
      </div>
      {result.notes && (
        <p className="text-[11px] text-gray-400 max-w-[40%] text-right">{result.notes}</p>
      )}
    </article>
  );
};
