import { apiRequest } from './client';
import { startCheckout } from '../payments/startCheckout';

const TOURNAMENTS_PATH = '/tournaments';
const REGISTRATIONS_PATH = '/tournament-registrations';

const tournamentPath = (tournamentId) => `${TOURNAMENTS_PATH}/${encodeURIComponent(tournamentId)}`;
const registrationPath = (registrationId) =>
  `${REGISTRATIONS_PATH}/${encodeURIComponent(registrationId)}`;

const toQuery = (params) => {
  const search = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined && value !== null && value !== '') search.set(key, String(value));
  }
  return search.size > 0 ? `?${search.toString()}` : '';
};

/** Public. Only published tournaments are ever returned — drafts are never listed. */
export const listTournaments = ({ page = 1, pageSize = 12, status, type } = {}) =>
  apiRequest(`${TOURNAMENTS_PATH}${toQuery({ page, pageSize, status, type })}`);

export const getTournament = (tournamentId) => apiRequest(tournamentPath(tournamentId));

/** Public, but standings exist only for a COMPLETED tournament; otherwise the list is empty. */
export const getTournamentResults = (tournamentId, { page = 1, pageSize = 20 } = {}) =>
  apiRequest(`${tournamentPath(tournamentId)}/results${toQuery({ page, pageSize })}`);

export const listMyTournamentRegistrations = ({ page = 1, pageSize = 10, status } = {}) =>
  apiRequest(`${REGISTRATIONS_PATH}${toQuery({ page, pageSize, status })}`);

export const getTournamentRegistration = (registrationId) =>
  apiRequest(registrationPath(registrationId));

/**
 * Enters the authenticated caller, alone for an INDIVIDUAL tournament or with a team they
 * captain for a TEAM one. The backend snapshots the entry fee from the tournament, so no
 * amount is ever sent, and the required Idempotency-Key makes a retry of the same intent
 * return the same entry instead of creating a second one.
 */
export const createTournamentRegistration = ({ tournamentId, teamId, idempotencyKey }) =>
  apiRequest(REGISTRATIONS_PATH, {
    method: 'POST',
    idempotencyKey,
    body: teamId ? { tournamentId, teamId } : { tournamentId },
  });

/** Gives the entry — and the place it holds — back. A withdrawal does not refund. */
export const withdrawTournamentRegistration = ({ registrationId, reason }) =>
  apiRequest(`${registrationPath(registrationId)}/withdraw`, {
    method: 'POST',
    body: reason ? { reason } : {},
  });

/**
 * Delegates to the shared checkout helper, which already maps TOURNAMENT_REGISTRATION to
 * this resource, so the hosted-checkout call and the stored pending-payment context are
 * identical to every other payable type. Checkout never proves payment — the entry must be
 * read back from the backend afterwards.
 */
export const startRegistrationCheckout = (registrationId) =>
  startCheckout({ payableType: 'TOURNAMENT_REGISTRATION', payableId: registrationId });
