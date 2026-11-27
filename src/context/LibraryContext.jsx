import { createContext, useCallback, useContext, useMemo } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { toMinimalMovie } from '../utils/format';

export const FAVOURITES_STORAGE_KEY = 'movieapp.favourites';
export const WATCHLIST_STORAGE_KEY = 'movieapp.watchlist';

const EMPTY_LIST = [];

function sanitizeMovieList(value) {
  if (!Array.isArray(value)) {
    return [];
  }
  const seen = new Set();
  const clean = [];
  for (const item of value) {
    const normalized = toMinimalMovie(item);
    if (normalized && !seen.has(normalized.id)) {
      seen.add(normalized.id);
      clean.push(normalized);
    }
  }
  return clean;
}

function toggleInList(list, movie) {
  const normalized = toMinimalMovie(movie);
  if (!normalized) {
    return list;
  }
  const exists = list.some((item) => item.id === normalized.id);
  if (exists) {
    return list.filter((item) => item.id !== normalized.id);
  }
  return [normalized, ...list];
}

const LibraryContext = createContext(null);

export function LibraryProvider({ children }) {
  const [favourites, setFavourites] = useLocalStorage(
    FAVOURITES_STORAGE_KEY,
    EMPTY_LIST,
    sanitizeMovieList
  );

  const [watchlist, setWatchlist] = useLocalStorage(
    WATCHLIST_STORAGE_KEY,
    EMPTY_LIST,
    sanitizeMovieList
  );

  const favouriteIds = useMemo(
    () => new Set(favourites.map((item) => item.id)),
    [favourites]
  );

  const watchlistIds = useMemo(
    () => new Set(watchlist.map((item) => item.id)),
    [watchlist]
  );

  const toggleFavourite = useCallback(
    (movie) => {
      setFavourites((prev) => toggleInList(prev, movie));
    },
    [setFavourites]
  );

  const toggleWatchlist = useCallback(
    (movie) => {
      setWatchlist((prev) => toggleInList(prev, movie));
    },
    [setWatchlist]
  );

  const isFavourite = useCallback(
    (id) => favouriteIds.has(Number(id)),
    [favouriteIds]
  );

  const isInWatchlist = useCallback(
    (id) => watchlistIds.has(Number(id)),
    [watchlistIds]
  );

  const clearFavourites = useCallback(() => {
    setFavourites([]);
  }, [setFavourites]);

  const clearWatchlist = useCallback(() => {
    setWatchlist([]);
  }, [setWatchlist]);

  const value = useMemo(
    () => ({
      favourites,
      watchlist,
      toggleFavourite,
      toggleWatchlist,
      isFavourite,
      isInWatchlist,
      clearFavourites,
      clearWatchlist,
    }),
    [
      favourites,
      watchlist,
      toggleFavourite,
      toggleWatchlist,
      isFavourite,
      isInWatchlist,
      clearFavourites,
      clearWatchlist,
    ]
  );

  return <LibraryContext.Provider value={value}>{children}</LibraryContext.Provider>;
}

export function useLibrary() {
  const context = useContext(LibraryContext);
  if (!context) {
    throw new Error('useLibrary must be used within a LibraryProvider');
  }
  return context;
}
