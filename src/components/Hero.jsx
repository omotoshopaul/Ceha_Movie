import { Link } from 'react-router-dom';
import { formatRating, getReleaseYear } from '../utils/format';
import { getBackdropUrl } from '../utils/tmdb';
import { StarIcon } from './Icons';
import { ImageWithFallback } from './ImageWithFallback';
import { SaveButtons } from './SaveButtons';

export function Hero({ movie }) {
  if (!movie) {
    return null;
  }

  const backdropDesktop = getBackdropUrl(movie.backdrop_path, 'w1280');
  const backdropMobile = getBackdropUrl(movie.backdrop_path, 'w780');
  const rating = formatRating(movie.vote_average);
  const year = getReleaseYear(movie.release_date);

  return (
    <section
      aria-label="Featured trending movie"
      className="relative flex min-h-[430px] w-full flex-col justify-end overflow-hidden rounded-[32px] border border-white/10 bg-[#141414] shadow-2xl sm:min-h-[480px] lg:min-h-[540px]"
    >
      <div className="absolute inset-0">
        <ImageWithFallback
          src={backdropDesktop}
          mobileSrc={backdropMobile}
          alt=""
          loading="eager"
          className="h-full w-full object-cover object-center"
          iconClassName="h-14 w-14 text-white/15"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/65 to-black/20"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#0a0a0a]/85 via-[#0a0a0a]/35 to-transparent"
          aria-hidden="true"
        />
      </div>

      <div className="relative z-10 max-w-3xl p-6 sm:p-9 lg:p-12">
        <div className="mb-4 flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center rounded-full border border-white/15 bg-white/10 px-3.5 py-1 text-xs font-semibold text-white backdrop-blur-md">
            #1 Trending This Week
          </span>

          {rating ? (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/45 px-3 py-1 text-xs font-semibold tabular-nums text-white backdrop-blur-md">
              <StarIcon className="h-3.5 w-3.5 text-white" filled />
              <span>{rating}</span>
            </span>
          ) : null}

          {year ? (
            <span className="inline-flex items-center rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-medium tabular-nums text-[#f5f5f5] backdrop-blur-md">
              {year}
            </span>
          ) : null}
        </div>

        <h1 className="text-balance break-words text-[clamp(2rem,5vw,4.25rem)] font-extrabold leading-[1.04] tracking-tight text-white">
          {movie.title}
        </h1>

        <p className="mt-4 line-clamp-3 max-w-2xl text-sm leading-relaxed text-[#d4d4d4] sm:text-base">
          {movie.overview || 'No synopsis available for this title yet.'}
        </p>

        <div className="mt-7 flex flex-wrap items-center gap-3">
          <Link
            to={`/movie/${movie.id}`}
            className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-white px-7 py-3 text-sm font-bold text-black transition-transform duration-200 hover:-translate-y-0.5 hover:bg-white/90"
          >
            View Details
          </Link>

          <SaveButtons movie={movie} variant="icon" />
        </div>
      </div>
    </section>
  );
}

export function HeroSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="skeleton-shimmer relative flex min-h-[430px] w-full flex-col justify-end rounded-[32px] border border-white/10 sm:min-h-[480px] lg:min-h-[540px]"
    >
      <div className="max-w-2xl space-y-4 p-6 sm:p-9 lg:p-12">
        <div className="flex gap-2">
          <div className="h-6 w-36 rounded-full bg-white/10" />
          <div className="h-6 w-16 rounded-full bg-white/10" />
        </div>
        <div className="h-12 w-3/4 rounded-2xl bg-white/10 sm:h-16" />
        <div className="space-y-2">
          <div className="h-4 w-full rounded-full bg-white/10" />
          <div className="h-4 w-4/5 rounded-full bg-white/10" />
        </div>
        <div className="flex items-center gap-3 pt-2">
          <div className="h-12 w-36 rounded-full bg-white/15" />
          <div className="h-12 w-12 rounded-full bg-white/10" />
          <div className="h-12 w-12 rounded-full bg-white/10" />
        </div>
      </div>
    </div>
  );
}
