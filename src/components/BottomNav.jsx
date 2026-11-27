import { NavLink } from 'react-router-dom';
import { useLibrary } from '../context/LibraryContext';
import { BookmarkIcon, HeartIcon, HomeIcon, SearchIcon } from './Icons';

function formatBadgeCount(count) {
  return count > 99 ? '99+' : String(count);
}

export function BottomNav() {
  const { favourites, watchlist } = useLibrary();

  const navItems = [
    { to: '/', label: 'Home', end: true, icon: HomeIcon, count: 0 },
    { to: '/search', label: 'Search', end: false, icon: SearchIcon, count: 0 },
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
    <nav
      aria-label="Mobile navigation"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-[#111111]/95 px-2 pt-2 pb-[calc(0.5rem+env(safe-area-inset-bottom))] backdrop-blur-xl md:hidden"
    >
      <div className="mx-auto grid max-w-md grid-cols-4 gap-1">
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
                `relative flex min-h-[48px] flex-col items-center justify-center gap-1 rounded-2xl px-1 py-1.5 text-[11px] font-semibold transition-colors duration-200 ${
                  isActive
                    ? 'bg-white text-black'
                    : 'text-[#8f8f8f] hover:bg-white/5 hover:text-white'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span className="relative flex items-center justify-center">
                    <Icon className="h-5 w-5" />
                    {item.count > 0 ? (
                      <span
                        aria-hidden="true"
                        className={`absolute -right-3 -top-1.5 flex min-w-[18px] items-center justify-center rounded-full px-1 py-0.5 text-[9px] font-extrabold leading-none tabular-nums ${
                          isActive
                            ? 'bg-[#141414] text-white'
                            : 'bg-white text-black'
                        }`}
                      >
                        {formatBadgeCount(item.count)}
                      </span>
                    ) : null}
                  </span>
                  <span className="truncate leading-none">{item.label}</span>
                </>
              )}
            </NavLink>
          );
        })}
      </div>
    </nav>
  );
}
