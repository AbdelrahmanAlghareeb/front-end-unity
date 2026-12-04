import { expect, test } from '@playwright/test';

test('framework tabs work with the keyboard and the choice carries across pages', async ({
  page,
}) => {
  await page.goto('/data/binding/');
  const compare = page.locator('fw-compare').first();
  const tabs = compare.getByRole('tab');
  await expect(tabs).toHaveCount(4);

  // Exactly one tab is in the tab order and it controls a visible panel
  const selected = compare.getByRole('tab', { selected: true });
  await expect(selected).toHaveAttribute('tabindex', '0');
  await expect(page.locator(`#${await selected.getAttribute('aria-controls')}`)).toBeVisible();

  // Arrow keys move the selection
  await selected.focus();
  const before = await selected.textContent();
  await page.keyboard.press('ArrowRight');
  const now = compare.getByRole('tab', { selected: true });
  await expect(now).not.toHaveText(before!);
  await expect(now).toBeFocused();
  await page.keyboard.press('End');
  await expect(compare.getByRole('tab', { selected: true })).toContainText('Svelte');
  await page.keyboard.press('Home');
  await expect(compare.getByRole('tab', { selected: true })).toContainText('Angular');

  // The choice is remembered on the next page
  await page.goto('/components/lifecycle/');
  await expect(
    page.locator('fw-compare').first().getByRole('tab', { selected: true }),
  ).toContainText('Angular');
});
