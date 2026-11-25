/**
 * Fake REST API for the Contacts demos, served in the browser by MSW.
 *
 *   GET    /api/contacts?q=        list (optional name/email search; &fail → 500)
 *   GET    /api/contacts/:id       one contact
 *   POST   /api/contacts           create   → 201, 409 if email exists
 *   PUT    /api/contacts/:id       update
 *   DELETE /api/contacts/:id       delete   → 204
 *   GET    /api/email-available?email=   async validation → { available }
 */
import { delay, http, HttpResponse } from 'msw';
import { seedContacts, type Contact, type ContactDraft } from '../contacts';

let contacts: Contact[] = structuredClone(seedContacts);
let nextId = Math.max(...contacts.map((c) => c.id)) + 1;

/** Restore seed data (used by tests and the "reset demo" button). */
export const resetContacts = () => {
  contacts = structuredClone(seedContacts);
  nextId = Math.max(...contacts.map((c) => c.id)) + 1;
};

const emailTaken = (email: string, exceptId?: number) =>
  contacts.some((c) => c.email.toLowerCase() === email.toLowerCase() && c.id !== exceptId);

const notFound = () => HttpResponse.json({ message: 'Contact not found' }, { status: 404 });

export const handlers = [
  http.get('/api/contacts', async ({ request }) => {
    await delay(500);
    const params = new URL(request.url).searchParams;
    if (params.has('fail')) {
      return HttpResponse.json({ message: 'The server is having a bad day' }, { status: 500 });
    }
    const q = params.get('q')?.toLowerCase() ?? '';
    return HttpResponse.json(
      contacts.filter((c) => c.name.toLowerCase().includes(q) || c.email.includes(q)),
    );
  }),

  http.get('/api/contacts/:id', async ({ params }) => {
    await delay(200);
    const contact = contacts.find((c) => c.id === Number(params.id));
    return contact ? HttpResponse.json(contact) : notFound();
  }),

  http.post('/api/contacts', async ({ request }) => {
    await delay(400);
    const draft = (await request.json()) as ContactDraft;
    if (emailTaken(draft.email)) {
      return HttpResponse.json({ message: 'Email already exists' }, { status: 409 });
    }
    const contact: Contact = { ...draft, id: nextId++ };
    contacts.push(contact);
    return HttpResponse.json(contact, { status: 201 });
  }),

  http.put('/api/contacts/:id', async ({ params, request }) => {
    await delay(400);
    const id = Number(params.id);
    const index = contacts.findIndex((c) => c.id === id);
    if (index === -1) return notFound();
    const draft = (await request.json()) as ContactDraft;
    if (emailTaken(draft.email, id)) {
      return HttpResponse.json({ message: 'Email already exists' }, { status: 409 });
    }
    contacts[index] = { ...draft, id };
    return HttpResponse.json(contacts[index]);
  }),

  http.delete('/api/contacts/:id', async ({ params }) => {
    await delay(200);
    contacts = contacts.filter((c) => c.id !== Number(params.id));
    return new HttpResponse(null, { status: 204 });
  }),

  http.get('/api/email-available', async ({ request }) => {
    await delay(500);
    const email = new URL(request.url).searchParams.get('email') ?? '';
    return HttpResponse.json({ available: !emailTaken(email) });
  }),
];
