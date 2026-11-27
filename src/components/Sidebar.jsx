import { Link, NavLink } from 'react-router-dom';
import { useLibrary } from '../context/LibraryContext';
import { BookmarkIcon, HeartIcon, HomeIcon, LogoMark, SearchIcon } from './Icons';

function formatBadgeCount(count) {
  return count > 99 ? '99+' : String(count);
}

export function Sidebar() {
  const { favourites, watchlist } = useLibrary();

  const navItems = [
    {
      to: '/',
      label: 'Home',
      end: true,
      icon: HomeIcon,
      count: 0,
    },
    {
      to: '/search',
      label: 'Search',
      end: false,
      icon: SearchIcon,
      count: 0,
    },
    {
      to: '/favourites',
      label: 'Favourites',
      end: false,
      icon: HeartIcon,
      count: favourites.length,
    },
    {
      to: '/watchlist',
      label: 'Watchlist',
      end: false,
      icon: BookmarkIcon,
      count: watchlist.length,
    },
  ];

  return (
    <aside
      aria-label="Primary navigation"
      className="hidden md:sticky md:top-5 md:flex md:h-[calc(100dvh-2.5rem)] md:w-[76px] md:shrink-0 md:flex-col md:items-center md:justify-between md:rounded-[32px] md:border md:border-white/10 md:bg-[#141414]/90 md:py-5 md:shadow-2xl md:backdrop-blur-xl"
    >
      <Link
        to="/"
        aria-label="Movie Search App Home"
        className="flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-white/5 text-white transition-transform duration-200 hover:scale-105 hover:bg-white/10"
      >
        <LogoMark className="h-5 w-5" />
      </Link>

      <nav className="flex flex-col items-center gap-3" aria-label="Main sections">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              aria-label={
                item.count > 0 ? `${item.label} (${item.count} saved)` : item.label
              }
              className={({ isActive }) =>
                `group relative flex h-12 w-12 items-center justify-center rounded-full transition-all duration-200 ${
                  isActive
                    ? 'bg-white text-black shadow-lg'
                    : 'text-[#8f8f8f] hover:bg-white/10 hover:text-white'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <Icon className="h-5 w-5" filled={false} />
                  {item.count > 0 ? (
                    <span
                      aria-hidden="true"
                      className={`absolute -right-1 -top-1 flex min-w-[20px] items-center justify-center rounded-full px-1.5 py-0.5 text-[10px] font-extrabold leading-none tabular-nums shadow-sm ${
                        isActive
                          ? 'border border-white/20 bg-[#141414] text-white'
                          : 'bg-white text-black'
                      }`}
                    >
                      {formatBadgeCount(item.count)}
                    </span>
                  ) : null}

                  <span
                    role="tooltip"
                    className="pointer-events-none absolute left-[calc(100%+14px)] z-40 whitespace-nowrap rounded-full border border-white/15 bg-[#1c1c1c] px-3 py-1.5 text-xs font-semibold text-white opacity-0 shadow-xl transition-opacity duration-150 group-hover:opacity-100 group-focus-visible:opacity-100"
                  >
                    {item.label}
                  </span>
                </>
              )}
            </NavLink>
          );
        })}
      </nav>

      <div className="h-8 w-8" aria-hidden="true" />
    </aside>
  );
}
