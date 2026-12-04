import { expect, test } from '@playwright/test';

test('quiz marks answers, scores and resets', async ({ page }) => {
  await page.goto('/data/binding/');
  const quiz = page.locator('fu-quiz');
  const questions = quiz.locator('fieldset');
  await expect(questions).toHaveCount(3);

  // Answer the first two correctly (data-answer holds the right option's index), skip the third
  for (const i of [0, 1]) {
    const q = questions.nth(i);
    const answer = Number(await q.getAttribute('data-answer'));
    await q.getByRole('radio').nth(answer).check();
  }
  await quiz.getByRole('button', { name: 'Check answers' }).click();

  await expect(quiz.locator('output')).toHaveText('2 of 3 correct');
  await expect(questions.nth(0)).toHaveAttribute('data-state', 'right');
  await expect(questions.nth(2)).toHaveAttribute('data-state', 'unanswered');
  await expect(questions.nth(2).locator('.feedback')).toBeVisible();

  // A wrong answer is marked as such
  const third = questions.nth(2);
  const right = Number(await third.getAttribute('data-answer'));
  await third
    .getByRole('radio')
    .nth((right + 1) % 4)
    .check();
  await quiz.getByRole('button', { name: 'Check answers' }).click();
  await expect(third).toHaveAttribute('data-state', 'wrong');
  await expect(third.locator('.feedback')).toContainText('Not quite');

  // Try again clears everything
  await quiz.getByRole('button', { name: 'Try again' }).click();
  await expect(quiz.locator('output')).toHaveText('');
  await expect(quiz.locator('.feedback:visible')).toHaveCount(0);
  await expect(quiz.getByRole('radio', { checked: true })).toHaveCount(0);
});
