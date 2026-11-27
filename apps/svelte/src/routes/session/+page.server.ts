import { redirect } from '@sveltejs/kit';
import type { Actions } from './$types';

export const actions = {
  toggle: ({ cookies, request }) => {
    const signedIn = cookies.get('signedIn') === 'yes';
    cookies.set('signedIn', signedIn ? 'no' : 'yes', { path: '/' });
    redirect(303, request.headers.get('referer') ?? '/');
  },
} satisfies Actions;
