import { useEffect, useState } from 'react';
import { FilmIcon } from './Icons';

export function ImageWithFallback({
  src,
  mobileSrc,
  alt = '',
  className = '',
  fallbackClassName = '',
  iconClassName = 'h-9 w-9 text-white/25',
  loading = 'lazy',
  fallback = null,
}) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src, mobileSrc]);

  if (!src || failed) {
    if (fallback) {
      return fallback;
    }
    return (
      <div
        className={`flex h-full w-full items-center justify-center bg-[#181818] ${fallbackClassName}`}
        aria-hidden={alt === '' ? 'true' : undefined}
        role={alt !== '' ? 'img' : undefined}
        aria-label={alt !== '' ? alt : undefined}
      >
        <FilmIcon className={iconClassName} />
      </div>
    );
  }

  if (mobileSrc) {
    return (
      <picture className="block h-full w-full">
        <source media="(max-width: 767px)" srcSet={mobileSrc} />
        <img
          src={src}
          alt={alt}
          loading={loading}
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className={className}
        />
      </picture>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
