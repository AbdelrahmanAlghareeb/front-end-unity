import { useMemo, useState } from 'react';
import { seedContacts, type Contact } from '../../../shared/contacts';

export function Favourites() {
  // State: setting a new value re-renders the component
  const [contacts, setContacts] = useState<Contact[]>(seedContacts);

  // Derived: plain calculations during render are usually enough…
  const count = contacts.filter((c) => c.favourite).length;
  // …useMemo caches an expensive one between renders
  const names = useMemo(
    () =>
      contacts
        .filter((c) => c.favourite)
        .map((c) => c.name.split(' ')[0])
        .sort()
        .join(', '),
    [contacts],
  );

  // React compares by reference: always create new arrays/objects
  const toggle = (id: number) =>
    setContacts((list) => list.map((c) => (c.id === id ? { ...c, favourite: !c.favourite } : c)));

  const add = () =>
    setContacts((list) => [
      ...list,
      {
        id: list.length + 101,
        name: `New Person ${list.length + 1}`,
        email: '',
        phone: '',
        role: 'other',
        favourite: true,
        tags: [],
      },
    ]);

  return (
    <>
      <p>
        {count} favourites: {names || 'none'}
      </p>
      <ul className="plain">
        {contacts.map((c) => (
          <li key={c.id} className="row">
            <button type="button" onClick={() => toggle(c.id)} aria-pressed={c.favourite}>
              {c.favourite ? '★' : '☆'}
            </button>
            {c.name}
          </li>
        ))}
      </ul>
      <button type="button" onClick={add}>
        Add contact
      </button>
    </>
  );
}
