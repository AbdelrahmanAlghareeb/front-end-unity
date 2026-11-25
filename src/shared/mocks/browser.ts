import { setupWorker } from 'msw/browser';
import { handlers } from './handlers';

let started: Promise<unknown> | undefined;

/**
 * Start the mock API once per page. Demos that call /api/* await this
 * before their first request. A failed start is not cached, so the next
 * request tries again.
 */
export const startMockApi = () =>
  (started ??= setupWorker(...handlers)
    .start({ onUnhandledFrame: 'bypass', quiet: true })
    .catch((error: unknown) => {
      started = undefined;
      throw error;
    }));
