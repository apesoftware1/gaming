import { apiRequest } from './client';

const PROFILE_PATH = '/customers/me';

/**
 * The authenticated caller's own profile. Carries no credential material and no password
 * digest, and is the only place the richer profile fields (phone, date of birth, gaming
 * username) are exposed — the session user is a smaller subset.
 */
export const getMyProfile = () => apiRequest(PROFILE_PATH);

/**
 * Applies only the fields present in the payload: an omitted field is left unchanged and an
 * explicit `null` clears an optional one. Read-only fields (`email`, `role`, `status`, `id`)
 * are never sent — the backend rejects unknown fields, and the response is the source of truth.
 */
export const updateMyProfile = (payload) =>
  apiRequest(PROFILE_PATH, { method: 'PATCH', body: payload });
