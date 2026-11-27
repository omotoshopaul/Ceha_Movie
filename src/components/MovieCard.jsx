import { Link } from 'react-router-dom';
import { useLibrary } from '../context/LibraryContext';
import { formatRating, getReleaseYear } from '../utils/format';
import { getCardPosterUrl } from '../utils/tmdb';
import { HeartIcon, StarIcon } from './Icons';
import { ImageWithFallback } from './ImageWithFallback';

export function MovieCard({ movie }) {
  const { isFavourite, toggleFavourite } = useLibrary();

  if (!movie) {
    return null;
  }

  const favourite = isFavourite(movie.id);
  const posterUrl = getCardPosterUrl(movie.poster_path);
  const rating = formatRating(movie.vote_average);
  const year = getReleaseYear(movie.release_date);

  function handleFavouriteClick(event) {
    event.preventDefault();
    event.stopPropagation();
    toggleFavourite(movie);
  }

  return (
    <article className="group relative min-w-0">
      <Link
        to={`/movie/${movie.id}`}
        className="block rounded-3xl focus-visible:outline-none"
      >
        <div className="relative aspect-[2/3] w-full overflow-hidden rounded-3xl border border-white/10 bg-[#141414] shadow-lg transition-transform duration-300 group-hover:-translate-y-1">
          <ImageWithFallback
            src={posterUrl}
            alt={movie.title ? `${movie.title} poster` : 'Movie poster'}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
          />

          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/75 via-black/25 to-transparent"
            aria-hidden="true"
          />

          {rating ? (
            <div className="pointer-events-none absolute bottom-3 left-3 inline-flex items-center gap-1 rounded-full border border-white/15 bg-black/65 px-2.5 py-1 text-xs font-semibold tabular-nums text-white backdrop-blur-md">
              <StarIcon className="h-3 w-3 text-white" filled />
              <span>{rating}</span>
            </div>
          ) : null}
        </div>

        <div className="mt-3 min-w-0 px-1">
          <h3 className="line-clamp-2 break-words text-sm font-bold leading-snug text-[#f5f5f5] transition-colors duration-200 group-hover:text-white sm:text-[15px]">
            {movie.title}
          </h3>
          <p className="mt-1 text-xs font-medium tabular-nums text-[#8f8f8f]">
            {year || 'TBA'}
          </p>
        </div>
      </Link>

      <button
        type="button"
        onClick={handleFavouriteClick}
        aria-pressed={favourite}
        aria-label={
          favourite
            ? `Remove ${movie.title} from favourites`
            : `Add ${movie.title} to favourites`
        }
        className={`absolute right-2.5 top-2.5 z-10 flex h-11 w-11 items-center justify-center rounded-full border backdrop-blur-md transition-all duration-200 hover:scale-105 ${
          favourite
            ? 'border-white bg-white text-black'
            : 'border-white/15 bg-black/55 text-white hover:bg-black/75'
        }`}
      >
        <HeartIcon className="h-4 w-4" filled={favourite} />
      </button>
    </article>
  );
}
