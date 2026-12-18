/**
 * Presentation helpers for the operations dashboard. The dashboard report DTO could not be
 * re-inspected while the OpenAPI document was unreachable, so nothing about its field names is
 * assumed: entries are rendered from whatever the backend actually returns, and no statistic is
 * ever invented or defaulted to zero.
 */
const CURRENCY_CODE = /^[A-Z]{3}$/;
const MINOR_UNITS_KEY = /Minor$/;

const isPlainObject = (value) =>
  Boolean(value) && typeof value === 'object' && !Array.isArray(value);

/** 'bookingNoShowRate' → 'Booking no show rate'. */
export const humaniseKey = (key) =>
  String(key)
    .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
    .replace(/[_-]+/g, ' ')
    .trim()
    .replace(/^./, (character) => character.toUpperCase());

/** A map keyed by ISO currency code, e.g. `{ ZAR: 150000, USD: 2500 }`. Never summed together. */
export const isCurrencyMap = (value) => {
  if (!isPlainObject(value)) return false;
  const keys = Object.keys(value);
  return keys.length > 0 && keys.every((key) => CURRENCY_CODE.test(key));
};

/** True when a field name declares minor units but carries no currency of its own. */
export const isMinorUnitsKey = (key) => MINOR_UNITS_KEY.test(String(key));

/** True for fields whose value the backend expresses as a rate, e.g. `noShowRate`. */
export const isRateKey = (key) => /(Rate|Pct|Percentage)$/i.test(String(key));

/** Rates arrive either as a 0–1 fraction or as 0–100; both normalise to a percentage. */
export const toPercent = (value) => {
  const number = Number(value);
  if (!Number.isFinite(number) || number < 0) return null;
  return number <= 1 ? number * 100 : number;
};

export const formatReportScalar = (value) => {
  if (value === null || value === undefined) return null;
  if (typeof value === 'boolean') return value ? 'Yes' : 'No';
  if (typeof value === 'number') {
    if (!Number.isFinite(value)) return null;
    return Number.isInteger(value) ? value.toLocaleString('en-US') : value.toFixed(2);
  }
  if (typeof value === 'string') return value.trim() === '' ? null : value;
  return null;
};

export const isScalarValue = (value) =>
  value === null || ['string', 'number', 'boolean'].includes(typeof value);

/** Unwraps a `{ data: {...} }` envelope if the report endpoint uses one. */
export const unwrapReport = (response) => {
  if (isPlainObject(response?.data) && Object.keys(response.data).length > 0) return response.data;
  return response;
};

export const reportEntries = (report) =>
  isPlainObject(report) ? Object.entries(report) : [];

export const hasReportContent = (report) => reportEntries(report).length > 0;
