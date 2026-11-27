export function getReleaseYear(releaseDate) {
  if (!releaseDate || typeof releaseDate !== 'string') {
    return null;
  }
  const match = releaseDate.match(/^(\d{4})/);
  return match ? match[1] : null;
}

export function formatReleaseDate(releaseDate) {
  if (!releaseDate || typeof releaseDate !== 'string') {
    return 'Unknown';
  }
  const parts = releaseDate.split('-').map(Number);
  if (parts.length !== 3 || parts.some((n) => Number.isNaN(n))) {
    return releaseDate;
  }
  const date = new Date(Date.UTC(parts[0], parts[1] - 1, parts[2]));
  if (Number.isNaN(date.getTime())) {
    return releaseDate;
  }
  return new Intl.DateTimeFormat('en-US', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(date);
}

export function formatRuntime(minutes) {
  if (typeof minutes !== 'number' || !Number.isFinite(minutes) || minutes <= 0) {
    return null;
  }
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  if (hours === 0) {
    return `${mins}m`;
  }
  if (mins === 0) {
    return `${hours}h`;
  }
  return `${hours}h ${mins}m`;
}

export function formatRating(voteAverage) {
  if (typeof voteAverage !== 'number' || !Number.isFinite(voteAverage) || voteAverage <= 0) {
    return null;
  }
  return voteAverage.toFixed(1);
}

export function formatVoteCount(voteCount) {
  if (typeof voteCount !== 'number' || !Number.isFinite(voteCount) || voteCount < 0) {
    return '0';
  }
  return new Intl.NumberFormat('en-US').format(Math.round(voteCount));
}

let languageNames = null;
try {
  if (typeof Intl !== 'undefined' && typeof Intl.DisplayNames === 'function') {
    languageNames = new Intl.DisplayNames(['en'], { type: 'language' });
  }
} catch {
  languageNames = null;
}

export function formatLanguage(code) {
  if (!code || typeof code !== 'string') {
    return 'Unknown';
  }
  try {
    const label = languageNames ? languageNames.of(code) : null;
    if (label) {
      return label;
    }
  } catch {
    // Fallback to uppercased ISO code
  }
  return code.toUpperCase();
}

export function getInitials(name) {
  if (!name || typeof name !== 'string') {
    return '?';
  }
  const words = name.trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) {
    return '?';
  }
  if (words.length === 1) {
    return words[0].slice(0, 2).toUpperCase();
  }
  return `${words[0][0]}${words[words.length - 1][0]}`.toUpperCase();
}

export function toMinimalMovie(movie) {
  if (!movie || typeof movie !== 'object') {
    return null;
  }
  const id = Number(movie.id);
  if (!Number.isInteger(id) || id <= 0) {
    return null;
  }
  const title = typeof movie.title === 'string' && movie.title.trim() ? movie.title.trim() : null;
  if (!title) {
    return null;
  }
  return {
    id,
    title,
    poster_path: typeof movie.poster_path === 'string' ? movie.poster_path : null,
    release_date: typeof movie.release_date === 'string' ? movie.release_date : '',
    vote_average:
      typeof movie.vote_average === 'number' && Number.isFinite(movie.vote_average)
        ? movie.vote_average
        : 0,
  };
}

export function clampPage(value, maxPage = 500) {
  const parsed = Number.parseInt(String(value || '1'), 10);
  if (!Number.isFinite(parsed) || parsed < 1) {
    return 1;
  }
  return Math.min(maxPage, parsed);
}
