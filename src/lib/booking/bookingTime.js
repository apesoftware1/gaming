import { VENUE_TIMEZONE } from '../api/stationsApi';

// South Africa is a fixed UTC+2 with no daylight saving, so the venue offset can be
// assumed when composing the ISO timestamps the booking API expects.
const VENUE_OFFSET = '+02:00';
const VENUE_OFFSET_MINUTES = 120;
const MINUTES_PER_HOUR = 60;

const formatAsVenueIso = (instant) => {
  const venueWallClock = new Date(instant.getTime() + VENUE_OFFSET_MINUTES * 60_000);
  return `${venueWallClock.toISOString().slice(0, 19)}${VENUE_OFFSET}`;
};

/**
 * The availability slot `end` is the end of the availability interval (always one
 * slot later), NOT the end of the customer's booking. The real end is the chosen
 * start plus the selected duration, so it is computed here.
 */
export const addMinutesToVenueIso = (isoStart, minutes) =>
  formatAsVenueIso(new Date(new Date(isoStart).getTime() + minutes * 60_000));

export const minutesBetweenVenueIso = (isoStart, isoEnd) =>
  Math.round((new Date(isoEnd).getTime() - new Date(isoStart).getTime()) / 60_000);

const CLOCK_FORMATTER = new Intl.DateTimeFormat('en-GB', {
  timeZone: VENUE_TIMEZONE,
  hour: '2-digit',
  minute: '2-digit',
  hourCycle: 'h23',
});

const DAY_FORMATTER = new Intl.DateTimeFormat('en-GB', {
  timeZone: VENUE_TIMEZONE,
  weekday: 'short',
  day: '2-digit',
  month: 'short',
  year: 'numeric',
});

export const formatVenueClock = (isoDateTime) => CLOCK_FORMATTER.format(new Date(isoDateTime));

// A bare venue date would parse as UTC midnight, so it is anchored at the venue's
// midday before formatting to avoid the date shifting by a day.
const anchorVenueDate = (value) =>
  value.length === 10 ? `${value}T12:00:00${VENUE_OFFSET}` : value;

export const formatVenueDay = (value) => DAY_FORMATTER.format(new Date(anchorVenueDate(value)));

/**
 * Discrete durations the customer may choose, derived from the station's own
 * min/max booking window in whole-hour steps (with the maximum always included,
 * e.g. a 60–90 min window yields 60 and 90).
 */
export const listDurationOptions = (minBookingMinutes, maxBookingMinutes) => {
  const minimum = Number(minBookingMinutes);
  const maximum = Number(maxBookingMinutes);
  if (!Number.isFinite(minimum) || !Number.isFinite(maximum) || maximum < minimum) return [];

  const options = [];
  for (let minutes = minimum; minutes <= maximum; minutes += MINUTES_PER_HOUR) options.push(minutes);
  if (options[options.length - 1] !== maximum) options.push(maximum);
  return options;
};

export const formatDurationLabel = (minutes) => {
  const value = Number(minutes);
  if (!Number.isFinite(value)) return '';
  if (value < MINUTES_PER_HOUR) return `${value} min`;
  const hours = value / MINUTES_PER_HOUR;
  return Number.isInteger(hours) ? `${hours} ${hours === 1 ? 'hour' : 'hours'}` : `${value} min`;
};
