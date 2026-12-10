import { expect, test } from '@playwright/test';

/** Screenshots for owner review (not committed). Run: npx playwright test screenshots */
const shots: [name: string, path: string][] = [
  ['home', '/'],
  ['subject-science', '/subjects/science'],
  ['subject-chinese', '/subjects/chinese'],
  ['practice-placeholder', '/practice/thai/thai.grammar.karan'],
  ['settings', '/settings'],
];

for (const [name, path] of shots) {
  test(`screenshot ${name}`, async ({ page }, info) => {
    await page.goto(path);
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    await page.evaluate(() => document.fonts.ready);
    await page.screenshot({
      path: `test-results/screenshots/${info.project.name}-${name}.png`,
    });
  });
}
