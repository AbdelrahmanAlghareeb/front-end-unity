// Server-only: SvelteKit never sends files under $lib/server to the browser.
// No mock API needed — load functions and actions call the database directly.
export { db } from '../../../../shared/db';
