import { useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { useDebounce } from '../hooks/useDebounce';
import { CloseIcon, SearchIcon } from './Icons';

export function SearchBar() {
  const location = useLocation();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  const isSearchPage = location.pathname === '/search';
  const urlQuery = isSearchPage ? searchParams.get('q') || '' : '';

  const [inputValue, setInputValue] = useState(urlQuery);
  const userEditedRef = useRef(false);
  const inputRef = useRef(null);

  const debouncedValue = useDebounce(inputValue, 400);

  useEffect(() => {
    if (isSearchPage) {
      setInputValue(urlQuery);
    } else {
      setInputValue('');
    }
    userEditedRef.current = false;
  }, [isSearchPage, urlQuery]);

  useEffect(() => {
    if (!userEditedRef.current) {
      return;
    }

    const trimmed = debouncedValue.trim();

    if (trimmed) {
      if (!isSearchPage || trimmed !== urlQuery.trim()) {
        navigate(`/search?q=${encodeURIComponent(trimmed)}&page=1`, {
          replace: true,
        });
      }
    } else if (isSearchPage && urlQuery) {
      navigate('/search', { replace: true });
    }

    userEditedRef.current = false;
  }, [debouncedValue, isSearchPage, navigate, urlQuery]);

  function handleChange(event) {
    userEditedRef.current = true;
    setInputValue(event.target.value);
  }

  function handleSubmit(event) {
    event.preventDefault();
    userEditedRef.current = false;
    const trimmed = inputValue.trim();
    if (trimmed) {
      navigate(`/search?q=${encodeURIComponent(trimmed)}&page=1`);
    } else {
      navigate('/search');
    }
  }

  function handleClear() {
    userEditedRef.current = false;
    setInputValue('');
    if (isSearchPage) {
      navigate('/search', { replace: true });
    }
    inputRef.current?.focus();
  }

  return (
    <form
      role="search"
      onSubmit={handleSubmit}
      className="relative flex w-full min-w-0 max-w-md items-center"
    >
      <label htmlFor="global-movie-search" className="sr-only">
        Search movies
      </label>

      <span className="pointer-events-none absolute left-4 flex items-center text-[#8f8f8f]">
        <SearchIcon className="h-4 w-4" />
      </span>

      <input
        ref={inputRef}
        id="global-movie-search"
        type="search"
        value={inputValue}
        onChange={handleChange}
        placeholder="Search movies…"
        autoComplete="off"
        enterKeyHint="search"
        className="h-11 w-full min-w-0 rounded-full border border-white/10 bg-[#141414] pl-11 pr-11 text-sm font-medium text-[#f5f5f5] placeholder:text-[#8f8f8f] transition-colors duration-200 hover:border-white/20 focus:border-white/35 focus:bg-[#191919] focus:outline-none [&::-webkit-search-cancel-button]:hidden"
      />

      {inputValue ? (
        <button
          type="button"
          onClick={handleClear}
          aria-label="Clear search"
          className="absolute right-1.5 flex h-9 w-9 items-center justify-center rounded-full text-[#8f8f8f] transition-colors hover:bg-white/10 hover:text-white"
        >
          <CloseIcon className="h-4 w-4" />
        </button>
      ) : null}
    </form>
  );
}
