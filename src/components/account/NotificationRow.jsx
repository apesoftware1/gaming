import { Check, Loader2, Megaphone } from 'lucide-react';
import { describeNotificationCategory } from '../../lib/account/notificationTypes';

const formatTimestamp = (value) => {
  if (!value) return null;
  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime())
    ? null
    : parsed.toLocaleString(undefined, {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      });
};

/**
 * One notification, rendered only from backend data. A broadcast is a shared announcement with
 * no per-customer read state (`readAt` is always null), so it is shown as an announcement and is
 * never offered as something to mark read; a personal message shows its real unread state.
 */
export const NotificationRow = ({ notification, onMarkRead, isMarking }) => {
  const isBroadcast = notification.broadcast === true;
  const isUnread = !isBroadcast && !notification.readAt;
  const timestamp = formatTimestamp(notification.createdAt);

  return (
    <article
      className={`rounded-2xl border p-4 sm:p-5 space-y-2 ${
        isUnread ? 'bg-[#171717] border-[#E10600]/40' : 'bg-[#171717]/60 border-white/10'
      }`}
    >
      <div className="flex items-center flex-wrap gap-2">
        <span className="text-[10px] font-heading font-bold uppercase tracking-wider text-[#E10600]">
          {describeNotificationCategory(notification.type)}
        </span>
        {isBroadcast && (
          <span className="inline-flex items-center gap-1 text-[10px] font-heading font-bold uppercase tracking-wider text-yellow-300 bg-yellow-500/10 border border-yellow-500/30 rounded-full px-2 py-0.5">
            <Megaphone className="w-3 h-3" />
            Announcement
          </span>
        )}
        {isUnread && <span className="w-2 h-2 rounded-full bg-[#E10600]" aria-label="Unread" />}
        {timestamp && <span className="ml-auto text-[10px] text-gray-500">{timestamp}</span>}
      </div>

      <h3 className="font-heading font-bold text-sm text-white">{notification.title}</h3>
      <p className="text-xs sm:text-sm text-gray-400 leading-relaxed whitespace-pre-line">
        {notification.body}
      </p>

      {isUnread && (
        <button
          type="button"
          onClick={() => onMarkRead(notification.id)}
          disabled={isMarking}
          className="inline-flex items-center gap-1.5 text-[11px] font-heading font-bold uppercase tracking-wider text-gray-300 hover:text-white disabled:opacity-60 transition-colors"
        >
          {isMarking ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Check className="w-3.5 h-3.5" />}
          <span>Mark as read</span>
        </button>
      )}
    </article>
  );
};
