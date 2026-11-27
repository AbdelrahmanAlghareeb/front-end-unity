import { fail, redirect } from '@sveltejs/kit';
import { db } from '#lib/server/db';
import type { ContactInput, Role } from '../../../../../shared/contacts';
import { hasErrors, messages, validateContact } from '../../../../../shared/validation';
import type { Actions, PageServerLoad } from './$types';

// Guard: this runs on the server before the page renders
export const load: PageServerLoad = ({ cookies }) => {
  if (cookies.get('signedIn') !== 'yes') redirect(303, '/?signin=required');
};

export const actions = {
  default: async ({ request, cookies }) => {
    if (cookies.get('signedIn') !== 'yes') redirect(303, '/?signin=required');
    const form = await request.formData();
    const values: ContactInput = {
      name: String(form.get('name') ?? '').trim(),
      email: String(form.get('email') ?? '').trim(),
      phone: String(form.get('phone') ?? ''),
      role: (form.get('role') as Role | null) ?? 'friend',
      favourite: form.get('favourite') === 'on', // unchecked boxes send nothing
    };
    const errors = validateContact(values);
    if (hasErrors(errors)) return fail(400, { values, errors });
    if (db.emailTaken(values.email)) {
      return fail(409, { values, errors: { email: messages.emailTaken } as typeof errors });
    }
    const contact = db.create(values);
    redirect(303, `/contacts/${contact.id}`);
  },
} satisfies Actions;
