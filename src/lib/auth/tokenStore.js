/**
 * The access token is memory-only by contract — it cannot be revoked, so it is
 * never persisted. A consequence is that it does not survive the full-page
 * PayFast redirect, which is why the success page calls ensureSession() before
 * it reconciles payment state.
 */
let accessToken = null;

export const getAccessToken = () => accessToken;

export const setAccessToken = (nextToken) => {
  accessToken = nextToken ?? null;
};

export const clearAccessToken = () => {
  accessToken = null;
};
