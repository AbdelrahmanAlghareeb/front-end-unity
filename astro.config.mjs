// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import react from '@astrojs/react';
import vue from '@astrojs/vue';
import svelte from '@astrojs/svelte';
import angular from '@analogjs/astro-angular';

/**
 * Analog's Angular plugin tries to hot-reload *every* changed .css/.html file
 * through the Angular compiler, which crashes on Starlight's virtual CSS
 * modules. For files outside the Angular demos, do a plain full reload instead
 * and hide the change from the plugins that run after this one.
 */
const angularHmrGuard = () => ({
  name: 'front-end-unity:angular-hmr-guard',
  enforce: /** @type {const} */ ('pre'),
  /**
   * Dev only: @vitejs/plugin-vue compiles `<script lang="ts">` with Vite's whole
   * `oxc` config, including React fast refresh, so Vue files that call a
   * `use…()` function get `$RefreshSig$()` calls. The browser defines it (React
   * preamble); server rendering doesn't, so give it a no-op there.
   */
  configureServer() {
    const g = /** @type {any} */ (globalThis);
    g.$RefreshSig$ ??= () => (/** @type {unknown} */ type) => type;
    g.$RefreshReg$ ??= () => {};
  },
  /** @param {import('vite').HmrContext} ctx */
  handleHotUpdate(ctx) {
    if (/\.(css|html?)$/.test(ctx.file) && !ctx.file.includes('/angular/')) {
      ctx.server.ws.send({ type: 'full-reload' });
      return [];
    }
  },
});

// Each framework only compiles files inside its own demo folders, so the
// four JSX/TS compilers never fight over the same file.
export default defineConfig({
  vite: { plugins: [angularHmrGuard()] },
  integrations: [
    starlight({
      title: 'Front-End Unity',
      description: 'Angular, Vue, React and Svelte compared, one concept at a time.',
      customCss: ['./src/styles/demos.css'],
      sidebar: [
        { label: 'Start here', items: [{ label: 'Welcome', link: '/' }] },
        { label: 'Basics', items: [{ autogenerate: { directory: 'basics' } }] },
        { label: 'Data & reactivity', items: [{ autogenerate: { directory: 'data' } }] },
        { label: 'Components', items: [{ autogenerate: { directory: 'components' } }] },
        { label: 'Forms', items: [{ autogenerate: { directory: 'forms' } }] },
        { label: 'App architecture', items: [{ autogenerate: { directory: 'architecture' } }] },
        { label: 'Beyond', items: [{ autogenerate: { directory: 'beyond' } }] },
        {
          label: 'Reference',
          items: [
            { label: 'Cheat sheet', link: '/cheat-sheet/' },
            { label: 'Contacts apps', link: '/apps/' },
          ],
        },
      ],
    }),
    react({ include: [/\/demos\/.*\/react\/.*\.tsx$/] }),
    vue({ appEntrypoint: '/src/vue-app' }),
    svelte(),
    angular({
      vite: {
        transformFilter: (_code, id) => id.includes('/demos/') && id.includes('/angular/'),
      },
    }),
  ],
});
