import { useState } from 'react';
import { seedContacts as contacts } from '../../../shared/contacts';
import { ContactRow } from './ContactRow';

export function ContactPicker() {
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const selected = contacts.find((c) => c.id === selectedId);

  return (
    <>
      <div className="row">
        {contacts.map((c) => (
          <ContactRow
            key={c.id}
            contact={c}
            selected={c.id === selectedId}
            onPick={setSelectedId}
          />
        ))}
      </div>
      {selected && (
        <p className="result">
          {selected.name} · {selected.email} · {selected.phone}
        </p>
      )}
    </>
  );
}
