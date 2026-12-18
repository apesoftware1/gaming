import { ApiError } from '../api/ApiError';

/**
 * Backend refusals mapped to what the customer can actually do about them. Every message
 * states only what the backend reported — no invented policy, and in particular no promise
 * of a refund, because a withdrawal does not refund.
 */
export const REGISTRATION_ERROR_MESSAGES = {
  UNAUTHENTICATED: 'Please sign in to enter this tournament.',
  TOURNAMENT_NOT_FOUND: 'This tournament is no longer available.',
  TOURNAMENT_NOT_ACCEPTING_REGISTRATIONS: 'This tournament is not accepting entries right now.',
  TOURNAMENT_REGISTRATION_WINDOW_CLOSED: 'The venue’s registration window for this tournament has closed.',
  TOURNAMENT_CAPACITY_REACHED: 'Every place in this tournament has been taken.',
  TOURNAMENT_CAPACITY_BELOW_RESERVED: 'This tournament cannot take your entry at the moment.',
  TOURNAMENT_ALREADY_ENTERED: 'You already hold an entry in this tournament.',
  TOURNAMENT_REGISTRATION_SHAPE_INVALID: 'This tournament cannot take that kind of entry.',
  TOURNAMENT_TEAM_NOT_FOUND: 'That team is not one you can enter — it may not be yours any more.',
  TOURNAMENT_TEAM_FORBIDDEN: 'Only the team’s captain can enter it in a team tournament.',
  TOURNAMENT_TEAM_NOT_ACTIVE: 'That team has been disbanded and can no longer be entered.',
  TOURNAMENT_TEAM_SIZE_INVALID: 'Your team’s roster is outside the size this tournament accepts.',
  TOURNAMENT_ENTRANT_NOT_ELIGIBLE: 'This account is not eligible to enter.',
  TOURNAMENT_ENTRANT_AGE_UNKNOWN:
    'This tournament has a minimum age and your profile has no date of birth recorded.',
  TOURNAMENT_ENTRANT_UNDER_MINIMUM_AGE: 'You are below the minimum age for this tournament.',
  IDEMPOTENCY_KEY_CONFLICT: 'This entry was already submitted. Please start a new registration.',
};

export const WITHDRAWAL_ERROR_MESSAGES = {
  UNAUTHENTICATED: 'Please sign in to withdraw your entry.',
  TOURNAMENT_REGISTRATION_NOT_FOUND: 'We could not find that entry on your account.',
  TOURNAMENT_REGISTRATION_NOT_WITHDRAWABLE:
    'This tournament is being finalised, so only venue staff can change entries now.',
  TOURNAMENT_REGISTRATION_STATUS_TRANSITION_INVALID: 'This entry can no longer be withdrawn.',
  TOURNAMENT_ALREADY_ENTERED: 'This entry can no longer be withdrawn.',
  RATE_LIMITED: 'Too many attempts — please wait a moment and try again.',
};

export const CHECKOUT_ERROR_MESSAGES = {
  PAYMENT_PAYABLE_NOT_PAYABLE: 'This entry is free, so there is nothing to pay.',
  PAYMENT_PAYABLE_NOT_ELIGIBLE: 'This entry is not waiting to be paid for.',
  PAYMENT_ALREADY_SETTLED: 'This entry has already been paid.',
  PAYMENT_CURRENCY_UNSUPPORTED: 'Online payment is not available for this currency.',
  PAYMENT_PROVIDER_REJECTED: 'The payment provider refused the request — please try again later.',
  PAYMENT_PROVIDER_NOT_CONFIGURED:
    'Online payment is not configured on this deployment yet. Your entry is saved and is still holding its place — please pay at the desk.',
  PAYMENT_PROVIDER_UNAVAILABLE:
    'The payment provider is unavailable right now. Your entry is saved and is still holding its place — please try again, or pay at the desk.',
  RATE_LIMITED: 'Too many attempts — please wait a moment and try again.',
};

const RATE_LIMIT_FALLBACK = 'Too many attempts — please wait a moment and try again.';

/** Falls back to the backend's own message so no refusal is ever silently swallowed. */
export const describeTournamentError = (error, messages, fallback) => {
  if (error instanceof ApiError) {
    if (error.statusCode === 429) return messages.RATE_LIMITED ?? RATE_LIMIT_FALLBACK;
    return messages[error.code] ?? error.message;
  }
  return fallback;
};
