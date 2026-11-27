import vue from '@vitejs/plugin-vue';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [vue()],
  publicDir: '../shared/public', // mockServiceWorker.js
  server: { port: 5174, fs: { allow: ['..'] } }, // allow ../shared
});
