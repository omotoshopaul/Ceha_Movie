import { useCallback, useEffect, useRef, useState } from 'react';

function readStoredValue(key, initialValue, sanitize) {
  if (typeof window === 'undefined') {
    return typeof initialValue === 'function' ? initialValue() : initialValue;
  }
  try {
    const raw = window.localStorage.getItem(key);
    if (raw === null) {
      return typeof initialValue === 'function' ? initialValue() : initialValue;
    }
    const parsed = JSON.parse(raw);
    return typeof sanitize === 'function' ? sanitize(parsed) : parsed;
  } catch {
    return typeof initialValue === 'function' ? initialValue() : initialValue;
  }
}

export function useLocalStorage(key, initialValue, sanitize) {
  const sanitizeRef = useRef(sanitize);
  sanitizeRef.current = sanitize;

  const [storedValue, setStoredValue] = useState(() =>
    readStoredValue(key, initialValue, sanitize)
  );

  const setValue = useCallback(
    (valueOrUpdater) => {
      setStoredValue((prev) => {
        const nextRaw =
          typeof valueOrUpdater === 'function' ? valueOrUpdater(prev) : valueOrUpdater;
        const next =
          typeof sanitizeRef.current === 'function' ? sanitizeRef.current(nextRaw) : nextRaw;
        try {
          window.localStorage.setItem(key, JSON.stringify(next));
        } catch {
          // Ignore storage quota or private mode errors gracefully
        }
        return next;
      });
    },
    [key]
  );

  useEffect(() => {
    function handleStorage(event) {
      if (event.storageArea !== window.localStorage) {
        return;
      }
      if (event.key !== null && event.key !== key) {
        return;
      }
      setStoredValue(readStoredValue(key, initialValue, sanitizeRef.current));
    }

    window.addEventListener('storage', handleStorage);
    return () => {
      window.removeEventListener('storage', handleStorage);
    };
  }, [key, initialValue]);

  return [storedValue, setValue];
}
