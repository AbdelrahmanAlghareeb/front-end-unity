/**
 * An in-memory "database". The SPA apps reach it through the mock API
 * (mocks.ts, in the browser); the SvelteKit app uses it on its server.
 * Data resets when the page (SPA) or the server (SvelteKit) restarts.
 */
import { seedContacts, type Contact, type ContactInput } from './contacts';

let contacts: Contact[] = structuredClone(seedContacts);
let nextId = Math.max(...contacts.map((c) => c.id)) + 1;

const matches = (c: Contact, q: string) =>
  c.name.toLowerCase().includes(q) || c.email.toLowerCase().includes(q);

export const db = {
  list(q = '') {
    return contacts.filter((c) => matches(c, q.toLowerCase()));
  },
  get(id: number) {
    return contacts.find((c) => c.id === id);
  },
  emailTaken(email: string, exceptId?: number) {
    return contacts.some((c) => c.email.toLowerCase() === email.toLowerCase() && c.id !== exceptId);
  },
  create(input: ContactInput) {
    const contact = { ...input, id: nextId++ };
    contacts.push(contact);
    return contact;
  },
  update(id: number, patch: Partial<ContactInput>) {
    const contact = contacts.find((c) => c.id === id);
    if (contact) Object.assign(contact, patch);
    return contact;
  },
  remove(id: number) {
    contacts = contacts.filter((c) => c.id !== id);
  },
};
