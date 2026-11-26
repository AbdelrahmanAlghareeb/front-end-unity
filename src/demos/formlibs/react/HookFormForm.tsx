import { zodResolver } from '@hookform/resolvers/zod';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { ApiError, createContact } from '../../../shared/api';
import { emptyContact, roles, type Contact } from '../../../shared/contacts';
import { contactSchema, type ContactFormValues } from '../../../shared/schema';
import { messages } from '../../../shared/validation';

export function HookFormForm() {
  const [saved, setSaved] = useState<Contact | null>(null);

  // Inputs stay uncontrolled: register() wires them up without re-rendering per keystroke
  const {
    register,
    handleSubmit,
    setError,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: emptyContact(),
    mode: 'onTouched', // validate after a field is left, then on every change
  });

  async function save(values: ContactFormValues) {
    setSaved(null);
    try {
      setSaved(await createContact(values));
      reset();
    } catch (e) {
      if (e instanceof ApiError && e.status === 409)
        setError('email', { message: messages.emailTaken });
      else throw e;
    }
  }

  return (
    <form onSubmit={handleSubmit(save)} noValidate>
      <div className="field">
        <label htmlFor="rhf-name">Name</label>
        <input id="rhf-name" {...register('name')} aria-invalid={!!errors.name} />
        {errors.name && <p className="error">{errors.name.message}</p>}
      </div>
      <div className="field">
        <label htmlFor="rhf-email">Email</label>
        <input id="rhf-email" type="email" {...register('email')} aria-invalid={!!errors.email} />
        {errors.email && <p className="error">{errors.email.message}</p>}
      </div>
      <div className="field">
        <label htmlFor="rhf-phone">Phone (optional)</label>
        <input id="rhf-phone" {...register('phone')} aria-invalid={!!errors.phone} />
        {errors.phone && <p className="error">{errors.phone.message}</p>}
      </div>
      <div className="field">
        <label htmlFor="rhf-role">Role</label>
        <select id="rhf-role" {...register('role')}>
          {roles.map((r) => (
            <option key={r} value={r}>
              {r}
            </option>
          ))}
        </select>
      </div>
      <label className="check">
        <input type="checkbox" {...register('favourite')} /> Favourite
      </label>

      <button type="submit" disabled={isSubmitting}>
        {isSubmitting ? 'Saving…' : 'Save contact'}
      </button>
      {saved && (
        <p className="result">
          Saved {saved.name} (id {saved.id})
        </p>
      )}
    </form>
  );
}
