import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { builtPages } from './pages';

/**
 * WCAG 2.x A/AA checks with axe-core on every page, in light and dark mode,
 * once all demos have hydrated.
 *
 * Excluded: Starlight's search button. Its accessible name ("Search") doesn't
 * include the visible keyboard hint ("Ctrl K"), which axe reports as
 * label-content-name-mismatch. That markup belongs to the Starlight theme.
 */
for (const colorScheme of ['light', 'dark'] as const) {
  test.describe(colorScheme, () => {
    test.use({ colorScheme });

    for (const path of builtPages()) {
      test(`a11y ${path}`, async ({ page }) => {
        await page.goto(path);
        await expect
          .poll(() => page.locator('astro-island[ssr]').count(), { timeout: 15_000 })
          .toBe(0);
        await page.waitForTimeout(800); // client:only demos finish their first render

        const results = await new AxeBuilder({ page })
          .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
          .exclude('button[data-open-modal]')
          .analyze();

        const summary = results.violations.map(
          (v) =>
            `${v.id} (${v.impact}): ${v.nodes.length}× — ${v.nodes
              .slice(0, 3)
              .map((n) => n.target.join(' '))
              .join(' | ')}`,
        );
        expect(summary).toEqual([]);
      });
    }
  });
}
