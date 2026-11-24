import type { App } from 'vue';
import { createPinia } from 'pinia';

/**
 * Astro creates one Vue app per island. Installing the *same* Pinia instance
 * in each of them means Vue islands on a page share their stores.
 */
const pinia = createPinia();

export default (app: App) => {
  app.use(pinia);
};
