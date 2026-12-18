/** The documented maximum audit window, in days. */
export const MAX_RANGE_DAYS = 366;

/**
 * Validates a `from`/`to` window against the documented maximum. Returns '' when the range is
 * acceptable or not yet determinable, otherwise a message. The backend remains authoritative and
 * its `VALIDATION_FAILED` is surfaced if a range still slips through.
 */
export const validateAuditRange = (from, to) => {
  if (!from || !to) return '';
  const start = Date.parse(from);
  const end = Date.parse(to);
  if (Number.isNaN(start) || Number.isNaN(end)) return '';
  const days = Math.round((end - start) / 86400000);
  if (days < 0) return 'The "from" date must be on or before the "to" date.';
  if (days + 1 > MAX_RANGE_DAYS) return `Choose a window of ${MAX_RANGE_DAYS} days or fewer.`;
  return '';
};

/** Renders a `before`/`after` payload exactly as returned; a null/undefined value renders nothing. */
export const formatAuditPayload = (value) => {
  if (value === null || value === undefined) return null;
  if (typeof value === 'string') return value;
  try {
    return JSON.stringify(value, null, 2);
  } catch {
    return String(value);
  }
};
