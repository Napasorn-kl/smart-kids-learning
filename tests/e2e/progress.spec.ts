import { readFile } from 'node:fs/promises';
import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import { answer, currentCard, currentId, PLAY } from './helpers';

const axe = async (page: Page) =>
  (
    await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa']).analyze()
  ).violations
    .filter((v) => v.impact === 'serious' || v.impact === 'critical')
    .map((v) => v.id);

/** Wait longer than the save debounce so the change is in IndexedDB before a reload. */
const saved = (page: Page) => page.waitForTimeout(700);

const stars = (page: Page) => page.getByText(/สะสมแล้ว \d+ ดาว/);

test.describe('progress is saved on this device (playground build)', () => {
  test('finished lesson + stars survive a reload and show on the progress page', async ({
    page,
  }) => {
    await page.goto(`${PLAY}/learn/science/science.air`);
    await page.getByRole('button', { name: 'เรียนจบแล้ว' }).click();
    await expect(page.getByText('อ่านบทเรียนนี้จบแล้ว เก่งมาก!')).toBeVisible();
    await saved(page);
    await page.reload();
    await expect(page.getByText('อ่านบทเรียนนี้จบแล้ว เก่งมาก!')).toBeVisible();
    await page.goto(`${PLAY}/progress`);
    await expect(stars(page)).toHaveText('สะสมแล้ว 1 ดาว');
    await expect(page.getByText('อ่านบทเรียนจบ 1 บท')).toBeVisible();
    await expect(page.getByText('ได้แล้ว')).toHaveCount(1);
    expect(await axe(page)).toEqual([]);
  });

  test('practice result is recorded with topic accuracy', async ({ page }) => {
    await page.goto(`${PLAY}/practice/science/all`);
    await page.getByRole('button', { name: /ฝึกปกติ/ }).click();
    for (let n = 1; n <= 7; n++) {
      await expect(page.getByText(`ข้อ ${n}/7`)).toBeVisible();
      const id = await currentId(page);
      const c = currentCard(page);
      await answer(c, id);
      await c.getByRole('button', { name: /ตรวจคำตอบ|ดูแนวคำตอบ/ }).click();
      await c.getByRole('button', { name: n === 7 ? 'ดูผลคะแนน' : 'ข้อต่อไป' }).click();
    }
    await expect(page.getByRole('heading', { name: 'ผลการฝึก' })).toBeVisible();
    await saved(page);
    await page.goto(`${PLAY}/progress`);
    const card = page.locator('[data-subject="science"]').filter({ hasText: 'ครั้งล่าสุด' });
    await expect(card.getByText('ทำไปแล้ว')).toBeVisible();
    await expect(card.getByText('ความแม่นยำรายหัวข้อ')).toBeVisible();
    await page.reload();
    await expect(card.getByText('1 ชุด')).toBeVisible();
  });

  test('an unfinished exam survives a reload', async ({ page }) => {
    await page.goto(`${PLAY}/exam/science`);
    await page.getByRole('button', { name: 'เริ่มทำข้อสอบ' }).click();
    const id = await currentId(page);
    await answer(currentCard(page), id);
    await saved(page);
    await page.reload();
    const resume = page.getByRole('button', { name: 'ทำต่อ' });
    if (await resume.isVisible().catch(() => false)) await resume.click();
    await expect(page.getByText('ข้อ 1/7 · ตอบแล้ว 1')).toBeVisible();
  });

  test('profiles keep progress separate', async ({ page }) => {
    await page.goto(`${PLAY}/learn/science/science.air`);
    await page.getByRole('button', { name: 'เรียนจบแล้ว' }).click();
    await saved(page);
    await page.goto(`${PLAY}/settings`);
    await page.getByRole('button', { name: 'เพิ่มผู้เรียน' }).click();
    await page.getByLabel('ชื่อเล่น (ไม่ต้องใช้ชื่อจริง)').fill('ต้นกล้า');
    await page.getByText('🦊 จิ้งจอก').click();
    await page.getByRole('button', { name: 'เพิ่มผู้เรียน' }).click();
    await expect(page.getByText('ต้นกล้ากำลังใช้อยู่')).toBeVisible();
    await page.goto(`${PLAY}/progress`);
    await expect(page.getByText('ต้นกล้า', { exact: true })).toBeVisible();
    await expect(stars(page)).toHaveText('สะสมแล้ว 0 ดาว');
    await page.goto(`${PLAY}/settings`);
    await page.getByRole('button', { name: 'ใช้ชื่อนี้' }).click();
    await expect(page.getByText('เปลี่ยนเป็น ฉัน แล้ว')).toBeVisible();
    await page.goto(`${PLAY}/progress`);
    await expect(stars(page)).toHaveText('สะสมแล้ว 1 ดาว');
    await page.reload();
    await expect(page.getByText('ฉัน', { exact: true })).toBeVisible();
    await page.goto(`${PLAY}/settings`);
    await page.getByRole('button', { name: 'ลบ ต้นกล้า' }).click();
    await page.getByRole('dialog').getByRole('button', { name: 'ลบ', exact: true }).click();
    await expect(page.getByText('ลบ ต้นกล้า แล้ว')).toBeVisible();
    await expect(page.getByRole('listitem').filter({ hasText: 'ต้นกล้า' })).toHaveCount(0);
    expect(await axe(page)).toEqual([]);
  });

  test('export → reset → import restores progress; a bad file is refused', async ({
    page,
  }, info) => {
    await page.goto(`${PLAY}/learn/science/science.air`);
    await page.getByRole('button', { name: 'เรียนจบแล้ว' }).click();
    await saved(page);
    await page.goto(`${PLAY}/settings`);
    const download = page.waitForEvent('download');
    await page.getByRole('button', { name: 'สำรองข้อมูล', exact: true }).click();
    const file = info.outputPath('backup.json');
    await (await download).saveAs(file);
    const json = JSON.parse(await readFile(file, 'utf8'));
    expect(json.format).toBe('skl-progress');
    expect(JSON.stringify(json)).not.toContain('"exams"');

    await page.getByRole('button', { name: 'ล้างความก้าวหน้า' }).click();
    await page.getByRole('dialog').getByRole('button', { name: 'ล้างข้อมูล' }).click();
    await expect(page.getByText('ล้างความก้าวหน้าแล้ว')).toBeVisible();
    await page.goto(`${PLAY}/progress`);
    await expect(stars(page)).toHaveText('สะสมแล้ว 0 ดาว');

    await page.goto(`${PLAY}/settings`);
    const input = page.getByLabel('เลือกไฟล์สำรองข้อมูล');
    await input.setInputFiles({
      name: 'x.json',
      mimeType: 'application/json',
      buffer: Buffer.from('{"nope":1}'),
    });
    await expect(page.getByRole('alert')).toContainText('ไม่ใช่ไฟล์สำรองข้อมูล');
    await input.setInputFiles(file);
    const dialog = page.getByRole('dialog');
    await expect(dialog).toContainText('1 ดาว');
    await dialog.getByRole('button', { name: 'นำเข้า' }).click();
    await expect(page.getByText('นำเข้าข้อมูลเรียบร้อยแล้ว')).toBeVisible();
    await page.goto(`${PLAY}/progress`);
    await expect(stars(page)).toHaveText('สะสมแล้ว 1 ดาว');
  });

  test('font size preference applies and is remembered', async ({ page }) => {
    await page.goto(`${PLAY}/settings`);
    const size = () => page.evaluate(() => getComputedStyle(document.documentElement).fontSize);
    const base = parseFloat(await size());
    await page.getByText('ใหญ่มาก', { exact: true }).click();
    await expect.poll(async () => parseFloat(await size())).toBeCloseTo(base * 1.25, 0);
    await saved(page);
    await page.reload();
    await expect.poll(async () => parseFloat(await size())).toBeCloseTo(base * 1.25, 0);
  });
});

