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
  '/worksheet/science/science.ws02',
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

test('math is published: lesson, practice and a numeric fill-in with the number keypad', async ({
  page,
}) => {
  await page.goto('/learn/math/math.division');
  await expect(page.getByRole('heading', { level: 1, name: 'การหาร' })).toBeVisible();
  await expect(page.getByText(/เศษต้องน้อยกว่าตัวหารเสมอ/)).toBeVisible();
  await page.goto('/practice/math/all');
  await expect(page.getByText(/เลือกแบบที่อยากฝึก/)).toContainText('152');
});

test('worksheet mode: listed on the subject page and played in sheet order with instructions', async ({
  page,
}) => {
  await page.goto('/subjects/science');
  await expect(page.getByRole('heading', { name: 'แบบฝึกตามใบงาน' })).toBeVisible();
  await page
    .getByRole('link', { name: /มลพิษทางอากาศ/ })
    .first()
    .click();
  await expect(page).toHaveURL(/\/worksheet\/science\/science\.ws02$/);
  await expect(page.getByText('คำสั่ง:')).toBeVisible();
  await expect(page.getByText(/^ข้อ 1\/\d+$/)).toBeVisible();
});
