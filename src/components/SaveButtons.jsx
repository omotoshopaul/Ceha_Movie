import { useLibrary } from '../context/LibraryContext';
import { BookmarkIcon, HeartIcon } from './Icons';

export function SaveButtons({ movie, variant = 'pill' }) {
  const { isFavourite, isInWatchlist, toggleFavourite, toggleWatchlist } = useLibrary();

  if (!movie) {
    return null;
  }

  const favourite = isFavourite(movie.id);
  const inWatchlist = isInWatchlist(movie.id);

  if (variant === 'icon') {
    return (
      <div className="flex items-center gap-2.5">
        <button
          type="button"
          onClick={() => toggleFavourite(movie)}
          aria-pressed={favourite}
          aria-label={favourite ? `Remove ${movie.title} from favourites` : `Add ${movie.title} to favourites`}
          title={favourite ? 'In favourites' : 'Add to favourites'}
          className={`flex h-12 w-12 items-center justify-center rounded-full border backdrop-blur-xl transition-all duration-200 hover:-translate-y-0.5 ${
            favourite
              ? 'border-white bg-white text-black'
              : 'border-white/15 bg-white/10 text-white hover:bg-white/20'
          }`}
        >
          <HeartIcon className="h-5 w-5" filled={favourite} />
        </button>

        <button
          type="button"
          onClick={() => toggleWatchlist(movie)}
          aria-pressed={inWatchlist}
          aria-label={inWatchlist ? `Remove ${movie.title} from watchlist` : `Add ${movie.title} to watchlist`}
          title={inWatchlist ? 'In watchlist' : 'Add to watchlist'}
          className={`flex h-12 w-12 items-center justify-center rounded-full border backdrop-blur-xl transition-all duration-200 hover:-translate-y-0.5 ${
            inWatchlist
              ? 'border-white bg-white text-black'
              : 'border-white/15 bg-white/10 text-white hover:bg-white/20'
          }`}
        >
          <BookmarkIcon className="h-5 w-5" filled={inWatchlist} />
        </button>
      </div>
    );
  }

  return (
    <>
      <button
        type="button"
        onClick={() => toggleFavourite(movie)}
        aria-pressed={favourite}
        className={`inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-full border px-5 py-3 text-sm font-semibold backdrop-blur-xl transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap ${
          favourite
            ? 'border-white/40 bg-white/20 text-white'
            : 'border-white/15 bg-white/10 text-white hover:bg-white/15'
        }`}
      >
        <HeartIcon className="h-4 w-4 shrink-0" filled={favourite} />
        <span>{favourite ? 'In favourites' : 'Add to favourites'}</span>
      </button>

      <button
        type="button"
        onClick={() => toggleWatchlist(movie)}
        aria-pressed={inWatchlist}
        className={`inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-full border px-5 py-3 text-sm font-semibold backdrop-blur-xl transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap ${
          inWatchlist
            ? 'border-white/40 bg-white/20 text-white'
            : 'border-white/15 bg-white/10 text-white hover:bg-white/15'
        }`}
      >
        <BookmarkIcon className="h-4 w-4 shrink-0" filled={inWatchlist} />
        <span>{inWatchlist ? 'In watchlist' : 'Add to watchlist'}</span>
      </button>
    </>
  );
}
