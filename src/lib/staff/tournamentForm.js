export const TOURNAMENT_TYPE_OPTIONS = ['INDIVIDUAL', 'TEAM'];

// The venue is a fixed UTC+2 with no daylight saving, so a `datetime-local` value is composed
// into the offset-carrying ISO timestamp the tournament endpoints expect.
const VENUE_OFFSET = '+02:00';

const toLocalInput = (isoDateTime) =>
  isoDateTime ? String(isoDateTime).slice(0, 16) : '';

const composeVenueIso = (localValue) => (localValue ? `${localValue}:00${VENUE_OFFSET}` : '');

export const tournamentFormFrom = (tournament = {}) => ({
  name: tournament.name ?? '',
  gameTitle: tournament.gameTitle ?? '',
  type: tournament.type ?? 'INDIVIDUAL',
  startsAt: toLocalInput(tournament.startsAt),
  entryFeeMinor:
    tournament.entryFeeMinor === null || tournament.entryFeeMinor === undefined
      ? '0'
      : String(tournament.entryFeeMinor),
  capacity: tournament.capacity === null || tournament.capacity === undefined
    ? ''
    : String(tournament.capacity),
});

/**
 * Create/edit payload for the documented staff tournament endpoints, built only from fields the
 * backend itself returns on a tournament. `entryFeeMinor` is whole MINOR units (0 = free) and is
 * never derived from a major-unit price.
 */
export const buildTournamentPayload = (form) => ({
  name: form.name.trim(),
  gameTitle: form.gameTitle.trim(),
  type: form.type,
  startsAt: composeVenueIso(form.startsAt),
  entryFeeMinor: Number(form.entryFeeMinor),
  capacity: Number(form.capacity),
});

export const validateTournamentForm = (form) => {
  const errors = {};
  const fee = Number(form.entryFeeMinor);
  const capacity = Number(form.capacity);

  if (!form.name.trim()) errors.name = 'A tournament name is required.';
  if (!form.gameTitle.trim()) errors.gameTitle = 'A game title is required.';
  if (!form.startsAt) errors.startsAt = 'A start date and time is required.';
  if (!Number.isInteger(fee) || fee < 0) {
    errors.entryFeeMinor = 'Enter whole minor units — 5000 is R50.00, and 0 means free entry.';
  }
  if (!Number.isInteger(capacity) || capacity <= 0) {
    errors.capacity = 'Capacity must be a positive whole number.';
  }
  return errors;
};
