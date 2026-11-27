import { db } from '#lib/server/db';
import type { LayoutServerLoad } from './$types';

// Runs on the server for every page; re-runs after form actions
export const load: LayoutServerLoad = ({ cookies }) => ({
  signedIn: cookies.get('signedIn') === 'yes',
  favourites: db.list().filter((c) => c.favourite).length,
});
