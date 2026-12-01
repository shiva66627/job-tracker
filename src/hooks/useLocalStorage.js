import { useCallback, useEffect, useRef, useState } from 'react';

const identity = (value) => value;

function readStorage(key, fallback, sanitize) {
  try {
    const raw = window.localStorage.getItem(key);
    if (raw === null) return fallback;
    return sanitize(JSON.parse(raw));
  } catch {
    return fallback;
  }
}

/**
 * useState that is persisted to localStorage under `key`.
 * `fallback` and `sanitize` must be stable references (module-level constants).
 *
 * Returns [value, setValue, error]:
 * - setValue accepts a value or an updater function, like useState's setter,
 *   and writes the new value to localStorage immediately.
 * - error is a message when saving failed (e.g. storage full or disabled), otherwise null.
 */
export function useLocalStorage(key, fallback, sanitize = identity) {
  const [value, setValue] = useState(() => readStorage(key, fallback, sanitize));
  const [error, setError] = useState(null);
  const valueRef = useRef(value);

  const setStoredValue = useCallback(
    (next) => {
      const resolved = typeof next === 'function' ? next(valueRef.current) : next;
      valueRef.current = resolved;
      setValue(resolved);
      try {
        window.localStorage.setItem(key, JSON.stringify(resolved));
        setError(null);
      } catch {
        setError('Your changes could not be saved. Browser storage may be full or disabled.');
      }
    },
    [key],
  );

  // Keep multiple open tabs in sync.
  useEffect(() => {
    function handleStorage(event) {
      if (event.storageArea !== window.localStorage) return;
      if (event.key !== key && event.key !== null) return; // null = storage was cleared
      const next = readStorage(key, fallback, sanitize);
      valueRef.current = next;
      setValue(next);
    }
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, [key, fallback, sanitize]);

  return [value, setStoredValue, error];
}
