import { useEffect, useState } from 'react';
import { ConfirmDialog } from '../components/ConfirmDialog';
import { EmptyState } from '../components/EmptyState';
import { HeartIcon, TrashIcon } from '../components/Icons';
import { MovieGrid } from '../components/MovieGrid';
import { useLibrary } from '../context/LibraryContext';

export function Favourites() {
  const { favourites, clearFavourites } = useLibrary();
  const [confirmOpen, setConfirmOpen] = useState(false);

  useEffect(() => {
    document.title = 'Favourites — Movie Search App';
  }, []);

  function handleConfirmClear() {
    clearFavourites();
    setConfirmOpen(false);
  }

  return (
    <section aria-labelledby="favourites-heading" className="min-w-0">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-baseline gap-3">
          <h1
            id="favourites-heading"
            className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl"
          >
            Favourites
          </h1>
          <span className="text-sm font-semibold tabular-nums text-[#8f8f8f]">
            {favourites.length} {favourites.length === 1 ? 'movie' : 'movies'}
          </span>
        </div>

        {favourites.length > 0 ? (
          <button
            type="button"
            onClick={() => setConfirmOpen(true)}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/10 bg-[#141414] px-4 py-2 text-xs font-semibold text-[#d4d4d4] transition-colors hover:border-white/25 hover:bg-[#1c1c1c] hover:text-white sm:text-sm"
          >
            <TrashIcon className="h-4 w-4" />
            <span>Clear all</span>
          </button>
        ) : null}
      </div>

      {favourites.length === 0 ? (
        <EmptyState
          icon={<HeartIcon className="h-8 w-8" />}
          title="No favourite movies yet"
          description="Tap the heart icon on any movie card or details page to build your personal list of favourites."
          actionLabel="Browse movies"
          actionTo="/"
        />
      ) : (
        <MovieGrid movies={favourites} />
      )}

      <ConfirmDialog
        open={confirmOpen}
        title="Clear all favourites?"
        description={`This will remove all ${favourites.length} saved ${
          favourites.length === 1 ? 'movie' : 'movies'
        } from your favourites list. Your watchlist will not be affected.`}
        confirmLabel="Clear all"
        cancelLabel="Cancel"
        onConfirm={handleConfirmClear}
        onCancel={() => setConfirmOpen(false)}
      />
    </section>
  );
}
