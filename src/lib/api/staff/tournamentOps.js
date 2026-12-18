import { apiRequest } from '../client';
import { toQuery, encodeId } from './staffQuery';

/**
 * Tournament administration (STAFF) — "every tournament in the venue, drafts included".
 * Lifecycle: DRAFT → PUBLISHED → REGISTRATION_OPEN → REGISTRATION_CLOSED → IN_PROGRESS →
 * COMPLETED; CANCELLED from any non-terminal state, and COMPLETED/CANCELLED are terminal.
 * No bracket-management or live-score endpoint is assumed.
 */
const tournamentPath = (tournamentId) => `/staff/tournaments/${encodeId(tournamentId)}`;

export const listStaffTournaments = ({ page, pageSize, status, type } = {}) =>
  apiRequest(`/staff/tournaments${toQuery({ page, pageSize, status, type })}`);

export const getStaffTournament = (tournamentId) => apiRequest(tournamentPath(tournamentId));

export const createTournament = (tournament) =>
  apiRequest('/staff/tournaments', { method: 'POST', body: tournament });

export const updateTournament = (tournamentId, changes) =>
  apiRequest(tournamentPath(tournamentId), { method: 'PATCH', body: changes });

export const changeTournamentStatus = (tournamentId, { status, cancellationReason } = {}) =>
  apiRequest(`${tournamentPath(tournamentId)}/status`, {
    method: 'POST',
    body: cancellationReason ? { status, cancellationReason } : { status },
  });

export const listTournamentRegistrations = (tournamentId) =>
  apiRequest(`${tournamentPath(tournamentId)}/registrations`);

export const changeRegistrationStatus = (tournamentId, registrationId, { status, reason } = {}) =>
  apiRequest(`${tournamentPath(tournamentId)}/registrations/${encodeId(registrationId)}/status`, {
    method: 'POST',
    body: reason ? { status, reason } : { status },
  });

export const listTournamentResults = (tournamentId) =>
  apiRequest(`${tournamentPath(tournamentId)}/results`);

export const createTournamentResult = (tournamentId, result) =>
  apiRequest(`${tournamentPath(tournamentId)}/results`, { method: 'POST', body: result });

export const getTournamentReport = (tournamentId) =>
  apiRequest(`${tournamentPath(tournamentId)}/report`);
