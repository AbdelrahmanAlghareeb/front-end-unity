import { error, redirect } from '@sveltejs/kit';
import { db } from '#lib/server/db';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = ({ params }) => {
  const contact = db.get(Number(params.id));
  if (!contact) error(404, 'Contact not found');
  return { contact };
};

export const actions = {
  delete: ({ params }) => {
    db.remove(Number(params.id));
    redirect(303, '/');
  },
} satisfies Actions;
