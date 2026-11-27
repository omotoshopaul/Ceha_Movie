const TMDB_BASE_URL = 'https://api.themoviedb.org/3';
const TMDB_IMAGE_BASE = 'https://image.tmdb.org/t/p';

export class TmdbError extends Error {
  constructor(message, { status = 0, statusMessage = '', isNetworkError = false } = {}) {
    super(message);
    this.name = 'TmdbError';
    this.status = status;
    this.statusMessage = statusMessage;
    this.isNetworkError = isNetworkError;
  }
}

export function getApiKey() {
  const raw = import.meta.env.VITE_TMDB_API_KEY;
  return typeof raw === 'string' ? raw.trim() : '';
}

export function hasValidApiKey() {
  const key = getApiKey();
  return key.length > 0 && key !== 'your_key_here';
}

export function buildTmdbUrl(endpoint, params = {}) {
  const key = getApiKey();
  const normalizedEndpoint = endpoint.startsWith('/') ? endpoint : `/${endpoint}`;
  const url = new URL(`${TMDB_BASE_URL}${normalizedEndpoint}`);
  url.searchParams.set('api_key', key);

  Object.entries(params).forEach(([paramKey, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      url.searchParams.set(paramKey, String(value));
    }
  });

  return url.toString();
}

export async function fetchJson(url, { signal } = {}) {
  let response;

  try {
    response = await fetch(url, {
      method: 'GET',
      headers: {
        Accept: 'application/json',
      },
      signal,
    });
  } catch (err) {
    if (err && err.name === 'AbortError') {
      throw err;
    }
    throw new TmdbError('You appear to be offline', {
      status: 0,
      statusMessage: 'Network request failed',
      isNetworkError: true,
    });
  }

  let payload = null;
  try {
    payload = await response.json();
  } catch {
    payload = null;
  }

  if (!response.ok) {
    const statusMessage =
      payload && typeof payload.status_message === 'string' ? payload.status_message : '';

    let message = statusMessage || 'Something went wrong while fetching movie data.';
    if (response.status === 401) {
      message = 'Invalid API key';
    } else if (response.status === 404) {
      message = 'Movie not found';
    } else if (response.status === 429) {
      message = 'Too many requests, try again shortly';
    }

    throw new TmdbError(message, {
      status: response.status,
      statusMessage,
      isNetworkError: false,
    });
  }

  return payload;
}

export function getImageUrl(path, size = 'w342') {
  if (!path || typeof path !== 'string') {
    return null;
  }
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  return `${TMDB_IMAGE_BASE}/${size}${normalizedPath}`;
}

export function getCardPosterUrl(path) {
  return getImageUrl(path, 'w342');
}

export function getPosterUrl(path) {
  return getImageUrl(path, 'w500');
}

export function getThumbnailUrl(path) {
  return getImageUrl(path, 'w185');
}

export function getProfileUrl(path) {
  return getImageUrl(path, 'w185');
}

export function getBackdropUrl(path, size = 'w1280') {
  return getImageUrl(path, size);
}

export function getTrendingUrl() {
  return buildTmdbUrl('/trending/movie/week');
}

export function getSearchUrl(query, page = 1) {
  const safePage = Math.min(500, Math.max(1, Number(page) || 1));
  return buildTmdbUrl('/search/movie', {
    query: query.trim(),
    page: safePage,
    include_adult: 'false',
  });
}

export function getMovieDetailsUrl(id) {
  return buildTmdbUrl(`/movie/${encodeURIComponent(String(id))}`, {
    append_to_response: 'credits,videos,similar',
  });
}

export function pickBestTrailer(videos) {
  const list = Array.isArray(videos?.results)
    ? videos.results
    : Array.isArray(videos)
      ? videos
      : [];

  const youtubeVideos = list.filter(
    (video) => video && video.site === 'YouTube' && typeof video.key === 'string' && video.key.trim() !== ''
  );

  if (youtubeVideos.length === 0) {
    return null;
  }

  return (
    youtubeVideos.find((v) => v.type === 'Trailer' && v.official) ||
    youtubeVideos.find((v) => v.type === 'Trailer') ||
    youtubeVideos.find((v) => v.type === 'Teaser' && v.official) ||
    youtubeVideos.find((v) => v.type === 'Teaser') ||
    null
  );
}
