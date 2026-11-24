import { useState } from 'react';
import { roles, seedContacts, type Role } from '../../../shared/contacts';

type Filter = Role | 'all';

const filters: Filter[] = ['all', ...roles];

// No switch in JSX: a lookup object (or a function with a switch) does the job
const icons: Record<Role, string> = { family: '🏠', work: '💼', friend: '🙂', other: '👤' };

export function ContactDirectory() {
  const [filter, setFilter] = useState<Filter>('all');
  const visible = seedContacts.filter((c) => filter === 'all' || c.role === filter);

  return (
    <>
      <div className="row" role="group" aria-label="Filter by role">
        {filters.map((f) => (
          <button key={f} type="button" aria-pressed={filter === f} onClick={() => setFilter(f)}>
            {f}
          </button>
        ))}
      </div>

      <ul className="plain">
        {visible.map((c, i) => (
          <li key={c.id}>
            {i + 1}. {icons[c.role]} {c.name}{' '}
            {c.favourite ? <strong>★</strong> : <small>(not a favourite)</small>}
          </li>
        ))}
        {visible.length === 0 && <li>No {filter} contacts</li>}
      </ul>
    </>
  );
}
