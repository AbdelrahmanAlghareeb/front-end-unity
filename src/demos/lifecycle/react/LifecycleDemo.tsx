import { useCallback, useState } from 'react';
import { LifecycleChild } from './LifecycleChild';

export function LifecycleDemo() {
  const [count, setCount] = useState(0);
  const [show, setShow] = useState(true);
  const [entries, setEntries] = useState<string[]>([]);

  // Stable function, so the child's effects don't re-run because of it
  const log = useCallback((m: string) => setEntries((e) => [...e, m]), []);

  return (
    <>
      <div className="row">
        <button type="button" onClick={() => setCount((n) => n + 1)}>
          Change input
        </button>
        <button type="button" onClick={() => setShow((s) => !s)}>
          {show ? 'Unmount child' : 'Mount child'}
        </button>
        <button type="button" onClick={() => setEntries([])}>
          Clear log
        </button>
      </div>
      {show && <LifecycleChild count={count} log={log} />}
      <ol className="log">
        {entries.map((entry, i) => (
          <li key={i}>{entry}</li>
        ))}
      </ol>
    </>
  );
}
