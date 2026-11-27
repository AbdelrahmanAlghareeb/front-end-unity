import { db } from '#lib/server/db';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = ({ url }) => {
  const q = url.searchParams.get('q') ?? '';
  return { q, contacts: db.list(q), signinRequired: url.searchParams.has('signin') };
};

export const actions = {
  favourite: async ({ request }) => {
    const data = await request.formData();
    db.update(Number(data.get('id')), { favourite: data.get('favourite') === 'true' });
  },
} satisfies Actions;
