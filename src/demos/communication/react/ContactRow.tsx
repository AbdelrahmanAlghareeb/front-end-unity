import type { Contact } from '../../../shared/contacts';

type Props = {
  contact: Contact; // data in
  selected?: boolean;
  onPick: (id: number) => void; // "event" out = a function prop
};

export function ContactRow({ contact, selected = false, onPick }: Props) {
  return (
    <button type="button" aria-pressed={selected} onClick={() => onPick(contact.id)}>
      {selected ? '▶' : ''} {contact.name}
    </button>
  );
}
