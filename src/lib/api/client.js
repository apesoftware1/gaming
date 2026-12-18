import { ApiError } from './ApiError';
import { buildApiUrl } from './config';
import { getAccessToken } from '../auth/tokenStore';
import { refreshSession } from '../auth/refreshSession';

/**
 * Single seam for every Game-Arena API call. Requests go to the same-origin
 * /api/v1 path, which Next.js proxies server-side, so the browser never issues
 * a cross-origin request and the refresh cookie travels with `credentials`.
 */
export const apiRequest = async (
  path,
  { method = 'GET', body, idempotencyKey, headers, retry = true } = {},
) => {
  const requestHeaders = new Headers(headers);
  requestHeaders.set('Content-Type', 'application/json');

  const accessToken = getAccessToken();
  if (accessToken) requestHeaders.set('Authorization', `Bearer ${accessToken}`);
  if (idempotencyKey) requestHeaders.set('Idempotency-Key', idempotencyKey);

  const response = await fetch(buildApiUrl(path), {
    method,
    headers: requestHeaders,
    credentials: 'include',
    body: body === undefined ? undefined : JSON.stringify(body),
  });

  if (response.status === 401 && retry && !path.startsWith('/auth/')) {
    await refreshSession();
    return apiRequest(path, { method, body, idempotencyKey, headers, retry: false });
  }

  if (response.status === 204) return null;

  const responseBody = await response.json().catch(() => undefined);
  if (!response.ok) throw new ApiError(responseBody, response.status);
  return responseBody;
};
