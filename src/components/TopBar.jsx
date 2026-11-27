import { Link } from 'react-router-dom';
import { LogoMark } from './Icons';
import { SearchBar } from './SearchBar';

export function TopBar() {
  return (
    <header className="mb-6 flex items-center justify-between gap-3 sm:mb-8 sm:gap-6">
      <Link
        to="/"
        className="flex shrink-0 items-center gap-2.5 text-white transition-opacity hover:opacity-85"
      >
        <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#141414] md:hidden">
          <LogoMark className="h-5 w-5" />
        </span>
        <span className="hidden whitespace-nowrap text-lg font-extrabold tracking-tight text-white sm:inline sm:text-xl">
          Movie Search App
        </span>
      </Link>

      <div className="flex min-w-0 flex-1 justify-end">
        <SearchBar />
      </div>
    </header>
  );
}
