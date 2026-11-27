import { StarIcon } from './Icons';
import { formatRating, formatRuntime, formatVoteCount, getReleaseYear } from '../utils/format';

export function GenrePills({
  genres = [],
  releaseDate,
  runtime,
  voteAverage,
  voteCount,
}) {
  const year = getReleaseYear(releaseDate);
  const formattedRuntime = formatRuntime(runtime);
  const rating = formatRating(voteAverage);
  const safeGenres = Array.isArray(genres) ? genres.filter((g) => g && g.name) : [];

  return (
    <div className="flex flex-wrap items-center gap-2">
      {safeGenres.map((genre) => (
        <span
          key={genre.id ?? genre.name}
          className="inline-flex items-center rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-xs font-medium text-[#f5f5f5] backdrop-blur-md"
        >
          {genre.name}
        </span>
      ))}

      {year ? (
        <span className="inline-flex items-center rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-xs font-medium tabular-nums text-[#f5f5f5] backdrop-blur-md">
          {year}
        </span>
      ) : null}

      {formattedRuntime ? (
        <span className="inline-flex items-center rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-xs font-medium tabular-nums text-[#f5f5f5] backdrop-blur-md">
          {formattedRuntime}
        </span>
      ) : null}

      {rating ? (
        <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/45 px-3.5 py-1.5 text-xs font-semibold tabular-nums text-white backdrop-blur-md">
          <StarIcon className="h-3.5 w-3.5 text-white" filled />
          <span>{rating}/10</span>
          {typeof voteCount === 'number' && voteCount > 0 ? (
            <span className="font-normal text-[#8f8f8f]">
              ({formatVoteCount(voteCount)})
            </span>
          ) : null}
        </span>
      ) : null}
    </div>
  );
}
