import { seedContacts as contacts } from '../../../shared/contacts';
import { useFavourites } from './favourites';

// Two components that don't know about each other, sharing one store

function FavHeader() {
  // A selector: this component re-renders only when the count changes
  const count = useFavourites((s) => s.ids.size);
  return <p className="result">★ {count} favourites</p>;
}

function FavList() {
  const ids = useFavourites((s) => s.ids);
  const toggle = useFavourites((s) => s.toggle);
  return (
    <ul className="plain">
      {contacts.map((c) => (
        <li key={c.id} className="row">
          <button type="button" onClick={() => toggle(c.id)} aria-pressed={ids.has(c.id)}>
            {ids.has(c.id) ? '★' : '☆'}
          </button>
          {c.name}
        </li>
      ))}
    </ul>
  );
}

export function StateDemo() {
  return (
    <>
      <FavHeader />
      <FavList />
    </>
  );
}
