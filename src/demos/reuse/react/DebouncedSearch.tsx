import { useState } from 'react';
import { seedContacts } from '../../../shared/contacts';
import { useDebounced } from './useDebounced';

export function DebouncedSearch() {
  const [query, setQuery] = useState('');
  const search = useDebounced(query, 400);
  const results = seedContacts.filter((c) => c.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <>
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search contacts"
        aria-label="Search"
      />
      <p className="hint">
        Typed: "{query}" · Searching for: "{search}"
      </p>
      <ul className="plain">
        {results.map((c) => (
          <li key={c.id}>{c.name}</li>
        ))}
      </ul>
    </>
  );
}
