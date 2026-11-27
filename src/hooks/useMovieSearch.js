import { useMemo } from 'react';
import { useFetch } from './useFetch';
import { getSearchUrl, hasValidApiKey } from '../utils/tmdb';
import { clampPage } from '../utils/format';

export function useMovieSearch(query, page = 1) {
  const trimmedQuery = typeof query === 'string' ? query.trim() : '';
  const safePage = clampPage(page, 500);

  const url = useMemo(() => {
    if (!trimmedQuery || !hasValidApiKey()) {
      return null;
    }
    return getSearchUrl(trimmedQuery, safePage);
  }, [trimmedQuery, safePage]);

  const { data, loading, error, refetch } = useFetch(url);

  const results = useMemo(() => {
    if (!trimmedQuery || !data || !Array.isArray(data.results)) {
      return [];
    }
    return data.results;
  }, [trimmedQuery, data]);

  const totalResults = trimmedQuery && data && typeof data.total_results === 'number'
    ? data.total_results
    : 0;

  const totalPages = trimmedQuery && data && typeof data.total_pages === 'number'
    ? Math.min(500, Math.max(0, data.total_pages))
    : 0;

  return {
    results,
    totalResults,
    totalPages,
    page: safePage,
    loading,
    error,
    refetch,
  };
}
