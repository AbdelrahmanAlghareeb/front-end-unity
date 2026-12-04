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

/**
 * The public URL, e.g. SITE_URL=https://example.com npm run build.
 * With it, Astro writes canonical links and a sitemap and the share image gets
 * an absolute URL (which social sites require). Without it the site still builds.
 */
const site = process.env.SITE_URL || undefined;
/** Sub-path the site is served from, e.g. BASE_PATH=/front-end-unity for GitHub Pages. */
const base = (process.env.BASE_PATH || '').replace(/\/$/, '');
const ogPath = `${base}/og.png`;
const ogImage = site ? new URL(ogPath, site).href : ogPath;

/**
 * Starlight adds the base path to its own links, but not to links written in
 * page content like [Binding](/data/binding/). After a build with a base path,
 * prefix any root-relative href/src attribute of an HTML tag that doesn't have
 * it yet. Text — including code samples like `<a href="/x">` — is left alone.
 */
/** @returns {import('astro').AstroIntegration} */
const baseLinks = () => ({
  name: 'front-end-unity:base-links',
  hooks: {
    'astro:build:done': async ({ dir, logger }) => {
      if (!base) return;
      const { readdir, readFile, writeFile } = await import('node:fs/promises');
      const { join } = await import('node:path');
      const { fileURLToPath } = await import('node:url');
      const root = fileURLToPath(dir);
      const pattern = new RegExp(`(\\s(?:href|src)=")\\/(?!\\/|${base.slice(1)}\\/)`, 'g');
      let files = 0;
      for (const entry of await readdir(root, { recursive: true })) {
        if (!entry.endsWith('.html')) continue;
        const file = join(root, entry);
        const html = await readFile(file, 'utf8');
        // Only inside real tags: text such as `&lt;a href="/x">` in code samples stays as written
        const fixed = html.replace(/<[a-zA-Z][^<>]*>/g, (tag) =>
          tag.replace(pattern, `$1${base}/`),
        );
        if (fixed !== html) {
          await writeFile(file, fixed);
          files++;
        }
      }
      logger.info(`Prefixed content links with ${base} in ${files} pages`);
    },
  },
});

// Each framework only compiles files inside its own demo folders, so the
// four JSX/TS compilers never fight over the same file.
export default defineConfig({
  site,
  base: base || undefined,
  vite: { plugins: [angularHmrGuard()] },
  integrations: [
    baseLinks(),
    starlight({
      title: 'Front-End Unity',
      description: 'Angular, Vue, React and Svelte compared, one concept at a time.',
      customCss: ['./src/styles/demos.css'],
      head: [
        { tag: 'meta', attrs: { property: 'og:image', content: ogImage } },
        { tag: 'meta', attrs: { property: 'og:image:width', content: '1200' } },
        { tag: 'meta', attrs: { property: 'og:image:height', content: '630' } },
        { tag: 'meta', attrs: { name: 'twitter:card', content: 'summary_large_image' } },
        { tag: 'meta', attrs: { name: 'twitter:image', content: ogImage } },
      ],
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
