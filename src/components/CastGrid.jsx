import { getInitials } from '../utils/format';
import { getProfileUrl } from '../utils/tmdb';
import { ImageWithFallback } from './ImageWithFallback';

export function CastGrid({ cast = [], directors = [] }) {
  const topCast = Array.isArray(cast) ? cast.slice(0, 12) : [];
  const directorNames = Array.isArray(directors)
    ? directors.map((person) => person.name).filter(Boolean)
    : [];

  return (
    <div className="space-y-6">
      {directorNames.length > 0 ? (
        <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1 rounded-3xl border border-white/10 bg-[#141414] px-5 py-4">
          <span className="text-xs font-semibold text-[#8f8f8f]">
            {directorNames.length > 1 ? 'Directors' : 'Director'}
          </span>
          <span className="text-sm font-bold text-white">
            {directorNames.join(', ')}
          </span>
        </div>
      ) : null}

      {topCast.length === 0 ? (
        <p className="rounded-3xl border border-white/10 bg-[#141414] p-6 text-sm text-[#8f8f8f]">
          Cast information is not available for this title.
        </p>
      ) : (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
          {topCast.map((person) => {
            const photoUrl = getProfileUrl(person.profile_path);
            const initials = getInitials(person.name);

            return (
              <div
                key={person.credit_id || `${person.id}-${person.name}`}
                className="flex min-w-0 flex-col items-center rounded-3xl border border-white/10 bg-[#141414] p-4 text-center"
              >
                <div className="h-20 w-20 shrink-0 overflow-hidden rounded-full border border-white/10 bg-[#1c1c1c]">
                  <ImageWithFallback
                    src={photoUrl}
                    alt={person.name || 'Cast member'}
                    loading="lazy"
                    className="h-full w-full object-cover object-top"
                    fallback={
                      <div
                        className="flex h-full w-full items-center justify-center bg-[#1c1c1c] text-base font-extrabold text-[#a0a0a0]"
                        aria-hidden="true"
                      >
                        {initials}
                      </div>
                    }
                  />
                </div>

                <div className="mt-3 w-full min-w-0">
                  <p className="truncate text-sm font-bold text-[#f5f5f5]">
                    {person.name || 'Unknown'}
                  </p>
                  {person.character ? (
                    <p className="mt-0.5 line-clamp-2 break-words text-xs text-[#8f8f8f]">
                      {person.character}
                    </p>
                  ) : null}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
