import type { ReactNode } from 'react';
import type { Contact } from '../../../shared/contacts';

type Props = {
  contacts: Contact[];
  header?: ReactNode; // a "named slot" is just a prop holding JSX
  renderItem?: (contact: Contact) => ReactNode; // a "render prop"
  children?: ReactNode; // the default slot
};

export function ContactList({ contacts, header = 'Contacts', renderItem, children }: Props) {
  return (
    <section
      style={{
        display: 'grid',
        gap: '.5rem',
        padding: '.75rem',
        border: '1px solid var(--sl-color-gray-5)',
        borderRadius: '.5rem',
      }}
    >
      <header>{header}</header>
      <ul className="plain">
        {contacts.map((c) => (
          <li key={c.id}>{renderItem ? renderItem(c) : c.name}</li>
        ))}
      </ul>
      <footer>{children}</footer>
    </section>
  );
}
