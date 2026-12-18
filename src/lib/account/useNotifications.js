'use client';

import { useState } from 'react';
import { useApiResource } from '../api/useApiResource';
import {
  listNotifications,
  markAllNotificationsAsRead,
  markNotificationAsRead,
} from '../api/notificationsApi';
import { ApiError } from '../api/ApiError';
import { describeNotificationError } from './notificationErrors';

const PAGE_SIZE = 20;
const isUnauthenticated = (error) => error instanceof ApiError && error.code === 'UNAUTHENTICATED';

/**
 * Owns the feed's reads and writes: it loads the documented paginated list and keeps a mark-read
 * from changing a row until the backend has accepted it. Announcements are shared rows with no
 * per-customer read state, so they never become unread here.
 */
export const useNotifications = ({ page, onRequireAuth }) => {
  const [overrides, setOverrides] = useState({});
  const [busy, setBusy] = useState(null);
  const [message, setMessage] = useState(null);
  const resource = useApiResource(() => listNotifications({ page, pageSize: PAGE_SIZE }), [page]);

  const run = async (key, action) => {
    if (busy) return;
    setBusy(key);
    setMessage(null);
    try {
      await action();
    } catch (error) {
      if (isUnauthenticated(error)) onRequireAuth();
      else setMessage(describeNotificationError(error));
    } finally {
      setBusy(null);
    }
  };

  const markRead = (id) =>
    run(id, async () => {
      const updated = await markNotificationAsRead(id);
      setOverrides((previous) => ({ ...previous, [id]: updated }));
    });

  const markAll = () =>
    run('all', async () => {
      await markAllNotificationsAsRead();
      setOverrides({});
      resource.reload();
    });

  const items = (resource.data?.data ?? []).map((item) => overrides[item.id] ?? item);

  return { resource, items, meta: resource.data?.meta ?? {}, busy, message, markRead, markAll };
};
