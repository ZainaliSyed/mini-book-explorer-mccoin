import { useEffect, useState } from 'react';

/**
 * Returns `value` after `delay` milliseconds of stable input.
 *
 * Used to throttle search-as-you-type without firing a request on every
 * keystroke. Stale timers are cleared when `value` or `delay` changes, so
 * the latest value always wins.
 */
export const useDebouncedValue = <T>(value: T, delay: number): T => {
  const [debounced, setDebounced] = useState<T>(value);

  useEffect(() => {
    const id = setTimeout(() => {
      setDebounced(value);
    }, delay);
    return () => {
      clearTimeout(id);
    };
  }, [value, delay]);

  return debounced;
};
