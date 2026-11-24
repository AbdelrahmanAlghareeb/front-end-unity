import { seedContacts } from '../../../shared/contacts';
import { ContactList } from './ContactList';

const contacts = seedContacts.filter((c) => c.favourite);

export function ProjectionDemo() {
  return (
    <ContactList
      contacts={contacts}
      header={<strong>Favourites ({contacts.length})</strong>}
      renderItem={(contact) => (
        <>
          ★ {contact.name} <small>{contact.email}</small>
        </>
      )}
    >
      <button type="button">Add favourite</button>
    </ContactList>
  );
}
