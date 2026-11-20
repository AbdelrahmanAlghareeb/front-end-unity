import { useState } from 'react';
import { seedContacts as contacts } from '../../../shared/contacts';

export function ContactSearch() {
  const [query, setQuery] = useState('');
  const [onlyFavourites, setOnlyFavourites] = useState(false);

  // Derived: computed on every render
  const results = contacts.filter(
    (c) => c.name.toLowerCase().includes(query.toLowerCase()) && (!onlyFavourites || c.favourite),
  );

  return (
    <>
      <div className="row">
        {/* "two-way" = value in + onChange out (a controlled input) */}
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search contacts"
          aria-label="Search"
        />
        {/* property + event binding */}
        <button type="button" disabled={!query} onClick={() => setQuery('')}>
          Clear
        </button>
      </div>
      <label className="check">
        <input
          type="checkbox"
          checked={onlyFavourites}
          onChange={(e) => setOnlyFavourites(e.target.checked)}
        />{' '}
        Favourites only
      </label>

      {/* text binding */}
      <p>
        {results.length} of {contacts.length} contacts
      </p>

      {/* attribute binding */}
      <ul className="plain" aria-label={`${results.length} results`}>
        {results.map((c) => (
          // class + style binding
          <li
            key={c.id}
            className={c.favourite ? 'favourite' : ''}
            style={{ fontWeight: c.favourite ? 600 : 400 }}
          >
            {c.name}
          </li>
        ))}
        {results.length === 0 && <li>No matches for "{query}"</li>}
      </ul>
    </>
  );
}
