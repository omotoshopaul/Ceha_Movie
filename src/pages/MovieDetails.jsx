import { useCallback, useEffect, useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { CastGrid } from '../components/CastGrid';
import { DetailsHero, DetailsHeroSkeleton } from '../components/DetailsHero';
import { ErrorMessage } from '../components/ErrorMessage';
import { SimilarMovies, SimilarMoviesSkeleton } from '../components/SimilarMovies';
import { Tabs } from '../components/Tabs';
import { TrailerModal } from '../components/TrailerModal';
import { useMovieDetails } from '../hooks/useMovieDetails';
import {
  formatLanguage,
  formatRating,
  formatReleaseDate,
  formatRuntime,
  formatVoteCount,
} from '../utils/format';
import { pickBestTrailer } from '../utils/tmdb';

const DETAIL_TABS = [
  { id: 'description', label: 'Description' },
  { id: 'cast', label: 'Cast' },
];

export function MovieDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { movie, isInvalidId, loading, error, refetch } = useMovieDetails(id);

  const [activeTab, setActiveTab] = useState('description');
  const [trailerOpen, setTrailerOpen] = useState(false);

  useEffect(() => {
    setActiveTab('description');
    setTrailerOpen(false);
  }, [id]);

  useEffect(() => {
    if (movie && movie.title) {
      document.title = `${movie.title} — Movie Search App`;
    } else {
      document.title = 'Movie Search App';
    }
    return () => {
      document.title = 'Movie Search App';
    };
  }, [movie]);

  const handleBack = useCallback(() => {
    if (window.history.state && typeof window.history.state.idx === 'number' && window.history.state.idx > 0) {
      navigate(-1);
    } else {
      navigate('/');
    }
  }, [navigate]);

  const trailer = useMemo(() => pickBestTrailer(movie?.videos), [movie]);

  const directors = useMemo(() => {
    const crew = Array.isArray(movie?.credits?.crew) ? movie.credits.crew : [];
    return crew.filter((member) => member && member.job === 'Director');
  }, [movie]);

  const cast = useMemo(
    () => (Array.isArray(movie?.credits?.cast) ? movie.credits.cast : []),
    [movie]
  );

  const similarMovies = useMemo(() => {
    const list = Array.isArray(movie?.similar?.results) ? movie.similar.results : [];
    return list.slice(0, 10);
  }, [movie]);

  if (isInvalidId || (error && error.status === 404)) {
    return (
      <div className="py-4">
        <ErrorMessage
          title="Movie not found"
          message="We couldn't find that movie. Check the link or head back to keep browsing."
          onBack={handleBack}
          backLabel="Go back"
        />
      </div>
    );
  }

  if (loading && !movie) {
    return (
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_330px] xl:grid-cols-[minmax(0,1fr)_360px]">
        <span className="sr-only" role="status" aria-live="polite">
          Loading movie details…
        </span>
        <div className="min-w-0 space-y-8">
          <DetailsHeroSkeleton />
          <div className="space-y-4" aria-hidden="true">
            <div className="flex gap-6 border-b border-white/10 pb-3">
              <div className="skeleton-shimmer h-5 w-24 rounded-full" />
              <div className="skeleton-shimmer h-5 w-16 rounded-full" />
            </div>
            <div className="skeleton-shimmer h-4 w-full rounded-full" />
            <div className="skeleton-shimmer h-4 w-11/12 rounded-full" />
            <div className="skeleton-shimmer h-4 w-3/4 rounded-full" />
          </div>
        </div>
        <SimilarMoviesSkeleton />
      </div>
    );
  }

  if (error) {
    return (
      <div className="py-4">
        <ErrorMessage
          title="Unable to load movie details"
          message={error.message || 'Something went wrong while fetching this movie.'}
          onRetry={refetch}
          onBack={handleBack}
        />
      </div>
    );
  }

  if (!movie) {
    return null;
  }

  const hasSimilar = similarMovies.length > 0;
  const rating = formatRating(movie.vote_average);
  const runtime = formatRuntime(movie.runtime);

  const detailItems = [
    { label: 'Release Date', value: formatReleaseDate(movie.release_date) },
    { label: 'Runtime', value: runtime || 'Unknown' },
    { label: 'Status', value: movie.status || 'Unknown' },
    { label: 'Original Language', value: formatLanguage(movie.original_language) },
    {
      label: 'Rating',
      value: rating
        ? `${rating}/10 (${formatVoteCount(movie.vote_count)} votes)`
        : 'Not rated yet',
    },
  ];

  return (
    <>
      <div
        className={
          hasSimilar
            ? 'grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_330px] xl:grid-cols-[minmax(0,1fr)_360px] lg:items-start'
            : 'grid grid-cols-1 gap-6'
        }
      >
        <div className="min-w-0 space-y-8">
          <DetailsHero
            movie={movie}
            trailer={trailer}
            onBack={handleBack}
            onWatchTrailer={() => setTrailerOpen(true)}
          />

          <section aria-label="Movie details" className="min-w-0">
            <Tabs
              tabs={DETAIL_TABS}
              activeTab={activeTab}
              onChange={setActiveTab}
              ariaLabel="Movie information tabs"
            />

            {activeTab === 'description' ? (
              <div
                role="tabpanel"
                id="panel-description"
                aria-labelledby="tab-description"
                className="mt-6 space-y-6"
              >
                {movie.tagline ? (
                  <p className="text-base italic text-[#8f8f8f] sm:text-lg">
                    &ldquo;{movie.tagline}&rdquo;
                  </p>
                ) : null}

                <p className="max-w-3xl text-sm leading-relaxed text-[#e5e5e5] sm:text-base sm:leading-7">
                  {movie.overview || 'No description is available for this movie yet.'}
                </p>

                <dl className="grid grid-cols-1 gap-3 pt-2 sm:grid-cols-2 xl:grid-cols-3">
                  {detailItems.map((item) => (
                    <div
                      key={item.label}
                      className="rounded-3xl border border-white/10 bg-[#141414] px-5 py-4"
                    >
                      <dt className="text-xs font-semibold text-[#8f8f8f]">
                        {item.label}
                      </dt>
                      <dd className="mt-1.5 text-sm font-bold tabular-nums text-[#f5f5f5]">
                        {item.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            ) : (
              <div
                role="tabpanel"
                id="panel-cast"
                aria-labelledby="tab-cast"
                className="mt-6"
              >
                <CastGrid cast={cast} directors={directors} />
              </div>
            )}
          </section>

          {hasSimilar ? <SimilarMovies movies={similarMovies} layout="row" /> : null}
        </div>

        {hasSimilar ? <SimilarMovies movies={similarMovies} layout="panel" /> : null}
      </div>

      <TrailerModal
        open={trailerOpen}
        video={trailer}
        movieTitle={movie.title}
        onClose={() => setTrailerOpen(false)}
      />
    </>
  );
}
