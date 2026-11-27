import {
  Form,
  data,
  redirect,
  useActionData,
  useNavigation,
  type ActionFunctionArgs,
} from 'react-router';
import { ApiError, api } from '../../../shared/api';
import { roles, type ContactInput, type Role } from '../../../shared/contacts';
import {
  hasErrors,
  messages,
  validateContact,
  type ContactErrors,
} from '../../../shared/validation';
import { useSession } from '../session';

// Guard: loaders run before the page renders
export function contactNewLoader() {
  if (!useSession.getState().signedIn) throw redirect('/?signin=required');
  return null;
}

export async function contactNewAction({ request }: ActionFunctionArgs) {
  const form = await request.formData();
  const values: ContactInput = {
    name: String(form.get('name') ?? ''),
    email: String(form.get('email') ?? ''),
    phone: String(form.get('phone') ?? ''),
    role: (form.get('role') as Role | null) ?? 'friend',
    favourite: form.get('favourite') === 'on',
  };
  const errors = validateContact(values);
  if (hasErrors(errors)) return data({ errors, values }, { status: 400 });
  try {
    const contact = await api.create(values);
    return redirect(`/contacts/${contact.id}`);
  } catch (e) {
    if (e instanceof ApiError && e.status === 409) {
      const taken: ContactErrors = { email: messages.emailTaken };
      return data({ errors: taken, values }, { status: 409 });
    }
    throw e;
  }
}

export function ContactNew() {
  const result = useActionData<typeof contactNewAction>();
  const errors = result?.errors ?? {};
  const values = result?.values;
  const saving = useNavigation().state === 'submitting';

  return (
    <>
      <h1>Add contact</h1>
      {/* A plain <Form>: React Router sends the FormData to the action */}
      <Form method="post" noValidate key={JSON.stringify(values)}>
        <div className="field">
          <label htmlFor="name">Name</label>
          <input id="name" name="name" defaultValue={values?.name} aria-invalid={!!errors.name} />
          {errors.name && <p className="error">{errors.name}</p>}
        </div>
        <div className="field">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            name="email"
            type="email"
            defaultValue={values?.email}
            aria-invalid={!!errors.email}
          />
          {errors.email && <p className="error">{errors.email}</p>}
        </div>
        <div className="field">
          <label htmlFor="phone">Phone (optional)</label>
          <input
            id="phone"
            name="phone"
            defaultValue={values?.phone}
            aria-invalid={!!errors.phone}
          />
          {errors.phone && <p className="error">{errors.phone}</p>}
        </div>
        <div className="field">
          <label htmlFor="role">Role</label>
          <select id="role" name="role" defaultValue={values?.role ?? 'friend'}>
            {roles.map((r) => (
              <option key={r}>{r}</option>
            ))}
          </select>
        </div>
        <label className="check">
          <input type="checkbox" name="favourite" defaultChecked={values?.favourite} /> Favourite
        </label>
        <button type="submit" disabled={saving}>
          {saving ? 'Saving…' : 'Save contact'}
        </button>
      </Form>
    </>
  );
}
