import { useMemo } from 'react';
import { useFetch } from './useFetch';
import { getTrendingUrl, hasValidApiKey } from '../utils/tmdb';

export function useTrending() {
  const url = useMemo(() => (hasValidApiKey() ? getTrendingUrl() : null), []);
  const { data, loading, error, refetch } = useFetch(url);

  const movies = useMemo(() => {
    if (!data || !Array.isArray(data.results)) {
      return [];
    }
    return data.results;
  }, [data]);

  return {
    movies,
    loading,
    error,
    refetch,
  };
}
