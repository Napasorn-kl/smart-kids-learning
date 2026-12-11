import { expect, test, type Page } from '@playwright/test';

/**
 * GitHub Pages build (`npm run build:pages`) served by scripts/serve-pages.ts:
 * sub-path /smart-kids-learning/, no HTTP headers, 404.html for unknown paths.
 */
const ORIGIN = 'http://localhost:4175';
const BASE = `${ORIGIN}/smart-kids-learning/`;

// One device (the 1024px tablet project) is enough for the hosting checks.
test.skip(({ viewport }) => viewport?.width !== 1024, 'tablet project only');

function cspViolations(page: Page) {
  const errors: string[] = [];
  page.on('console', (m) => {
    if (/Content Security Policy|Refused to/i.test(m.text())) errors.push(m.text());
  });
  page.on('pageerror', (e) => errors.push(e.message));
  return errors;
}

test('home renders under the sub-path with the CSP meta tag and no violations', async ({
  page,
}) => {
  const errors = cspViolations(page);
  await page.goto(BASE);
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  await expect(page.locator('meta[http-equiv="Content-Security-Policy"]')).toHaveAttribute(
    'content',
    /default-src 'self'/,
  );
  await page
    .getByRole('link', { name: /วิทยาศาสตร์/ })
    .first()
    .click();
  await expect(page).toHaveURL(`${BASE}subjects/science`);
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  expect(errors).toEqual([]);
});

test('deep link and refresh work without an SPA rewrite', async ({ page }) => {
  const errors = cspViolations(page);
  const res = await page.goto(`${BASE}learn/chinese/chinese.l12`);
  expect(res!.status()).toBe(404); // GitHub Pages serves 404.html; the app shell still runs
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  await page.reload();
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  await page.goto(`${BASE}no-such-page`);
  await expect(page.getByRole('heading', { name: 'ไม่พบหน้าที่ต้องการ' })).toBeVisible();
  expect(errors).toEqual([]);
});

test('manifest, icons and licence file resolve under the sub-path', async ({ page, request }) => {
  await page.goto(`${BASE}settings`);
  const licence = page.getByRole('link', { name: /สัญญาอนุญาต/ });
  await expect(licence).toHaveAttribute('href', '/smart-kids-learning/third-party-notices.txt');
  expect((await request.get(`${ORIGIN}/smart-kids-learning/third-party-notices.txt`)).ok()).toBe(
    true,
  );
  const href = await page.locator('link[rel="manifest"]').getAttribute('href');
  const m = await (await request.get(new URL(href!, ORIGIN).toString())).json();
  expect(m.start_url).toBe('/smart-kids-learning/');
  expect(m.scope).toBe('/smart-kids-learning/');
  for (const i of m.icons)
    expect((await request.get(new URL(i.src, ORIGIN).toString())).ok()).toBe(true);
});

test('service worker is scoped to the sub-path and works offline', async ({ page, context }) => {
  await page.goto(BASE);
  const scope = await page.evaluate(async () => (await navigator.serviceWorker.ready).scope);
  expect(scope).toBe(BASE);
  await page.reload();
  await expect.poll(() => page.evaluate(() => !!navigator.serviceWorker.controller)).toBe(true);
  await context.setOffline(true);
  await page.goto(`${BASE}practice/thai/all`);
  await expect(page.getByText(/เลือกแบบที่อยากฝึก/)).toContainText('145');
  await page.goto(`${BASE}subjects/history`);
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  await context.setOffline(false);
});
