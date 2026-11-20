import { useState } from 'react';
import type { Contact } from '../../../shared/contacts';
import styles from './ContactCard.module.css';

type Props = {
  // Input from the parent
  contact: Contact;
  // Event to the parent: a callback prop
  onFavouriteChange?: (value: boolean) => void;
};

export function ContactCard({ contact, onFavouriteChange }: Props) {
  // Local state, starts from the prop
  const [favourite, setFavourite] = useState(contact.favourite);

  // Derived value: just compute it during render
  const subtitle = `${contact.role} · ${contact.email}`;

  function toggle() {
    const next = !favourite;
    setFavourite(next);
    onFavouriteChange?.(next);
  }

  return (
    <article className={`card ${favourite ? 'favourite' : ''}`}>
      <div>
        <h3 className={styles.name}>{contact.name}</h3>
        <p>{subtitle}</p>
      </div>
      <button type="button" onClick={toggle} aria-pressed={favourite}>
        {favourite ? '★ Favourite' : '☆ Add to favourites'}
      </button>
    </article>
  );
}
