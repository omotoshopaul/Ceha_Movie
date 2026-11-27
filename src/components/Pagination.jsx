import { ChevronLeftIcon, ChevronRightIcon } from './Icons';

function getPageItems(currentPage, totalPages) {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, index) => index + 1);
  }

  const items = [1];
  const left = Math.max(2, currentPage - 1);
  const right = Math.min(totalPages - 1, currentPage + 1);

  if (left > 2) {
    items.push('ellipsis-left');
  }

  for (let p = left; p <= right; p += 1) {
    items.push(p);
  }

  if (right < totalPages - 1) {
    items.push('ellipsis-right');
  }

  items.push(totalPages);
  return items;
}

export function Pagination({ currentPage, totalPages, onPageChange }) {
  const clampedTotal = Math.min(500, Math.max(0, Number(totalPages) || 0));
  if (clampedTotal <= 1) {
    return null;
  }

  const safeCurrent = Math.min(clampedTotal, Math.max(1, Number(currentPage) || 1));
  const pages = getPageItems(safeCurrent, clampedTotal);

  function goToPage(nextPage) {
    const target = Math.min(clampedTotal, Math.max(1, nextPage));
    if (target === safeCurrent) {
      return;
    }
    onPageChange(target);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  return (
    <nav
      aria-label="Search results pagination"
      className="mt-10 flex items-center justify-center"
    >
      {/* Mobile compact pagination */}
      <div className="flex w-full items-center justify-between gap-3 sm:hidden">
        <button
          type="button"
          onClick={() => goToPage(safeCurrent - 1)}
          disabled={safeCurrent <= 1}
          aria-label="Previous page"
          className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full border border-white/10 bg-[#141414] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#1c1c1c] disabled:cursor-not-allowed disabled:opacity-35"
        >
          <ChevronLeftIcon className="h-4 w-4" />
          <span>Prev</span>
        </button>

        <span className="text-xs font-semibold tabular-nums text-[#a0a0a0]">
          Page {safeCurrent} of {clampedTotal}
        </span>

        <button
          type="button"
          onClick={() => goToPage(safeCurrent + 1)}
          disabled={safeCurrent >= clampedTotal}
          aria-label="Next page"
          className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-full border border-white/10 bg-[#141414] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#1c1c1c] disabled:cursor-not-allowed disabled:opacity-35"
        >
          <span>Next</span>
          <ChevronRightIcon className="h-4 w-4" />
        </button>
      </div>

      {/* Tablet & desktop numbered pagination */}
      <div className="hidden items-center gap-1.5 rounded-full border border-white/10 bg-[#141414] p-1.5 sm:inline-flex">
        <button
          type="button"
          onClick={() => goToPage(safeCurrent - 1)}
          disabled={safeCurrent <= 1}
          aria-label="Previous page"
          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-35"
        >
          <ChevronLeftIcon className="h-4 w-4" />
          <span>Prev</span>
        </button>

        <div className="flex items-center gap-1 px-1">
          {pages.map((item) => {
            if (typeof item !== 'number') {
              return (
                <span
                  key={item}
                  aria-hidden="true"
                  className="flex h-10 w-8 items-center justify-center text-sm text-[#8f8f8f]"
                >
                  &hellip;
                </span>
              );
            }

            const isCurrent = item === safeCurrent;
            return (
              <button
                key={item}
                type="button"
                onClick={() => goToPage(item)}
                aria-current={isCurrent ? 'page' : undefined}
                aria-label={`Page ${item}`}
                className={`flex h-10 min-w-[40px] items-center justify-center rounded-full px-3 text-sm font-bold tabular-nums transition-colors ${
                  isCurrent
                    ? 'bg-white text-black'
                    : 'text-[#b5b5b5] hover:bg-white/10 hover:text-white'
                }`}
              >
                {item}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => goToPage(safeCurrent + 1)}
          disabled={safeCurrent >= clampedTotal}
          aria-label="Next page"
          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-35"
        >
          <span>Next</span>
          <ChevronRightIcon className="h-4 w-4" />
        </button>
      </div>
    </nav>
  );
}
