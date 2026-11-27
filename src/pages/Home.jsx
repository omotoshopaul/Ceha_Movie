import { useEffect } from 'react';
import { EmptyState } from '../components/EmptyState';
import { ErrorMessage } from '../components/ErrorMessage';
import { Hero, HeroSkeleton } from '../components/Hero';
import { FilmIcon } from '../components/Icons';
import { MovieGrid } from '../components/MovieGrid';
import { useTrending } from '../hooks/useTrending';

export function Home() {
  const { movies, loading, error, refetch } = useTrending();

  useEffect(() => {
    document.title = 'Movie Search App';
  }, []);

  const featuredMovie = movies.length > 0 ? movies[0] : null;
  const remainingMovies = movies.length > 1 ? movies.slice(1, 19) : [];

  if (loading && movies.length === 0) {
    return (
      <div className="space-y-10">
        <span className="sr-only" role="status" aria-live="polite">
          Loading trending movies…
        </span>
        <HeroSkeleton />
        <section aria-label="Trending This Week">
          <div className="skeleton-shimmer mb-5 h-7 w-52 rounded-full" aria-hidden="true" />
          <MovieGrid loading skeletonCount={15} />
        </section>
      </div>
    );
  }

  if (error) {
    return (
      <ErrorMessage
        title="Couldn't load trending movies"
        message={error.message || 'Something went wrong while fetching trending movies.'}
        onRetry={refetch}
      />
    );
  }

  if (!featuredMovie) {
    return (
      <EmptyState
        icon={<FilmIcon className="h-8 w-8" />}
        title="No trending movies available"
        description="Check back shortly or search for any movie using the search bar above."
      />
    );
  }

  return (
    <div className="space-y-10">
      <Hero movie={featuredMovie} />

      {remainingMovies.length > 0 ? (
        <section aria-labelledby="trending-heading">
          <div className="mb-5 flex items-baseline justify-between gap-4">
            <h2
              id="trending-heading"
              className="text-xl font-extrabold tracking-tight text-white sm:text-2xl"
            >
              Trending This Week
            </h2>
          </div>

          <MovieGrid movies={remainingMovies} />
        </section>
      ) : null}
    </div>
  );
}
