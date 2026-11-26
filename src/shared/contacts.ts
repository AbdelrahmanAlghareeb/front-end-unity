/**
 * The "Contacts" mini-app used as the example on every page.
 * All four frameworks import these types and seed data, so the demos only
 * differ in framework code, never in data.
 */
export type Role = 'friend' | 'family' | 'work' | 'other';

export interface Contact {
  id: number;
  name: string;
  email: string;
  phone: string;
  role: Role;
  favourite: boolean;
  tags: string[];
}

/** Shape of the add/edit form (no id until saved). */
export type ContactDraft = Omit<Contact, 'id'>;

/** What the form demos send: tags are optional (the forms MVP has no tag input). */
export type ContactInput = Omit<ContactDraft, 'tags'> & { tags?: string[] };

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
    tags: ['math'],
  },
  {
    id: 2,
    name: 'Alan Turing',
    email: 'alan@example.com',
    phone: '+44 20 7946 0002',
    role: 'work',
    favourite: false,
    tags: ['math', 'crypto'],
  },
  {
    id: 3,
    name: 'Grace Hopper',
    email: 'grace@example.com',
    phone: '+1 202 555 0103',
    role: 'friend',
    favourite: true,
    tags: ['compilers'],
  },
  {
    id: 4,
    name: 'Linus Torvalds',
    email: 'linus@example.com',
    phone: '+1 503 555 0104',
    role: 'other',
    favourite: false,
    tags: ['kernel'],
  },
  {
    id: 5,
    name: 'Margaret Hamilton',
    email: 'margaret@example.com',
    phone: '+1 617 555 0105',
    role: 'family',
    favourite: false,
    tags: ['apollo'],
  },
];

/** Read the Contact fields from a native <form> (uncontrolled forms, actions). */
export const contactFromFormData = (data: FormData): ContactInput => ({
  name: String(data.get('name') ?? ''),
  email: String(data.get('email') ?? ''),
  phone: String(data.get('phone') ?? ''),
  role: (data.get('role') as Role | null) ?? 'friend',
  favourite: data.get('favourite') === 'on',
});
