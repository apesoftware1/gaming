/**
 * Tournament lifecycle (verified M7 contract): DRAFT → PUBLISHED → REGISTRATION_OPEN →
 * REGISTRATION_CLOSED → IN_PROGRESS → COMPLETED. CANCELLED is reachable from any non-terminal
 * state, and COMPLETED / CANCELLED are terminal. No other lifecycle transition is offered,
 * because none is documented. A cancellation reason is optional for the backend but always
 * sent, so the record explains itself.
 */
const LIFECYCLE = {
  DRAFT: ['PUBLISHED', 'CANCELLED'],
  PUBLISHED: ['REGISTRATION_OPEN', 'CANCELLED'],
  REGISTRATION_OPEN: ['REGISTRATION_CLOSED', 'CANCELLED'],
  REGISTRATION_CLOSED: ['IN_PROGRESS', 'CANCELLED'],
  IN_PROGRESS: ['COMPLETED', 'CANCELLED'],
  COMPLETED: [],
  CANCELLED: [],
};

export const TERMINAL_TOURNAMENT_STATUSES = ['COMPLETED', 'CANCELLED'];

export const tournamentTransitionsFor = (status) =>
  LIFECYCLE[String(status ?? '').toUpperCase()] ?? [];

export const isTournamentTerminal = (status) =>
  TERMINAL_TOURNAMENT_STATUSES.includes(String(status ?? '').toUpperCase());

export const isTournamentCancellation = (nextStatus) =>
  String(nextStatus ?? '').toUpperCase() === 'CANCELLED';

/**
 * Registration decisions the backend accepts: CONFIRMED, REJECTED or CANCELLED. The current
 * decision is not offered again, because repeating it would be a no-op refusal.
 */
const REGISTRATION_DECISIONS = ['CONFIRMED', 'REJECTED', 'CANCELLED'];

export const registrationDecisionsFor = (status) => {
  const current = String(status ?? '').toUpperCase();
  return REGISTRATION_DECISIONS.filter((decision) => decision !== current);
};

export const REGISTRATION_ACTION_LABELS = {
  CONFIRMED: 'Confirm entry',
  REJECTED: 'Reject entry',
  CANCELLED: 'Cancel entry',
};
