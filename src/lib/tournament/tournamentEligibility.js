// The backend accepts an entry only while the tournament is in REGISTRATION_OPEN. Every
// other state is a staff decision or a date the venue controls, so the UI reflects it
// instead of guessing — and a wrong guess would be refused anyway with
// TOURNAMENT_NOT_ACCEPTING_REGISTRATIONS.
const ENTRY_STATE_BY_TOURNAMENT_STATUS = {
  PUBLISHED: 'not-open-yet',
  REGISTRATION_OPEN: 'open',
  REGISTRATION_CLOSED: 'closed',
  IN_PROGRESS: 'in-progress',
  COMPLETED: 'completed',
  CANCELLED: 'cancelled',
};

// A live entry is one still holding a place. Once the tournament is being finalised only
// staff may move an entry, which the backend reports as
// TOURNAMENT_REGISTRATION_NOT_WITHDRAWABLE.
const LIVE_REGISTRATION_STATUSES = new Set(['PENDING_PAYMENT', 'CONFIRMED']);
const STAFF_ONLY_TOURNAMENT_STATUSES = new Set(['IN_PROGRESS', 'COMPLETED', 'CANCELLED']);

const normalise = (value) => String(value ?? '').toUpperCase();

export const tournamentEntryState = (tournament) => {
  const status = normalise(tournament?.status);
  const state = ENTRY_STATE_BY_TOURNAMENT_STATUS[status] ?? 'unavailable';
  if (state !== 'open') return state;
  return Number(tournament?.placesRemaining ?? 0) > 0 ? 'open' : 'full';
};

export const canWithdrawRegistration = (registration) =>
  LIVE_REGISTRATION_STATUSES.has(normalise(registration?.status)) &&
  !STAFF_ONLY_TOURNAMENT_STATUSES.has(normalise(registration?.tournamentStatus));
