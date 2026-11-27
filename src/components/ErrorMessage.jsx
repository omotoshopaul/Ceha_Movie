import { AlertCircleIcon, ChevronLeftIcon, RefreshIcon } from './Icons';

export function ErrorMessage({
  title = 'Unable to load content',
  message = 'Something went wrong. Please try again.',
  onRetry,
  onBack,
  backLabel = 'Go back',
}) {
  return (
    <div
      role="alert"
      aria-live="polite"
      className="flex flex-col items-center justify-center rounded-[32px] border border-white/10 bg-[#141414] px-6 py-14 text-center sm:px-10 sm:py-16"
    >
      <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white">
        <AlertCircleIcon className="h-7 w-7" />
      </div>

      <h2 className="max-w-md text-xl font-extrabold tracking-tight text-white sm:text-2xl">
        {title}
      </h2>
      <p className="mt-2.5 max-w-md text-sm leading-relaxed text-[#8f8f8f] sm:text-base">
        {message}
      </p>

      <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
        {onRetry ? (
          <button
            type="button"
            onClick={onRetry}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-white px-6 py-2.5 text-sm font-bold text-black transition-transform duration-200 hover:-translate-y-0.5 hover:bg-white/90"
          >
            <RefreshIcon className="h-4 w-4" />
            <span>Try again</span>
          </button>
        ) : null}

        {onBack ? (
          <button
            type="button"
            onClick={onBack}
            className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-2.5 text-sm font-semibold text-white backdrop-blur-md transition-colors duration-200 hover:bg-white/10"
          >
            <ChevronLeftIcon className="h-4 w-4" />
            <span>{backLabel}</span>
          </button>
        ) : null}
      </div>
    </div>
  );
}
