import { ENTRY_NOTICES } from '../../lib/tournament/entryNotices';
import { ENTRY_SECTION_CLASSNAME } from './tournamentEntryStyles';

/**
 * Explains, in the backend's own terms, why this tournament cannot take an entry right now. The
 * venue moves a tournament's status, so the reason is stated rather than guessed at, and no date,
 * policy or promise is invented to fill the gap.
 */
export const TournamentEntryNotice = ({ entryState }) => {
  const notice = ENTRY_NOTICES[entryState] ?? ENTRY_NOTICES.unavailable;

  return (
    <div className={ENTRY_SECTION_CLASSNAME}>
      <h2 className="font-heading font-extrabold text-xs text-white uppercase tracking-widest">
        {notice.title}
      </h2>
      <p className="text-[11px] text-gray-400 leading-relaxed">{notice.message}</p>
    </div>
  );
};
