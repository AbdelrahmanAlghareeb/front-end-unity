import { useForm } from '@tanstack/react-form';
import { useState } from 'react';
import { createContact, isEmailAvailable } from '../../../shared/api';
import { emptyContact, roles, type Contact, type Role } from '../../../shared/contacts';
import { contactSchema, fieldError } from '../../../shared/schema';
import { messages } from '../../../shared/validation';

export function TanStackForm() {
  const [saved, setSaved] = useState<Contact | null>(null);

  const form = useForm({
    defaultValues: emptyContact(),
    validators: {
      onChange: contactSchema, // a Standard Schema (Zod) validates the whole form
      onSubmitAsync: async ({ value }) =>
        (await isEmailAvailable(value.email))
          ? undefined
          : { fields: { email: messages.emailTaken } },
    },
    onSubmit: async ({ value, formApi }) => {
      setSaved(await createContact(value));
      formApi.reset();
    },
  });

  return (
    <form
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        form.handleSubmit();
      }}
    >
      <form.Field name="name">
        {(field) => (
          <div className="field">
            <label htmlFor="tr-name">Name</label>
            <input
              id="tr-name"
              value={field.state.value}
              onBlur={field.handleBlur}
              onChange={(e) => field.handleChange(e.target.value)}
              aria-invalid={!!fieldError(field.state.meta)}
            />
            {fieldError(field.state.meta) && (
              <p className="error">{fieldError(field.state.meta)}</p>
            )}
          </div>
        )}
      </form.Field>

      <form.Field name="email">
        {(field) => (
          <div className="field">
            <label htmlFor="tr-email">Email</label>
            <input
              id="tr-email"
              type="email"
              value={field.state.value}
              onBlur={field.handleBlur}
              onChange={(e) => field.handleChange(e.target.value)}
              aria-invalid={!!fieldError(field.state.meta)}
            />
            {fieldError(field.state.meta) && (
              <p className="error">{fieldError(field.state.meta)}</p>
            )}
          </div>
        )}
      </form.Field>

      <form.Field name="phone">
        {(field) => (
          <div className="field">
            <label htmlFor="tr-phone">Phone (optional)</label>
            <input
              id="tr-phone"
              value={field.state.value}
              onBlur={field.handleBlur}
              onChange={(e) => field.handleChange(e.target.value)}
              aria-invalid={!!fieldError(field.state.meta)}
            />
            {fieldError(field.state.meta) && (
              <p className="error">{fieldError(field.state.meta)}</p>
            )}
          </div>
        )}
      </form.Field>

      <form.Field name="role">
        {(field) => (
          <div className="field">
            <label htmlFor="tr-role">Role</label>
            <select
              id="tr-role"
              value={field.state.value}
              onChange={(e) => field.handleChange(e.target.value as Role)}
            >
              {roles.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </select>
          </div>
        )}
      </form.Field>

      <form.Field name="favourite">
        {(field) => (
          <label className="check">
            <input
              type="checkbox"
              checked={field.state.value}
              onChange={(e) => field.handleChange(e.target.checked)}
            />{' '}
            Favourite
          </label>
        )}
      </form.Field>

      {/* Subscribe re-renders only this part when isSubmitting changes */}
      <form.Subscribe selector={(s) => s.isSubmitting}>
        {(isSubmitting) => (
          <button type="submit" disabled={isSubmitting}>
            {isSubmitting ? 'Saving…' : 'Save contact'}
          </button>
        )}
      </form.Subscribe>
      {saved && (
        <p className="result">
          Saved {saved.name} (id {saved.id})
        </p>
      )}
    </form>
  );
}
