import adapter from '@sveltejs/adapter-node';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

// SvelteKit 3: the config lives in the plugin (svelte.config.js is no longer read)
export default defineConfig({
  plugins: [sveltekit({ adapter: adapter() })],
  server: { port: 5176, fs: { allow: ['..'] } }, // allow ../shared
});
