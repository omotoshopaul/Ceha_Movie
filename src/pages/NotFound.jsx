import { useEffect } from 'react';
import { EmptyState } from '../components/EmptyState';
import { FilmIcon } from '../components/Icons';

export function NotFound() {
  useEffect(() => {
    document.title = 'Page Not Found — Movie Search App';
  }, []);

  return (
    <section aria-label="Page not found" className="py-4">
      <EmptyState
        icon={<FilmIcon className="h-8 w-8" />}
        title="404 — Page not found"
        description="The page you're looking for doesn't exist or may have moved."
        actionLabel="Back to Home"
        actionTo="/"
      />
    </section>
  );
}
