'use client';

import { useAuth } from '../auth/useAuth';
import { ACCESS_ROLES, resolveStaffAccess } from './staffAccess';

/**
 * Resolves the current visitor's access to one staff area. `area` is a key of `ACCESS_ROLES`,
 * so each route/operation states the roles it allows rather than sharing one blanket check.
 * Re-evaluated whenever the authenticated user changes, so nothing is cached independently.
 */
export const useStaffAccess = (area) => {
  const { status, user } = useAuth();
  const allowedRoles = ACCESS_ROLES[area] ?? [];
  return { access: resolveStaffAccess(status, user, allowedRoles), user, allowedRoles };
};
