import { useEffect, useState } from 'react';

/** A custom hook: a function starting with "use" that calls other hooks. */
export function useDebounced<T>(value: T, ms: number): T {
  const [result, setResult] = useState(value);
  useEffect(() => {
    const timer = setTimeout(() => setResult(value), ms);
    return () => clearTimeout(timer);
  }, [value, ms]);
  return result;
}
