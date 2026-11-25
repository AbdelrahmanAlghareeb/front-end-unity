import { useEffect, useRef } from 'react';

export function RenderChild({ name }: { name: string }) {
  // This function body *is* the render. Count how often it runs.
  const renders = useRef(-1);
  renders.current++;

  const out = useRef<HTMLOutputElement>(null);
  // No dependency array: runs after every render. Write to the DOM directly
  // so showing the count doesn't cause another render.
  useEffect(() => {
    out.current!.textContent = String(renders.current);
  });

  return (
    <p>
      Child shows: <strong>{name}</strong> · re-rendered <output ref={out}>0</output> times
    </p>
  );
}