test.describe('PWA (production build)', () => {
  test('manifest and icons are served', async ({ page, request }) => {
    await page.goto('/');
    const href = await page.locator('link[rel="manifest"]').getAttribute('href');
    const m = await (await request.get(href!)).json();
    expect(m.lang).toBe('th');
    expect(m.display).toBe('standalone');
    const purposes = m.icons.map(
      (i: { sizes: string; purpose?: string }) => `${i.sizes}:${i.purpose ?? 'any'}`,
    );
    expect(purposes).toEqual(['192x192:any', '512x512:any', '512x512:maskable']);
    for (const i of m.icons) expect((await request.get(i.src)).ok()).toBe(true);
  });

  test('works offline after the first visit', async ({ page, context }) => {
    await page.goto('/');
    await page.evaluate(() => navigator.serviceWorker.ready);
    await page.reload(); // now controlled by the service worker
    await expect.poll(() => page.evaluate(() => !!navigator.serviceWorker.controller)).toBe(true);
    await context.setOffline(true);
    await page.goto('/practice/thai/all');
    await expect(page.getByText(/เลือกแบบที่อยากฝึก/)).toContainText('143');
    await expect(page.getByText('ตอนนี้ไม่มีอินเทอร์เน็ต ยังเรียนต่อได้ตามปกติ')).toBeVisible();
    await page.goto('/offline');
    await expect(page.getByRole('heading', { name: 'ใช้งานแบบออฟไลน์' })).toBeVisible();
    await context.setOffline(false);
  });
});
