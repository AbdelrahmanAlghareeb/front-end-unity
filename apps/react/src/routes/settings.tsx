import { useSession } from '../session';

// This module is loaded only when /settings is visited (route `lazy`)
export function Component() {
  const { compact, setCompact } = useSession();
  return (
    <>
      <h1>Settings</h1>
      <label className="check">
        <input type="checkbox" checked={compact} onChange={(e) => setCompact(e.target.checked)} />{' '}
        Compact list
      </label>
      <p className="muted">This page's code was loaded on demand.</p>
    </>
  );
}
