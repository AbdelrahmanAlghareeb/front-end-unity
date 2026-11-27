/**
 * Fake REST API for the SPA apps (Angular, Vue, React), served in the
 * browser by MSW from public/mockServiceWorker.js.
 *
 *   GET    /api/contacts?q=          list
 *   GET    /api/contacts/:id         one contact (404 if missing)
 *   POST   /api/contacts             create (409 if the email exists)
 *   PATCH  /api/contacts/:id         update fields (e.g. favourite)
 *   DELETE /api/contacts/:id         delete
 */
import { delay, http, HttpResponse } from 'msw';
import { setupWorker } from 'msw/browser';
import type { ContactInput } from './contacts';
import { db } from './db';
import { messages } from './validation';

const notFound = () => HttpResponse.json({ message: 'Contact not found' }, { status: 404 });

const handlers = [
  http.get('/api/contacts', async ({ request }) => {
    await delay(250);
    return HttpResponse.json(db.list(new URL(request.url).searchParams.get('q') ?? ''));
  }),
  http.get('/api/contacts/:id', async ({ params }) => {
    await delay(200);
    const contact = db.get(Number(params['id']));
    return contact ? HttpResponse.json(contact) : notFound();
  }),
  http.post('/api/contacts', async ({ request }) => {
    await delay(400);
    const input = (await request.json()) as ContactInput;
    if (db.emailTaken(input.email)) {
      return HttpResponse.json({ message: messages.emailTaken }, { status: 409 });
    }
    return HttpResponse.json(db.create(input), { status: 201 });
  }),
  http.patch('/api/contacts/:id', async ({ params, request }) => {
    await delay(150);
    const contact = db.update(
      Number(params['id']),
      (await request.json()) as Partial<ContactInput>,
    );
    return contact ? HttpResponse.json(contact) : notFound();
  }),
  http.delete('/api/contacts/:id', async ({ params }) => {
    await delay(200);
    db.remove(Number(params['id']));
    return new HttpResponse(null, { status: 204 });
  }),
];

/** Call before rendering the app so the first requests are already mocked. */
export const startMockApi = () =>
  setupWorker(...handlers).start({ onUnhandledFrame: 'bypass', quiet: true });
