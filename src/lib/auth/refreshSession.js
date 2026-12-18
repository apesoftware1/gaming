import { buildApiUrl } from '../api/config';
import { ApiError } from '../api/ApiError';
import { setAccessToken, clearAccessToken } from './tokenStore';

let inFlightRefresh = null;

/**
 * Rotates the refresh cookie and mints a new access token. Callers share one
 * in-flight promise so a burst of concurrent 401s triggers a single refresh
 * instead of a stampede (the cookie is single-use, so parallel refreshes would
 * invalidate each other). Uses raw fetch rather than apiRequest to avoid a
 * circular import.
 */
export const refreshSession = async () => {
  inFlightRefresh ??= (async () => {
    const response = await fetch(buildApiUrl('/auth/refresh'), {
      method: 'POST',
      credentials: 'include',
      headers: { 'Content-Type': 'application/json' },
    });

    if (!response.ok) {
      clearAccessToken();
      const envelope = await response.json().catch(() => undefined);
      throw new ApiError(envelope, response.status);
    }

    const session = await response.json();
    setAccessToken(session.accessToken);
    return session.user;
  })().finally(() => {
    inFlightRefresh = null;
  });

  return inFlightRefresh;
};
