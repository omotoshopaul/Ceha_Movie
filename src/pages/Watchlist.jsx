import { useEffect, useState } from 'react';
import { ConfirmDialog } from '../components/ConfirmDialog';
import { EmptyState } from '../components/EmptyState';
import { BookmarkIcon, TrashIcon } from '../components/Icons';
import { MovieGrid } from '../components/MovieGrid';
import { useLibrary } from '../context/LibraryContext';

export function Watchlist() {
  const { watchlist, clearWatchlist } = useLibrary();
  const [confirmOpen, setConfirmOpen] = useState(false);

  useEffect(() => {
    document.title = 'Watchlist — Movie Search App';
  }, []);

  function handleConfirmClear() {
    clearWatchlist();
    setConfirmOpen(false);
  }

  return (
    <section aria-labelledby="watchlist-heading" className="min-w-0">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-baseline gap-3">
          <h1
            id="watchlist-heading"
            className="text-2xl font-extrabold tracking-tight text-white sm:text-3xl"
          >
            Watchlist
          </h1>
          <span className="text-sm font-semibold tabular-nums text-[#8f8f8f]">
            {watchlist.length} {watchlist.length === 1 ? 'movie' : 'movies'}
          </span>
        </div>

        {watchlist.length > 0 ? (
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

      {watchlist.length === 0 ? (
        <EmptyState
          icon={<BookmarkIcon className="h-8 w-8" />}
          title="Your watchlist is empty"
          description="Save movies you plan to watch next using the bookmark button on any movie details page or featured hero."
          actionLabel="Browse movies"
          actionTo="/"
        />
      ) : (
        <MovieGrid movies={watchlist} />
      )}

      <ConfirmDialog
        open={confirmOpen}
        title="Clear your watchlist?"
        description={`This will remove all ${watchlist.length} saved ${
          watchlist.length === 1 ? 'movie' : 'movies'
        } from your watchlist. Your favourites will not be affected.`}
        confirmLabel="Clear all"
        cancelLabel="Cancel"
        onConfirm={handleConfirmClear}
        onCancel={() => setConfirmOpen(false)}
      />
    </section>
  );
}
