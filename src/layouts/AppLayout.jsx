import { useEffect } from 'react';
import { Outlet, useLocation, useMatch } from 'react-router-dom';
import { BottomNav } from '../components/BottomNav';
import { Sidebar } from '../components/Sidebar';
import { TopBar } from '../components/TopBar';

export function AppLayout() {
  const { pathname } = useLocation();
  const isMovieDetails = Boolean(useMatch('/movie/:id'));

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);

  return (
    <div className="min-h-[100dvh] w-full bg-[#0a0a0a] text-[#f5f5f5]">
      <div className="mx-auto flex w-full max-w-[1600px] gap-6 px-4 pt-4 pb-24 sm:px-6 sm:pt-5 md:pb-8 lg:px-8">
        <Sidebar />

        <div className="flex min-w-0 flex-1 flex-col">
          {!isMovieDetails ? <TopBar /> : null}

          <main className="min-w-0 flex-1">
            <Outlet />
          </main>
        </div>
      </div>

      <BottomNav />
    </div>
  );
}
