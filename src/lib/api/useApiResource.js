'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

/**
 * Runs an async fetcher and exposes one consistent shape: { data, status, error,
 * reload }. Only the newest request may commit state, so a slow earlier response can
 * never overwrite a newer one, and unmounting invalidates any request still in flight.
 * `deps` control when the hook refetches, exactly like an effect dependency list.
 */
export const useApiResource = (fetcher, deps = []) => {
  const [state, setState] = useState({ data: null, status: 'loading', error: null });
  const latestRequest = useRef(0);

  const load = useCallback(async () => {
    const requestId = latestRequest.current + 1;
    latestRequest.current = requestId;
    setState((previous) => ({ ...previous, status: 'loading', error: null }));

    try {
      const data = await fetcher();
      if (requestId !== latestRequest.current) return;
      setState({ data, status: 'success', error: null });
    } catch (error) {
      if (requestId !== latestRequest.current) return;
      setState({ data: null, status: 'error', error });
    }
  }, deps);

  useEffect(() => {
    load();
    return () => {
      latestRequest.current += 1;
    };
  }, [load]);

  return { ...state, reload: load };
};
