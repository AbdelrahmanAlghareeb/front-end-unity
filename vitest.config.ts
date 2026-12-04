import angular from '@analogjs/vite-plugin-angular';
import { svelte } from '@sveltejs/vite-plugin-svelte';
import react from '@vitejs/plugin-react';
import vue from '@vitejs/plugin-vue';
import { defineConfig } from 'vitest/config';

/**
 * One Vitest project per framework: each needs its own compiler plugin.
 * The tests are the ones shown on the Testing page, run against the
 * real demo components in src/demos/binding/.
 */
export default defineConfig({
  test: {
    projects: [
      {
        plugins: [react()],
        test: { name: 'react', environment: 'jsdom', include: ['tests/unit/react.test.tsx'] },
      },
      {
        plugins: [vue()],
        test: { name: 'vue', environment: 'jsdom', include: ['tests/unit/vue.test.ts'] },
      },
      {
        plugins: [svelte()],
        // Use Svelte's browser build in jsdom, not the server build
        resolve: { conditions: ['browser'] },
        test: { name: 'svelte', environment: 'jsdom', include: ['tests/unit/svelte.test.ts'] },
      },
      {
        plugins: [
          angular({
            tsconfig: 'tsconfig.app.json',
            // Compile the Angular demos and the plain TS files they import
            transformFilter: (_code: string, id: string) =>
              id.includes('/src/') && /\.ts$/.test(id.split('?')[0]!),
          }),
        ],
        test: {
          name: 'angular',
          environment: 'jsdom',
          include: ['tests/unit/angular.test.ts'],
          setupFiles: ['tests/unit/angular-setup.ts'],
        },
      },
    ],
  },
});
