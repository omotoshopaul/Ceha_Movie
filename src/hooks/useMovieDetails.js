import { useMemo } from 'react';
import { useFetch } from './useFetch';
import { getMovieDetailsUrl, hasValidApiKey } from '../utils/tmdb';

export function isValidMovieId(id) {
  return typeof id === 'string' && /^\d+$/.test(id) && Number(id) > 0;
}

export function useMovieDetails(id) {
  const validId = isValidMovieId(id);

  const url = useMemo(() => {
    if (!validId || !hasValidApiKey()) {
      return null;
    }
    return getMovieDetailsUrl(id);
  }, [id, validId]);

  const { data, loading, error, refetch } = useFetch(url);

  return {
    movie: validId ? data : null,
    isInvalidId: !validId,
    loading: validId ? loading : false,
    error: validId ? error : null,
    refetch,
  };
}
