import { apiRequest } from './client';

/**
 * Every team whose roster contains the authenticated account — captaining one is not
 * required to see it. A team tournament is entered by the team's captain, so callers
 * filter this list by `captainUserId` rather than inventing their own ownership rule.
 */
export const listMyTeams = ({ page = 1, pageSize = 100, status } = {}) => {
  const params = new URLSearchParams({ page: String(page), pageSize: String(pageSize) });
  if (status) params.set('status', status);
  return apiRequest(`/teams?${params.toString()}`);
};
