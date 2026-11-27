import {
  Form,
  Link,
  useFetcher,
  useLoaderData,
  useSubmit,
  type ActionFunctionArgs,
  type LoaderFunctionArgs,
} from 'react-router';
import { api } from '../../../shared/api';
import type { Contact } from '../../../shared/contacts';
import { useSession } from '../session';

export async function contactListLoader({ request }: LoaderFunctionArgs) {
  const q = new URL(request.url).searchParams.get('q') ?? '';
  return {
    q,
    contacts: await api.list(q),
    signinRequired: new URL(request.url).searchParams.has('signin'),
  };
}

export async function contactListAction({ request }: ActionFunctionArgs) {
  const data = await request.formData();
  await api.update(Number(data.get('id')), { favourite: data.get('favourite') === 'true' });
  return null;
}

function FavouriteButton({ contact }: { contact: Contact }) {
  const fetcher = useFetcher();
  // Optimistic UI: show the submitted value while the request is in flight
  const favourite = fetcher.formData
    ? fetcher.formData.get('favourite') === 'true'
    : contact.favourite;
  return (
    <fetcher.Form method="post">
      <input type="hidden" name="id" value={contact.id} />
      <button
        className="star"
        name="favourite"
        value={String(!favourite)}
        aria-label={favourite ? 'Remove favourite' : 'Add favourite'}
      >
        {favourite ? '★' : '☆'}
      </button>
    </fetcher.Form>
  );
}

export function ContactList() {
  const { q, contacts, signinRequired } = useLoaderData<typeof contactListLoader>();
  const compact = useSession((s) => s.compact);
  const submit = useSubmit();

  return (
    <>
      {signinRequired && <p className="error">Sign in to add contacts.</p>}
      {/* GET form: the search lives in the URL (?q=), so it survives reloads */}
      <Form role="search" className="toolbar">
        <input
          name="q"
          defaultValue={q}
          placeholder="Search"
          aria-label="Search contacts"
          onChange={(e) => submit(e.currentTarget.form, { replace: true })}
        />
      </Form>
      <ul className={compact ? 'list compact' : 'list'}>
        {contacts.map((c) => (
          <li key={c.id}>
            <FavouriteButton contact={c} />
            <Link to={`/contacts/${c.id}`}>{c.name}</Link>
            <span className="muted">{c.role}</span>
          </li>
        ))}
        {contacts.length === 0 && <li>No contacts found.</li>}
      </ul>
    </>
  );
}
