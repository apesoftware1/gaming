import { apiRequest } from '../client';
import { toQuery, encodeId } from './staffQuery';

/**
 * Team administration (STAFF-only). These are the same teams consumed by tournament
 * registration. Staff add a member directly — there is no consent/invite step in the contract —
 * and no capacity limit is documented, so none is imposed here.
 */
const teamPath = (teamId) => `/staff/teams/${encodeId(teamId)}`;

export const listTeams = ({ page, pageSize, status, captainUserId } = {}) =>
  apiRequest(`/staff/teams${toQuery({ page, pageSize, status, captainUserId })}`);

export const getTeam = (teamId) => apiRequest(teamPath(teamId));

export const createTeam = (team) => apiRequest('/staff/teams', { method: 'POST', body: team });

export const updateTeam = (teamId, changes) =>
  apiRequest(teamPath(teamId), { method: 'PATCH', body: changes });

/** Disbanding is terminal; nothing is deleted. */
export const disbandTeam = (teamId) =>
  apiRequest(`${teamPath(teamId)}/disband`, { method: 'POST' });

export const addTeamMember = (teamId, userId) =>
  apiRequest(`${teamPath(teamId)}/members`, { method: 'POST', body: { userId } });

export const removeTeamMember = (teamId, userId) =>
  apiRequest(`${teamPath(teamId)}/members/${encodeId(userId)}`, { method: 'DELETE' });

export const transferCaptaincy = (teamId, userId) =>
  apiRequest(`${teamPath(teamId)}/transfer-captaincy`, { method: 'POST', body: { userId } });
