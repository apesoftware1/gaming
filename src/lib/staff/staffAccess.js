/**
 * Role and status come from the authenticated user object the backend returns and are never
 * stored on their own: the backend re-reads role and status on every request, so a role change
 * or a suspension must immediately change what the portal shows. A client check is a
 * presentation guard only — the backend stays authoritative for every staff operation.
 */
export const ALL_STAFF_ROLES = ['STAFF', 'ADMIN'];

/**
 * Explicit allowed roles per staff area, taken from the verified M7 API contract.
 * ADMIN is listed only where the backend documents STAFF **or** ADMIN. Where the contract
 * documents STAFF alone (bookings, food orders, tournaments) ADMIN is deliberately not
 * assumed to inherit it.
 */
export const ACCESS_ROLES = {
  dashboard: ['STAFF', 'ADMIN'],
  stations: ['STAFF', 'ADMIN'],
  bookings: ['STAFF'],
  foodOrders: ['STAFF'],
  tournaments: ['STAFF'],
  // M8 — Administration. `catalogue` covers categories, products, availability and stock
  // ("require STAFF or ADMIN"); `customers` covers listing/detail/suspend/reactivate (STAFF or
  // ADMIN); `teams` is STAFF-only (no ADMIN statement in the contract); `audit` is ADMIN-only.
  customers: ['STAFF', 'ADMIN'],
  catalogue: ['STAFF', 'ADMIN'],
  teams: ['STAFF'],
  audit: ['ADMIN'],
};

/**
 * Per-action role checks for operations inside an area whose area-level role is broader. A role
 * change is administrator-only, so it is gated separately from the customer listing. ADMIN is
 * only granted where the contract documents it; a STAFF account is never assumed to inherit it.
 */
export const ACTION_ROLES = {
  customerRoleChange: ['ADMIN'],
};

export const normaliseRole = (value) => String(value ?? '').toUpperCase();

export const isSuspended = (user) => normaliseRole(user?.status) === 'SUSPENDED';

export const hasAllowedRole = (user, allowedRoles) =>
  allowedRoles.includes(normaliseRole(user?.role));

/**
 * Resolves what a visitor may do on a staff area. Returns one of:
 * `loading` | `anonymous` | `suspended` | `forbidden` | `granted`.
 */
export const resolveStaffAccess = (authStatus, user, allowedRoles) => {
  if (authStatus === 'loading') return 'loading';
  if (authStatus !== 'authenticated' || !user) return 'anonymous';
  if (isSuspended(user)) return 'suspended';
  return hasAllowedRole(user, allowedRoles) ? 'granted' : 'forbidden';
};
