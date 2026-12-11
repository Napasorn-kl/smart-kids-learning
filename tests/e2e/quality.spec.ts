import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const pages = [
  '/',
  '/subjects',
  '/subjects/chinese',
  '/practice/thai/all',
  '/progress',
  '/settings',
  '/offline',
  '/exam/science',
  '/review/all',
  '/learn/thai/thai.grammar',
  '/learn/chinese/chinese.l12',
  '/learn/english/english.vocab',
  '/learn/social/social.environment',
  '/learn/health/health.nutrition',
  '/nope',
];

for (const path of pages) {
  test(`a11y: no serious/critical axe violations on ${path}`, async ({ page }) => {
    await page.goto(path);
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'])
      .analyze();
    const serious = results.violations.filter(
      (v) => v.impact === 'serious' || v.impact === 'critical',
    );
    expect(
      serious.map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(' ')).join(', ')}`),
    ).toEqual([]);
  });
}

test('no CSP violations, console errors or third-party requests', async ({ page, baseURL }) => {
  const errors: string[] = [];
  const external: string[] = [];
  page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('request', (r) => {
    if (!r.url().startsWith(baseURL!) && !r.url().startsWith('data:')) external.push(r.url());
  });
  for (const path of ['/', '/subjects/chinese', '/settings']) {
    await page.goto(path);
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  }
  expect(errors).toEqual([]);
  expect(external).toEqual([]);
});

test('production security headers are served', async ({ page }) => {
  const res = await page.goto('/');
  const h = res!.headers();
  expect(h['content-security-policy']).toContain("default-src 'self'");
  expect(h['x-content-type-options']).toBe('nosniff');
  expect(h['referrer-policy']).toBe('no-referrer');
});

test('touch targets in navigation are at least 48px', async ({ page }) => {
  await page.goto('/');
  const links = page.locator('nav:visible a');
  const n = await links.count();
  expect(n).toBeGreaterThan(0);
  for (let i = 0; i < n; i++) {
    const box = await links.nth(i).boundingBox();
    expect(box!.height).toBeGreaterThanOrEqual(48);
    expect(box!.width).toBeGreaterThanOrEqual(48);
  }
});

test('no horizontal scrolling', async ({ page }) => {
  for (const path of ['/', '/subjects/history', '/learn/chinese/chinese.l12', '/settings']) {
    await page.goto(path);
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth,
    );
    expect(overflow).toBeLessThanOrEqual(0);
  }
});

test('Thai, English and Chinese fonts are loaded', async ({ page }) => {
  await page.goto('/subjects/chinese');
  // Page content renders after saved progress is read from IndexedDB.
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  await page.evaluate(() => document.fonts.ready);
  const loaded = await page.evaluate(() =>
    ['Sarabun', 'Prompt', 'Nunito', 'Noto Sans SC'].map((f) => [
      f,
      document.fonts.check(`16px "${f}"`, f === 'Noto Sans SC' ? '水果' : 'ก'),
    ]),
  );
  for (const [font, ok] of loaded) expect(ok, `${font} loaded`).toBe(true);
});

test('keyboard: skip link moves focus to main content', async ({ page }) => {
  await page.goto('/');
  const skip = page.getByRole('link', { name: 'ข้ามไปยังเนื้อหา' });
  // The SPA renders after load; pressing Tab before then focuses nothing.
  await expect(page.getByRole('main')).toBeVisible();
  await page.keyboard.press('Tab');
  await expect(skip).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/#main$/);
});

// Smallest phone and iPad portrait, in addition to the three projects (DESIGN_SYSTEM §5).
for (const [name, viewport] of [
  ['small phone 320×640', { width: 320, height: 640 }],
  ['iPad portrait 768×1024', { width: 768, height: 1024 }],
] as const)
  test(`no horizontal scrolling on ${name}`, async ({ browser }, info) => {
    test.skip(info.project.name !== 'desktop', 'viewport set explicitly; run once');
    const page = await browser.newPage({ viewport });
    for (const path of [
      '/',
      '/subjects/thai',
      '/learn/thai/thai.grammar',
      '/practice/english/all',
      '/exam/chinese',
      '/progress',
      '/settings',
    ]) {
      await page.goto(path);
      await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - window.innerWidth,
      );
      expect(overflow, path).toBeLessThanOrEqual(0);
    }
    await page.close();
  });

test('Chinese text inside Thai headings is marked lang="zh"', async ({ page }) => {
  await page.goto('/learn/chinese/chinese.l12');
  await expect(page.getByRole('heading', { level: 1 }).locator('[lang="zh"]')).toHaveText(
    '第十二课 水果和蔬菜',
  );
});

test('third-party licence notices are served (not swallowed by the SPA)', async ({ request }) => {
  const r = await request.get('/third-party-notices.txt');
  expect(r.ok()).toBe(true);
  expect(await r.text()).toContain('SIL Open Font License');
});

test('lesson illustrations load and fit the screen', async ({ page }) => {
  for (const path of [
    '/learn/health/health.nutrition',
    '/learn/science/science.wind',
    '/learn/history/history.kings',
  ]) {
    await page.goto(path);
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    const imgs = page.locator('main figure img');
    expect(await imgs.count()).toBeGreaterThan(0);
    for (const img of await imgs.all()) {
      await img.scrollIntoViewIfNeeded();
      await expect
        .poll(() => img.evaluate((i: HTMLImageElement) => i.naturalWidth))
        .toBeGreaterThan(0);
      expect(await img.getAttribute('alt')).toBeTruthy();
    }
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth,
    );
    expect(overflow).toBeLessThanOrEqual(0);
  }
});
