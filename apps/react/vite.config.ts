import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [react()],
  publicDir: '../shared/public', // mockServiceWorker.js
  server: { port: 5175, fs: { allow: ['..'] } }, // allow ../shared
});
