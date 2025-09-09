import { useRef, useCallback } from 'react';

export function useDebounce<TArgs extends unknown[]>(
  callback: (...args: TArgs) => void,
  delay: number
) {
  const timer = useRef<number | undefined>(undefined);

  const debouncedFn = useCallback(
    (...args: TArgs) => {
      if (timer.current !== undefined) {
        clearTimeout(timer.current);
      }
      timer.current = window.setTimeout(() => {
        callback(...args);
      }, delay);
    },
    [callback, delay]
  );

  return debouncedFn;
}
