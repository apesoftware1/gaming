const SAME_ORIGIN_PROXY_BASE = '/api/v1';
const ABSOLUTE_API_BASE = process.env.NEXT_PUBLIC_API_URL;

/**
 * Defaults to the same-origin proxy so the browser never issues a cross-origin
 * request. That matters because the backend's refresh cookie is SameSite=Lax
 * and host-only: over cross-site XHR it is silently dropped, which would break
 * session refresh with no visible error. An absolute base is only for the rare
 * environment where the proxy is deliberately bypassed.
 */
export const buildApiUrl = (path) => {
  const normalisedPath = path.startsWith('/') ? path : `/${path}`;
  const baseUrl = ABSOLUTE_API_BASE ? ABSOLUTE_API_BASE : SAME_ORIGIN_PROXY_BASE;
  return `${baseUrl}${normalisedPath}`;
};
