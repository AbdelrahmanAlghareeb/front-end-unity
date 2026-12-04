import { expect, test } from '@playwright/test';
import { builtPages } from './pages';

/**
 * Every page loads, every framework island hydrates, and nothing logs an
 * error. Responses the demos trigger on purpose (409 from "email taken") only
 * happen after user input, so none are expected on load.
 */
for (const path of builtPages()) {
  test(`smoke ${path}`, async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (e) => errors.push(`pageerror: ${e.message}`));
    page.on('console', (m) => m.type() === 'error' && errors.push(`console: ${m.text()}`));

    const response = await page.goto(path);
    expect(response?.status()).toBe(200);

    // Astro removes the `ssr` attribute once an island has hydrated;
    // client:only islands show their content once mounted.
    await expect.poll(() => page.locator('astro-island[ssr]').count(), { timeout: 15_000 }).toBe(0);
    const islands = page.locator('astro-island');
    for (let i = 0; i < (await islands.count()); i++) {
      await expect(islands.nth(i)).not.toBeEmpty({ timeout: 15_000 });
    }

    expect(errors).toEqual([]);
  });
}
