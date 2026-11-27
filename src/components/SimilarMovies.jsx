import { Link } from 'react-router-dom';
import { formatRating, getReleaseYear } from '../utils/format';
import { getCardPosterUrl, getThumbnailUrl } from '../utils/tmdb';
import { StarIcon } from './Icons';
import { ImageWithFallback } from './ImageWithFallback';

export function SimilarMovies({ movies = [], layout = 'panel' }) {
  const list = Array.isArray(movies) ? movies.slice(0, 10) : [];

  if (list.length === 0) {
    return null;
  }

  if (layout === 'row') {
    return (
      <section aria-label="Similar Movies" className="mt-8 lg:hidden">
        <h2 className="mb-4 text-lg font-extrabold tracking-tight text-white">
          Similar Movies
        </h2>
        <div className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-3.5 overflow-x-auto px-4 pb-2">
          {list.map((movie) => {
            const posterUrl = getCardPosterUrl(movie.poster_path);
            const year = getReleaseYear(movie.release_date);
            const rating = formatRating(movie.vote_average);

            return (
              <Link
                key={movie.id}
                to={`/movie/${movie.id}`}
                className="group w-[136px] shrink-0 snap-start"
              >
                <div className="relative aspect-[2/3] w-full overflow-hidden rounded-3xl border border-white/10 bg-[#141414]">
                  <ImageWithFallback
                    src={posterUrl}
                    alt={movie.title ? `${movie.title} poster` : 'Movie poster'}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                  />
                  {rating ? (
                    <span className="pointer-events-none absolute bottom-2 left-2 inline-flex items-center gap-1 rounded-full border border-white/15 bg-black/65 px-2 py-0.5 text-[11px] font-semibold tabular-nums text-white backdrop-blur-md">
                      <StarIcon className="h-3 w-3 text-white" filled />
                      <span>{rating}</span>
                    </span>
                  ) : null}
                </div>
                <p className="mt-2 line-clamp-2 break-words text-xs font-bold leading-snug text-[#f5f5f5] group-hover:text-white">
                  {movie.title}
                </p>
                <p className="mt-0.5 text-[11px] tabular-nums text-[#8f8f8f]">
                  {year || 'TBA'}
                </p>
              </Link>
            );
          })}
        </div>
      </section>
    );
  }

  return (
    <aside
      aria-label="Similar Movies"
      className="hidden lg:sticky lg:top-5 lg:flex lg:max-h-[calc(100dvh-2.5rem)] lg:flex-col lg:overflow-hidden lg:rounded-[32px] lg:border lg:border-white/10 lg:bg-white/5 lg:shadow-2xl lg:backdrop-blur-xl"
    >
      <div className="border-b border-white/10 px-6 py-5">
        <h2 className="text-base font-extrabold tracking-tight text-white">
          Similar Movies
        </h2>
      </div>

      <div className="dark-scrollbar flex-1 space-y-2 overflow-y-auto p-4">
        {list.map((movie) => {
          const thumbUrl = getThumbnailUrl(movie.poster_path);
          const year = getReleaseYear(movie.release_date);
          const rating = formatRating(movie.vote_average);

          return (
            <Link
              key={movie.id}
              to={`/movie/${movie.id}`}
              className="group flex items-center gap-3.5 rounded-2xl border border-transparent p-2 transition-all duration-200 hover:border-white/10 hover:bg-white/[0.07]"
            >
              <div className="h-[78px] w-[54px] shrink-0 overflow-hidden rounded-xl border border-white/10 bg-[#181818]">
                <ImageWithFallback
                  src={thumbUrl}
                  alt={movie.title ? `${movie.title} poster` : 'Movie poster'}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  iconClassName="h-5 w-5 text-white/25"
                />
              </div>

              <div className="min-w-0 flex-1">
                <h3 className="line-clamp-2 break-words text-sm font-bold leading-snug text-[#f5f5f5] group-hover:text-white">
                  {movie.title}
                </h3>
                <div className="mt-1.5 flex items-center gap-2.5 text-xs text-[#8f8f8f]">
                  <span className="tabular-nums">{year || 'TBA'}</span>
                  {rating ? (
                    <span className="inline-flex items-center gap-1 font-semibold tabular-nums text-white">
                      <StarIcon className="h-3 w-3 text-white" filled />
                      <span>{rating}</span>
                    </span>
                  ) : null}
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </aside>
  );
}

export function SimilarMoviesSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="hidden lg:flex lg:flex-col lg:rounded-[32px] lg:border lg:border-white/10 lg:bg-white/5 lg:p-5 lg:backdrop-blur-xl"
    >
      <div className="skeleton-shimmer mb-5 h-5 w-32 rounded-full" />
      <div className="space-y-3">
        {Array.from({ length: 6 }).map((_, index) => (
          <div key={`similar-skeleton-${index}`} className="flex items-center gap-3.5 p-1">
            <div className="skeleton-shimmer h-[78px] w-[54px] shrink-0 rounded-xl" />
            <div className="flex-1 space-y-2">
              <div className="skeleton-shimmer h-4 w-4/5 rounded-full" />
              <div className="skeleton-shimmer h-3 w-1/2 rounded-full" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
