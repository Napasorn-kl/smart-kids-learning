import { expect, test } from '@playwright/test';

const SUBJECTS = ['thai', 'math', 'english', 'science', 'social', 'history', 'health', 'chinese'];

test('home shows eight subjects with honest zero progress', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('สวัสดี');
  const cards = page.locator('main a[data-subject]');
  await expect(cards).toHaveCount(8);
  for (const bar of await page.getByRole('progressbar').all())
    await expect(bar).toHaveAttribute('aria-valuenow', '0');
});

const deepLinks = [
  '/subjects',
  ...SUBJECTS.map((s) => `/subjects/${s}`),
  '/learn/science/science.air',
  '/practice/thai/thai.grammar.karan',
  '/practice/english/all',
  '/exam/chinese',
  '/review/health',
  '/review/all',
  '/progress',
  '/settings',
];

for (const path of deepLinks) {
  test(`deep link + refresh works: ${path}`, async ({ page }) => {
    const res = await page.goto(path);
    expect(res?.status()).toBe(200);
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    await page.reload();
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    await expect(page.getByText('ไม่พบหน้าที่ต้องการ')).toHaveCount(0);
  });
}

test('unknown routes show friendly not-found page', async ({ page }) => {
  await page.goto('/subjects/art');
  await expect(page.getByText('ไม่พบหน้าที่ต้องการ')).toBeVisible();
});

test('navigate from home to a subject and back', async ({ page }) => {
  await page.goto('/');
  await page.locator('main a[data-subject="science"]').click();
  await expect(page).toHaveURL(/\/subjects\/science$/);
  await expect(page.getByRole('heading', { level: 1, name: 'วิทยาศาสตร์' })).toBeVisible();
  await page.getByRole('link', { name: 'วิชาทั้งหมด' }).click();
  await expect(page).toHaveURL(/\/subjects$/);
});

test('math is listed while its content waits for owner approval: honest "being prepared" states', async ({
  page,
}) => {
  await page.goto('/subjects/math');
  await expect(page.getByRole('heading', { level: 1, name: 'คณิตศาสตร์' })).toBeVisible();
  await page.goto('/learn/math/math.division');
  await expect(page.getByText('สรุปบทเรียนกำลังเตรียมอยู่')).toBeVisible();
  await page.goto('/practice/math/all');
  await expect(page.getByText('ยังไม่มีแบบฝึกในหัวข้อนี้')).toBeVisible();
});
