import { useEffect, useRef } from 'react';
import { CloseIcon } from './Icons';

const FOCUSABLE_SELECTOR =
  'button:not([disabled]), [href], iframe, input:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function TrailerModal({ open, video, movieTitle, onClose }) {
  const modalRef = useRef(null);
  const closeButtonRef = useRef(null);

  useEffect(() => {
    if (!open) {
      return undefined;
    }

    const previouslyFocused = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 0);

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key === 'Tab' && modalRef.current) {
        const focusable = Array.from(
          modalRef.current.querySelectorAll(FOCUSABLE_SELECTOR)
        );
        if (focusable.length === 0) {
          return;
        }
        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    }

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousOverflow;
      if (previouslyFocused && typeof previouslyFocused.focus === 'function') {
        previouslyFocused.focus();
      }
    };
  }, [open, onClose]);

  if (!open || !video || !video.key) {
    return null;
  }

  const embedUrl = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(
    video.key
  )}?autoplay=1&rel=0`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-3 backdrop-blur-md sm:p-6"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        ref={modalRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="trailer-modal-title"
        className="max-h-[92dvh] w-full max-w-4xl overflow-y-auto rounded-[32px] border border-white/15 bg-[#121212] p-4 shadow-2xl sm:p-6"
      >
        <div className="mb-4 flex items-center justify-between gap-4">
          <div className="min-w-0">
            <h2
              id="trailer-modal-title"
              className="truncate text-base font-extrabold text-white sm:text-lg"
            >
              {movieTitle ? `${movieTitle} — Trailer` : 'Movie Trailer'}
            </h2>
            {video.name ? (
              <p className="truncate text-xs text-[#8f8f8f]">{video.name}</p>
            ) : null}
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close trailer"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition-colors hover:bg-white/15"
          >
            <CloseIcon className="h-5 w-5" />
          </button>
        </div>

        <div className="relative aspect-video w-full overflow-hidden rounded-3xl border border-white/10 bg-black">
          <iframe
            src={embedUrl}
            title={video.name || `${movieTitle || 'Movie'} trailer`}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="absolute inset-0 h-full w-full border-0"
          />
        </div>
      </div>
    </div>
  );
}
