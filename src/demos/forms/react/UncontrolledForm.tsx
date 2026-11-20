import { useState, type FormEvent } from 'react';
import { ApiError, createContact } from '../../../shared/api';
import { contactFromFormData, roles, type Contact } from '../../../shared/contacts';
import {
  hasErrors,
  messages,
  validateContact,
  type ContactErrors,
} from '../../../shared/validation';

export function UncontrolledForm() {
  // No state per field: the DOM holds the values until submit
  const [errors, setErrors] = useState<ContactErrors>({});
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState<Contact | null>(null);

  async function save(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const formEl = e.currentTarget;
    const input = contactFromFormData(new FormData(formEl));

    const found = validateContact(input);
    setErrors(found);
    if (hasErrors(found)) return;

    setSaving(true);
    setSaved(null);
    try {
      setSaved(await createContact(input));
      formEl.reset();
    } catch (err) {
      if (err instanceof ApiError && err.status === 409) setErrors({ email: messages.emailTaken });
      else throw err;
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={save} noValidate>
      <div className="field">
        <label htmlFor="ru-name">Name</label>
        <input id="ru-name" name="name" defaultValue="" aria-invalid={!!errors.name} />
        {errors.name && <p className="error">{errors.name}</p>}
      </div>

      <div className="field">
        <label htmlFor="ru-email">Email</label>
        <input id="ru-email" name="email" type="email" aria-invalid={!!errors.email} />
        {errors.email && <p className="error">{errors.email}</p>}
      </div>

      <div className="field">
        <label htmlFor="ru-phone">Phone (optional)</label>
        <input id="ru-phone" name="phone" aria-invalid={!!errors.phone} />
        {errors.phone && <p className="error">{errors.phone}</p>}
      </div>

      <div className="field">
        <label htmlFor="ru-role">Role</label>
        <select id="ru-role" name="role" defaultValue="friend">
          {roles.map((r) => (
            <option key={r} value={r}>
              {r}
            </option>
          ))}
        </select>
      </div>

      <label className="check">
        <input type="checkbox" name="favourite" /> Favourite
      </label>

      <button type="submit" disabled={saving}>
        {saving ? 'Saving…' : 'Save contact'}
      </button>
      {saved && (
        <p className="result">
          Saved {saved.name} (id {saved.id})
        </p>
      )}
    </form>
  );
}
