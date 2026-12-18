import { apiRequest } from './client';

const NOTIFICATIONS_PATH = '/notifications';

const toQuery = (params) => {
  const search = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined && value !== null && value !== '') search.set(key, String(value));
  }
  return search.size > 0 ? `?${search.toString()}` : '';
};

/**
 * Everything the venue has told this account, newest first: messages addressed to it and
 * broadcast announcements about tournaments it entered. The list is server-paginated.
 */
export const listNotifications = ({ page = 1, pageSize = 20 } = {}) =>
  apiRequest(`${NOTIFICATIONS_PATH}${toQuery({ page, pageSize })}`);

/**
 * Marks one of the caller's own notifications read. A broadcast announcement is one row
 * shared by every customer it concerns, so it has no per-customer read state and the backend
 * answers `409 NOTIFICATION_NOT_MARKABLE` — the UI must present it as an announcement instead.
 */
export const markNotificationAsRead = (notificationId) =>
  apiRequest(`${NOTIFICATIONS_PATH}/${encodeURIComponent(notificationId)}/read`, { method: 'POST' });

/** Marks every notification the caller owns as read and reports how many were marked. */
export const markAllNotificationsAsRead = () =>
  apiRequest(`${NOTIFICATIONS_PATH}/read-all`, { method: 'POST' });
