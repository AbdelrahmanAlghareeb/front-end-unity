import { defineConfig } from '@playwright/test';

/**
 * Smoke and accessibility tests against the built site (`npm run build` first).
 * Uses the installed Google Chrome by default, so no browser download is
 * needed. Set PW_CHANNEL= (empty, as CI does) to use Playwright's own Chromium.
 */
const channel =
  process.env.PW_CHANNEL === undefined ? 'chrome' : process.env.PW_CHANNEL || undefined;

export default defineConfig({
  testDir: 'tests/e2e',
  fullyParallel: true,
  reporter: [['list']],
  use: {
    baseURL: 'http://localhost:4324',
    channel,
  },
  webServer: {
    command: 'npx astro preview --port 4324 --ignore-lock',
    url: 'http://localhost:4324',
    reuseExistingServer: !process.env.CI,
  },
});
