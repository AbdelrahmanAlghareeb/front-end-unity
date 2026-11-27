import {
  Form,
  Link,
  data,
  redirect,
  useLoaderData,
  type ActionFunctionArgs,
  type LoaderFunctionArgs,
} from 'react-router';
import { ApiError, api } from '../../../shared/api';

export async function contactDetailLoader({ params }: LoaderFunctionArgs) {
  try {
    return await api.get(Number(params.id));
  } catch (e) {
    if (e instanceof ApiError && e.status === 404) throw data('Contact not found', { status: 404 });
    throw e;
  }
}

export async function contactDetailAction({ params }: ActionFunctionArgs) {
  await api.remove(Number(params.id));
  return redirect('/');
}

export function ContactDetail() {
  const contact = useLoaderData<typeof contactDetailLoader>();
  return (
    <>
      <h1>
        {contact.favourite ? '★ ' : ''}
        {contact.name}
      </h1>
      <dl>
        <dt>Email</dt>
        <dd>{contact.email}</dd>
        <dt>Phone</dt>
        <dd>{contact.phone || '—'}</dd>
        <dt>Role</dt>
        <dd>{contact.role}</dd>
      </dl>
      <div className="toolbar">
        <Link to="/">Back</Link>
        <Form
          method="post"
          onSubmit={(e) => !confirm(`Delete ${contact.name}?`) && e.preventDefault()}
        >
          <button type="submit">Delete</button>
        </Form>
      </div>
    </>
  );
}
