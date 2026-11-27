import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { MissingKey } from './components/MissingKey';
import { LibraryProvider } from './context/LibraryContext';
import { AppLayout } from './layouts/AppLayout';
import { Favourites } from './pages/Favourites';
import { Home } from './pages/Home';
import { MovieDetails } from './pages/MovieDetails';
import { NotFound } from './pages/NotFound';
import { Search } from './pages/Search';
import { Watchlist } from './pages/Watchlist';
import { hasValidApiKey } from './utils/tmdb';

export default function App() {
  if (!hasValidApiKey()) {
    return <MissingKey />;
  }

  return (
    <LibraryProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<AppLayout />}>
            <Route index element={<Home />} />
            <Route path="search" element={<Search />} />
            <Route path="movie/:id" element={<MovieDetails />} />
            <Route path="favourites" element={<Favourites />} />
            <Route path="watchlist" element={<Watchlist />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </LibraryProvider>
  );
}
