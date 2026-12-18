'use client';

import { useState } from 'react';
import { CheckCheck, Loader2 } from 'lucide-react';
import { ApiError } from '../../lib/api/ApiError';
import { useNotifications } from '../../lib/account/useNotifications';
import { SectionStateMessage } from '../ui/SectionStateMessage';
import { OrderHistoryPagination } from '../order/OrderHistoryPagination';
import { AccountSignInPrompt } from './AccountSignInPrompt';
import { NotificationRow } from './NotificationRow';

const isUnauthenticated = (error) => error instanceof ApiError && error.code === 'UNAUTHENTICATED';
const TOOLBAR_BUTTON_CLASSNAME =
  'inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#171717] border border-white/10 text-gray-300 hover:text-white hover:border-[#E10600] disabled:opacity-40 disabled:hover:border-white/10 font-heading font-bold text-[11px] tracking-wider uppercase transition-colors';

/**
 * Presentation for the notification centre — the feed's reads and writes live in useNotifications.
 * Read and unread are read straight from the backend's `readAt`; a broadcast has no read state, so
 * it is never presented as unread. A 401 becomes the shared sign-in prompt.
 */
export const NotificationList = ({ onRequireAuth }) => {
  const [page, setPage] = useState(1);
  const { resource, items, meta, busy, message, markRead, markAll } = useNotifications({
    page,
    onRequireAuth,
  });

  if (resource.status === 'loading') {
    return <SectionStateMessage tone="loading" title="Loading your notifications" />;
  }

  if (resource.status === 'error') {
    if (isUnauthenticated(resource.error)) {
      return (
        <AccountSignInPrompt
          onRequireAuth={onRequireAuth}
          message="Sign in to read the messages the venue has sent to your account."
        />
      );
    }
    return (
      <SectionStateMessage
        tone="error"
        title="Notifications unavailable"
        message="We could not load your notifications right now. Please try again."
        onRetry={resource.reload}
      />
    );
  }

  if (items.length === 0) {
    return (
      <SectionStateMessage
        tone="empty"
        title="Nothing here yet"
        message="Messages about your tournaments, teams and bookings will appear here."
      />
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <button
          type="button"
          onClick={markAll}
          disabled={Boolean(busy)}
          className={TOOLBAR_BUTTON_CLASSNAME}
        >
          {busy === 'all' ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <CheckCheck className="w-3.5 h-3.5" />}
          <span>Mark all as read</span>
        </button>
      </div>

      {message && (
        <p className="text-[11px] text-[#E10600] bg-[#E10600]/10 border border-[#E10600]/30 rounded-lg px-3 py-2">
          {message}
        </p>
      )}

      <div className="space-y-3">
        {items.map((item) => (
          <NotificationRow
            key={item.id}
            notification={item}
            onMarkRead={markRead}
            isMarking={busy === item.id}
          />
        ))}
      </div>

      {(meta.totalPages ?? 1) > 1 && (
        <OrderHistoryPagination page={meta.page ?? page} totalPages={meta.totalPages} onPageChange={setPage} />
      )}
    </div>
  );
};
