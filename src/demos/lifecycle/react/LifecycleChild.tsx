import { useEffect, useLayoutEffect } from 'react';

type Props = { count: number; log: (message: string) => void };

export function LifecycleChild({ count, log }: Props) {
  // No "setup" hook: this whole function runs on every render.

  // Runs after the DOM is updated but before the browser paints
  useLayoutEffect(() => {
    log('useLayoutEffect []: mounted, before paint');
    return () => log('useLayoutEffect cleanup: unmounting');
  }, [log]);

  // [] = run once after mount; the returned function runs on unmount
  useEffect(() => {
    log('useEffect []: mounted');
    return () => log('useEffect [] cleanup: unmounted');
  }, [log]);

  // [count] = run after mount and whenever count changes
  useEffect(() => {
    log(`useEffect [count]: count is ${count}`);
    return () => log(`useEffect [count] cleanup: count was ${count}`);
  }, [count, log]);

  return <p>Child sees count = {count}</p>;
}
