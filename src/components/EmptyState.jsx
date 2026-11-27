import { Link } from 'react-router-dom';

export function EmptyState({
  icon,
  title,
  description,
  actionLabel,
  actionTo,
  onAction,
}) {
  return (
    <div className="flex flex-col items-center justify-center rounded-[32px] border border-white/10 bg-[#141414] px-6 py-16 text-center sm:px-10 sm:py-20">
      {icon ? (
        <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white/75">
          {icon}
        </div>
      ) : null}

      <h2 className="max-w-md text-xl font-extrabold tracking-tight text-white sm:text-2xl">
        {title}
      </h2>

      {description ? (
        <p className="mt-2.5 max-w-md text-sm leading-relaxed text-[#8f8f8f] sm:text-base">
          {description}
        </p>
      ) : null}

      {actionLabel && actionTo ? (
        <Link
          to={actionTo}
          className="mt-7 inline-flex min-h-[44px] items-center justify-center rounded-full bg-white px-6 py-2.5 text-sm font-bold text-black transition-transform duration-200 hover:-translate-y-0.5 hover:bg-white/90"
        >
          {actionLabel}
        </Link>
      ) : null}

      {actionLabel && !actionTo && onAction ? (
        <button
          type="button"
          onClick={onAction}
          className="mt-7 inline-flex min-h-[44px] items-center justify-center rounded-full bg-white px-6 py-2.5 text-sm font-bold text-black transition-transform duration-200 hover:-translate-y-0.5 hover:bg-white/90"
        >
          {actionLabel}
        </button>
      ) : null}
    </div>
  );
}
