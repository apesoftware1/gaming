/**
 * Backend timestamps are ISO 8601 UTC strings. They are rendered in the viewer's locale, and an
 * unparseable or missing value renders nothing rather than "Invalid Date" — the same convention
 * already used for notifications.
 */
const toDate = (value) => {
  if (!value) return null;
  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime()) ? null : parsed;
};

export const formatDateTime = (value) =>
  toDate(value)?.toLocaleString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }) ?? null;

export const formatDate = (value) =>
  toDate(value)?.toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }) ?? null;
