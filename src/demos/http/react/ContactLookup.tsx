import { useEffect, useState } from 'react';
import { listContacts } from '../../../shared/api';
import type { Contact } from '../../../shared/contacts';

export function ContactLookup() {
  const [query, setQuery] = useState('');
  const [fail, setFail] = useState(false);
  const [reloads, setReloads] = useState(0);

  const [contacts, setContacts] = useState<Contact[] | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  // Fetch whenever the inputs change. The cleanup aborts the previous
  // request, so a slow old response can't overwrite a newer one.
  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError(null);
    listContacts(query, { fail, signal: controller.signal })
      .then(setContacts)
      .catch((e: Error) => {
        if (!controller.signal.aborted) setError(e);
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });
    return () => controller.abort();
  }, [query, fail, reloads]);

  return (
    <>
      <div className="row">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search contacts"
          aria-label="Search"
        />
        <label className="check">
          <input type="checkbox" checked={fail} onChange={(e) => setFail(e.target.checked)} />{' '}
          Simulate server error
        </label>
        <button type="button" onClick={() => setReloads((n) => n + 1)}>
          Reload
        </button>
      </div>

      {loading && <p className="hint">Loading…</p>}
      {error ? (
        <p className="error">Failed: {error.message}</p>
      ) : (
        contacts && (
          <ul className="plain">
            {contacts.map((c) => (
              <li key={c.id}>{c.name}</li>
            ))}
            {contacts.length === 0 && <li>No matches</li>}
          </ul>
        )
      )}
    </>
  );
}
