import { useCallback, useEffect, useRef, useState } from 'react';
import { fetchJson, hasValidApiKey } from '../utils/tmdb';

export function useFetch(url) {
  const [state, setState] = useState({
    data: null,
    loading: Boolean(url && hasValidApiKey()),
    error: null,
  });
  const [reloadToken, setReloadToken] = useState(0);
  const requestIdRef = useRef(0);

  const refetch = useCallback(() => {
    setReloadToken((prev) => prev + 1);
  }, []);

  useEffect(() => {
    if (!url || !hasValidApiKey()) {
      setState({ data: null, loading: false, error: null });
      return undefined;
    }

    const controller = new AbortController();
    const currentRequestId = requestIdRef.current + 1;
    requestIdRef.current = currentRequestId;

    setState((prev) => ({
      data: prev.data,
      loading: true,
      error: null,
    }));

    let active = true;

    async function load() {
      try {
        const result = await fetchJson(url, { signal: controller.signal });
        if (!active || requestIdRef.current !== currentRequestId) {
          return;
        }
        setState({
          data: result,
          loading: false,
          error: null,
        });
      } catch (err) {
        if (err && err.name === 'AbortError') {
          return;
        }
        if (!active || requestIdRef.current !== currentRequestId) {
          return;
        }
        setState({
          data: null,
          loading: false,
          error: err,
        });
      }
    }

    load();

    return () => {
      active = false;
      controller.abort();
    };
  }, [url, reloadToken]);

  return {
    data: state.data,
    loading: state.loading,
    error: state.error,
    refetch,
  };
}
