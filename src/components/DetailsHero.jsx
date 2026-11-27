import { getBackdropUrl } from '../utils/tmdb';
import { GenrePills } from './GenrePills';
import { ChevronLeftIcon, PlayIcon } from './Icons';
import { ImageWithFallback } from './ImageWithFallback';
import { SaveButtons } from './SaveButtons';

export function DetailsHero({ movie, trailer, onBack, onWatchTrailer }) {
  if (!movie) {
    return null;
  }

  const backdropDesktop = getBackdropUrl(movie.backdrop_path, 'w1280');
  const backdropMobile = getBackdropUrl(movie.backdrop_path, 'w780');

  return (
    <section
      aria-label="Movie overview"
      className="relative flex min-h-[55vh] w-full flex-col justify-between overflow-hidden rounded-[32px] border border-white/10 bg-[#141414] shadow-2xl sm:min-h-[60vh] lg:min-h-[64vh]"
    >
      <div className="absolute inset-0">
        <ImageWithFallback
          src={backdropDesktop}
          mobileSrc={backdropMobile}
          alt=""
          loading="eager"
          className="h-full w-full object-cover object-center"
          iconClassName="h-16 w-16 text-white/15"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-[#0a0a0a]/65 to-black/25"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#0a0a0a]/85 via-[#0a0a0a]/30 to-transparent"
          aria-hidden="true"
        />
      </div>

      {/* Top-left Back pill */}
      <div className="relative z-10 p-5 sm:p-7 lg:p-9">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-white/15 bg-black/45 px-4 py-2 text-sm font-semibold text-white backdrop-blur-xl transition-all duration-200 hover:-translate-y-0.5 hover:bg-black/65"
        >
          <ChevronLeftIcon className="h-4 w-4" />
          <span>Back</span>
        </button>
      </div>

      {/* Bottom-left Title, Pills, Actions */}
      <div className="relative z-10 mt-auto p-5 pt-16 sm:p-7 sm:pt-20 lg:p-10">
        <h1 className="max-w-4xl text-balance break-words text-[clamp(2.25rem,6vw,4.75rem)] font-extrabold leading-[1.03] tracking-tight text-white">
          {movie.title}
        </h1>

        <div className="mt-5">
          <GenrePills
            genres={movie.genres}
            releaseDate={movie.release_date}
            runtime={movie.runtime}
            voteAverage={movie.vote_average}
            voteCount={movie.vote_count}
          />
        </div>

        <div className="mt-7 flex flex-wrap items-center gap-3">
          {trailer ? (
            <button
              type="button"
              onClick={onWatchTrailer}
              className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-full bg-white px-7 py-3 text-sm font-bold text-black transition-transform duration-200 hover:-translate-y-0.5 hover:bg-white/90 whitespace-nowrap"
            >
              <PlayIcon className="h-4 w-4 shrink-0" filled />
              <span>Watch Trailer</span>
            </button>
          ) : (
            <button
              type="button"
              disabled
              className="inline-flex min-h-[48px] cursor-not-allowed items-center justify-center gap-2.5 rounded-full border border-white/10 bg-white/5 px-6 py-3 text-sm font-semibold text-[#8f8f8f] backdrop-blur-md whitespace-nowrap"
            >
              <PlayIcon className="h-4 w-4 shrink-0" filled={false} />
              <span>No trailer available</span>
            </button>
          )}

          <SaveButtons movie={movie} variant="pill" />
        </div>
      </div>
    </section>
  );
}

export function DetailsHeroSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="skeleton-shimmer flex min-h-[55vh] w-full flex-col justify-between rounded-[32px] border border-white/10 p-5 sm:min-h-[60vh] sm:p-7 lg:min-h-[64vh] lg:p-10"
    >
      <div className="h-11 w-24 rounded-full bg-white/10" />

      <div className="mt-auto space-y-5 pt-16">
        <div className="h-14 w-3/4 rounded-2xl bg-white/10 sm:h-20" />
        <div className="flex flex-wrap gap-2">
          <div className="h-7 w-20 rounded-full bg-white/10" />
          <div className="h-7 w-24 rounded-full bg-white/10" />
          <div className="h-7 w-16 rounded-full bg-white/10" />
          <div className="h-7 w-28 rounded-full bg-white/10" />
        </div>
        <div className="flex flex-wrap gap-3 pt-2">
          <div className="h-12 w-40 rounded-full bg-white/15" />
          <div className="h-12 w-44 rounded-full bg-white/10" />
          <div className="h-12 w-44 rounded-full bg-white/10" />
        </div>
      </div>
    </div>
  );
}
