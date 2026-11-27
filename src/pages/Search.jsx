import { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { EmptyState } from '../components/EmptyState';
import { ErrorMessage } from '../components/ErrorMessage';
import { SearchIcon } from '../components/Icons';
import { MovieGrid } from '../components/MovieGrid';
import { Pagination } from '../components/Pagination';
import { useMovieSearch } from '../hooks/useMovieSearch';
import { clampPage, formatVoteCount } from '../utils/format';

export function Search() {
  const [searchParams, setSearchParams] = useSearchParams();

  const rawQuery = searchParams.get('q') || '';
  const query = rawQuery.trim();
  const page = clampPage(searchParams.get('page'), 500);

  const { results, totalResults, totalPages, loading, error, refetch } =
    useMovieSearch(query, page);

  useEffect(() => {
    document.title = query
      ? `“${query}” — Movie Search App`
      : 'Search — Movie Search App';
  }, [query]);

  function handlePageChange(nextPage) {
    const safeNext = clampPage(nextPage, Math.min(500, totalPages || 500));
    setSearchParams({ q: query, page: String(safeNext) });
  }

  if (!query) {
    return (
      <section aria-label="Search movies">
        <EmptyState
          icon={<SearchIcon className="h-8 w-8" />}
          title="Search for a movie to get started"
          description="Use the search bar above to discover films by title, explore cast details, and watch official trailers."
        />
      </section>
    );
  }

  return (
    <section aria-labelledby="search-results-heading" className="min-w-0">
      <div className="mb-6 flex flex-wrap items-baseline justify-between gap-2">
        <h1
          id="search-results-heading"
          className="min-w-0 break-words text-xl font-extrabold tracking-tight text-white sm:text-2xl"
        >
          Results for &ldquo;{query}&rdquo;
        </h1>

        {!loading && !error ? (
          <p className="text-xs font-semibold tabular-nums text-[#8f8f8f] sm:text-sm">
            {formatVoteCount(totalResults)}{' '}
            {totalResults === 1 ? 'result' : 'results'}
          </p>
        ) : null}
      </div>

      {loading ? (
        <div>
          <span className="sr-only" role="status" aria-live="polite">
            Searching for {query}…
          </span>
          <MovieGrid loading skeletonCount={10} />
        </div>
      ) : error ? (
        <ErrorMessage
          title="Search failed"
          message={error.message || 'Unable to complete your search right now.'}
          onRetry={refetch}
        />
      ) : results.length === 0 ? (
        <EmptyState
          icon={<SearchIcon className="h-8 w-8" />}
          title={`No results found for “${query}”`}
          description="Check the spelling or try searching with a shorter or alternative title."
        />
      ) : (
        <>
          <MovieGrid movies={results} />
          <Pagination
            currentPage={page}
            totalPages={totalPages}
            onPageChange={handlePageChange}
          />
        </>
      )}
    </section>
  );
}
