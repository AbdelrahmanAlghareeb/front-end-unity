import { useState, type ChangeEvent, type FocusEvent, type FormEvent } from 'react';
import { ApiError, createContact } from '../../../shared/api';
import { emptyContact, roles, type Contact } from '../../../shared/contacts';
import {
  hasErrors,
  messages,
  validateContact,
  type ContactErrors,
} from '../../../shared/validation';

export function ControlledForm() {
  // Every keystroke goes through this state
  const [form, setForm] = useState(emptyContact);
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [submitted, setSubmitted] = useState(false);
  const [serverErrors, setServerErrors] = useState<ContactErrors>({});
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState<Contact | null>(null);

  // Derived during render
  const errors: ContactErrors = { ...validateContact(form), ...serverErrors };
  const show = (field: keyof ContactErrors) => (touched[field] || submitted) && errors[field];

  function update(e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
    const { name, value } = e.target;
    const next =
      e.target instanceof HTMLInputElement && e.target.type === 'checkbox'
        ? e.target.checked
        : value;
    setForm((f) => ({ ...f, [name]: next }));
    if (name === 'email') setServerErrors({});
  }

  // onBlur bubbles in React, so one handler on the <form> covers every field
  const touch = (e: FocusEvent) =>
    setTouched((t) => ({ ...t, [(e.target as HTMLInputElement).name]: true }));

  async function save(e: FormEvent) {
    e.preventDefault();
    setSubmitted(true);
    if (hasErrors(errors)) return;
    setSaving(true);
    setSaved(null);
    try {
      setSaved(await createContact(form));
      setForm(emptyContact());
      setTouched({});
      setSubmitted(false);
    } catch (err) {
      if (err instanceof ApiError && err.status === 409)
        setServerErrors({ email: messages.emailTaken });
      else throw err;
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={save} onBlur={touch} noValidate>
      <div className="field">
        <label htmlFor="rc-name">Name</label>
        <input
          id="rc-name"
          name="name"
          value={form.name}
          onChange={update}
          aria-invalid={!!show('name')}
        />
        {show('name') && <p className="error">{errors.name}</p>}
      </div>

      <div className="field">
        <label htmlFor="rc-email">Email</label>
        <input
          id="rc-email"
          name="email"
          type="email"
          value={form.email}
          onChange={update}
          aria-invalid={!!show('email')}
        />
        {show('email') && <p className="error">{errors.email}</p>}
      </div>

      <div className="field">
        <label htmlFor="rc-phone">Phone (optional)</label>
        <input
          id="rc-phone"
          name="phone"
          value={form.phone}
          onChange={update}
          aria-invalid={!!show('phone')}
        />
        {show('phone') && <p className="error">{errors.phone}</p>}
      </div>

      <div className="field">
        <label htmlFor="rc-role">Role</label>
        <select id="rc-role" name="role" value={form.role} onChange={update}>
          {roles.map((r) => (
            <option key={r} value={r}>
              {r}
            </option>
          ))}
        </select>
      </div>

      <label className="check">
        <input type="checkbox" name="favourite" checked={form.favourite} onChange={update} />{' '}
        Favourite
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
