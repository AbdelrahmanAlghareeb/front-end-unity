/** The Contacts data model shared by the four example apps. */
export type Role = 'friend' | 'family' | 'work' | 'other';

export interface Contact {
  id: number;
  name: string;
  email: string;
  phone: string;
  role: Role;
  favourite: boolean;
}

/** What the add form sends: everything except the id. */
export type ContactInput = Omit<Contact, 'id'>;

export const roles = ['friend', 'family', 'work', 'other'] as const satisfies readonly Role[];

export const emptyContact = (): ContactInput => ({
  name: '',
  email: '',
  phone: '',
  role: 'friend',
  favourite: false,
});

export const seedContacts: Contact[] = [
  {
    id: 1,
    name: 'Ada Lovelace',
    email: 'ada@example.com',
    phone: '+44 20 7946 0001',
    role: 'work',
    favourite: true,
  },
  {
    id: 2,
    name: 'Alan Turing',
    email: 'alan@example.com',
    phone: '+44 20 7946 0002',
    role: 'work',
    favourite: false,
  },
  {
    id: 3,
    name: 'Grace Hopper',
    email: 'grace@example.com',
    phone: '+1 202 555 0103',
    role: 'friend',
    favourite: true,
  },
  {
    id: 4,
    name: 'Linus Torvalds',
    email: 'linus@example.com',
    phone: '+1 503 555 0104',
    role: 'other',
    favourite: false,
  },
  {
    id: 5,
    name: 'Margaret Hamilton',
    email: 'margaret@example.com',
    phone: '+1 617 555 0105',
    role: 'family',
    favourite: false,
  },
];
