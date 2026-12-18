/** Shared query helpers for the staff API. Empty/undefined filters are dropped so a cleared
    filter is simply absent from the request rather than sent as an empty value. */
export const toQuery = (params = {}) => {
  const search = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined && value !== null && value !== '') search.set(key, String(value));
  }
  return search.size > 0 ? `?${search.toString()}` : '';
};

export const encodeId = (value) => encodeURIComponent(value);
