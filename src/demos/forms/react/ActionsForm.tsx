import { useActionState, useOptimistic, useState } from 'react';
import { useFormStatus } from 'react-dom';
import { ApiError, createContact } from '../../../shared/api';
import {
  contactFromFormData,
  emptyContact,
  roles,
  type Contact,
  type ContactInput,
} from '../../../shared/contacts';
import {
  hasErrors,
  messages,
  validateContact,
  type ContactErrors,
} from '../../../shared/validation';

type State = { errors: ContactErrors; values: ContactInput };

// Reads the pending state of the <form> it is inside — no props needed
function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button type="submit" disabled={pending}>
      {pending ? 'Saving…' : 'Save contact'}
    </button>
  );
}

export function ActionsForm() {
  const [added, setAdded] = useState<Contact[]>([]);
  // Shows a new contact immediately, before the server answers
  const [shown, addOptimistic] = useOptimistic(added, (list, c: Contact) => [...list, c]);

  // The action receives the previous state and the FormData; what it returns becomes the new state
  const [state, formAction] = useActionState(
    async (_prev: State, data: FormData): Promise<State> => {
      const values = contactFromFormData(data);
      const errors = validateContact(values);
      if (hasErrors(errors)) return { errors, values };

      addOptimistic({ ...values, id: -Date.now(), tags: [] });
      try {
        const saved = await createContact(values);
        setAdded((list) => [...list, saved]);
        return { errors: {}, values: emptyContact() };
      } catch (err) {
        if (err instanceof ApiError && err.status === 409) {
          return { errors: { email: messages.emailTaken }, values };
        }
        throw err;
      }
    },
    { errors: {}, values: emptyContact() },
  );

  const { errors, values } = state;

  // React resets the form after an action, so defaultValue puts back what the user typed
  return (
    <>
      <form action={formAction} noValidate>
        <div className="field">
          <label htmlFor="ra-name">Name</label>
          <input id="ra-name" name="name" defaultValue={values.name} aria-invalid={!!errors.name} />
          {errors.name && <p className="error">{errors.name}</p>}
        </div>

        <div className="field">
          <label htmlFor="ra-email">Email</label>
          <input
            id="ra-email"
            name="email"
            type="email"
            defaultValue={values.email}
            aria-invalid={!!errors.email}
          />
          {errors.email && <p className="error">{errors.email}</p>}
        </div>

        <div className="field">
          <label htmlFor="ra-phone">Phone (optional)</label>
          <input
            id="ra-phone"
            name="phone"
            defaultValue={values.phone}
            aria-invalid={!!errors.phone}
          />
          {errors.phone && <p className="error">{errors.phone}</p>}
        </div>

        <div className="field">
          <label htmlFor="ra-role">Role</label>
          <select id="ra-role" name="role" defaultValue={values.role}>
            {roles.map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </select>
        </div>

        <label className="check">
          <input type="checkbox" name="favourite" defaultChecked={values.favourite} /> Favourite
        </label>

        <SubmitButton />
      </form>

      {shown.length > 0 && (
        <ul className="plain">
          {shown.map((c) => (
            <li key={c.id}>
              {c.name} {c.id < 0 ? <em>(saving…)</em> : <small>(id {c.id})</small>}
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
