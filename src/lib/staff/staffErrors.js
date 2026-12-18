import { ApiError } from '../api/ApiError';

/**
 * Backend refusals for staff operations, mapped by `error.code` — never by message. Any code
 * that is not listed falls back to the backend's own message so nothing is silently swallowed.
 */
const MESSAGES = {
  UNAUTHENTICATED: 'Your session has ended. Please sign in again.',
  FORBIDDEN: 'Your account is not permitted to perform this operation.',
  NOT_FOUND: 'That record could not be found.',
  VALIDATION_FAILED: 'Please correct the highlighted fields and try again.',
  BOOKING_NOT_FOUND: 'That booking could not be found.',
  BOOKING_STATUS_TRANSITION_INVALID: 'This booking cannot move to that status from its current one.',
  BOOKING_STATUS_UNCHANGED: 'This booking already has that status.',
  FOOD_ORDER_NOT_FOUND: 'That order could not be found.',
  FOOD_ORDER_STATUS_TRANSITION_INVALID:
    'This order cannot move to that status from its current one.',
  INSUFFICIENT_STOCK: 'There is not enough stock to complete that change.',
  PRODUCT_NOT_FOUND: 'One of the products on this order is no longer on the menu.',
  STATION_NOT_FOUND: 'That station could not be found.',
  RATE_LIMITED: 'Too many attempts — please wait a moment and try again.',
  TOURNAMENT_NOT_FOUND: 'That tournament could not be found.',
  TOURNAMENT_STATUS_TRANSITION_INVALID:
    'This tournament cannot move to that status from its current one.',
  TOURNAMENT_REGISTRATION_NOT_FOUND: 'That registration could not be found.',
  TOURNAMENT_REGISTRATION_STATUS_TRANSITION_INVALID:
    'This registration cannot move to that status.',
  // M8 — customer administration
  USER_NOT_FOUND: 'That customer could not be found.',
  USER_NOT_A_CUSTOMER: 'That record does not belong to a customer account.',
  USER_SELF_ROLE_CHANGE: 'You cannot change your own role.',
  USER_ROLE_UNCHANGED: 'That account already has this role.',
  USER_ALREADY_SUSPENDED: 'That account is already suspended.',
  USER_NOT_SUSPENDED: 'That account is not currently suspended.',
  // M8 — catalogue and inventory
  PRODUCT_CATEGORY_NOT_FOUND: 'That category could not be found.',
  PRODUCT_CATEGORY_NAME_ALREADY_EXISTS: 'A category with that name already exists.',
  PRODUCT_CATEGORY_IN_USE: 'This category still contains products and cannot be deleted.',
  INVENTORY_NOT_MANAGED: 'This product does not track inventory, so stock cannot be adjusted.',
  // M8 — team administration
  TEAM_NOT_FOUND: 'That team could not be found.',
  TEAM_NAME_TAKEN: 'That captain already has a team with this name.',
  TEAM_USER_NOT_FOUND: 'That user could not be found.',
  TEAM_USER_NOT_ELIGIBLE: 'A suspended account cannot captain a team.',
  TEAM_NOT_ACTIVE: 'This team is disbanded and can no longer be changed.',
  TEAM_MEMBER_ALREADY_EXISTS: 'That user is already a member of this team.',
  TEAM_MEMBER_NOT_FOUND: 'That user is not a member of this team.',
  TEAM_CAPTAIN_MUST_TRANSFER: 'The captain cannot be removed — transfer captaincy first.',
  TEAM_CAPTAIN_MUST_BE_MEMBER: 'The new captain must already be a member of this team.',
  TEAM_CAPTAIN_UNCHANGED: 'That member is already the captain.',
};

export const describeStaffError = (error, fallback = 'The operation could not be completed.') => {
  if (!(error instanceof ApiError)) return fallback;
  if (error.statusCode === 429) return MESSAGES.RATE_LIMITED;
  return MESSAGES[error.code] ?? error.message ?? fallback;
};

export const isUnauthenticatedError = (error) =>
  error instanceof ApiError && (error.statusCode === 401 || error.code === 'UNAUTHENTICATED');

export const isForbiddenError = (error) =>
  error instanceof ApiError && (error.statusCode === 403 || error.code === 'FORBIDDEN');

export const isRateLimitedError = (error) =>
  error instanceof ApiError && (error.statusCode === 429 || error.code === 'RATE_LIMITED');
