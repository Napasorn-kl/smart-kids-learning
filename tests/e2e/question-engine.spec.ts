import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Locator, type Page } from '@playwright/test';

const PLAYGROUND = 'http://localhost:4174/dev/questions';
const card = (page: Page, id: string) => page.locator(`[data-question-id="${id}"]`);
const check = (c: Locator) => c.getByRole('button', { name: /ตรวจคำตอบ|ดูแนวคำตอบ/ }).click();

test.beforeEach(async ({ page }) => {
  await page.goto(PLAYGROUND);
  await expect(page.getByRole('heading', { level: 1, name: 'ทดสอบชนิดคำถาม' })).toBeVisible();
});

test('playground route does not exist in the production build', async ({ page }) => {
  await page.goto('/dev/questions');
  await expect(page.getByText('ไม่พบหน้าที่ต้องการ')).toBeVisible();
});

test('every question type renders without axe serious/critical issues', async ({ page }) => {
  await expect(page.locator('[data-question-type]')).toHaveCount(11);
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

test('answer every type correctly (tap/click) — feedback, lock and no horizontal scroll', async ({
  page,
}) => {
  let c = card(page, 'fx-mcq-001');
  await c.getByText('ลูกโป่ง').click();
  await check(c);
  await expect(c.getByText('เก่งมาก! ตอบถูก')).toBeVisible();
  await expect(c.getByRole('radio').first()).toBeDisabled();

  c = card(page, 'fx-multi-001');
  await c.getByText('ต้องการที่อยู่').click();
  await c.getByText('มีน้ำหนัก').click();
  await check(c);
  await expect(c.getByText('เก่งมาก! ตอบถูก')).toBeVisible();

  c = card(page, 'fx-tf-001');
  await c.getByText('ถูก', { exact: true }).click();
  await check(c);
  await expect(c.getByText('เก่งมาก! ตอบถูก')).toBeVisible();

  c = card(page, 'fx-fill-001');
  await c.getByRole('textbox', { name: 'ช่องว่างที่ 1' }).fill('i');
  await c.getByRole('textbox', { name: 'ช่องว่างที่ 2' }).fill('He.');
  await check(c);
  await expect(c.getByText('เก่งมาก! ตอบถูก')).toBeVisible();

  c = card(page, 'fx-fill-002');
  await c.getByRole('radiogroup', { name: 'ช่องว่างที่ 1' }).getByText('an', { exact: true }).click();
  await c.getByRole('radiogroup', { name: 'ช่องว่างที่ 2' }).getByText('a', { exact: true }).click();
  await check(c);
  await expect(c.getByText('เก่งมาก! ตอบถูก')).toBeVisible();

  c = card(page, 'fx-match-001');
  for (const [l, r] of [
    ['水', 'น้ำ'],
    ['火', 'ไฟ'],
    ['山', 'ภูเขา'],
  ] as const) {
    await c.getByRole('button', { name: new RegExp(`^${l}`) }).click();
    await c.getByRole('button', { name: new RegExp(`^${r}`) }).click();
  }
  await check(c);
  await expect(c.getByText('เก่งมาก! ตอบถูก')).toBeVisible();

  c = card(page, 'fx-order-001');
  const target = ['เปิดน้ำให้มือเปียก', 'ถูสบู่ให้ทั่วมือ', 'ล้างฟองออกด้วยน้ำสะอาด', 'เช็ดมือให้แห้ง'];
  for (let pos = 0; pos < target.length; pos++) {
    for (let guard = 0; guard < 4; guard++) {
      const texts = await c.getByRole('listitem').allTextContents();
      if (texts.findIndex((t) => t.includes(target[pos]!)) <= pos) break;
      await c.getByRole('button', { name: `เลื่อน ${target[pos]} ขึ้น` }).click();
    }
  }
  await check(c);
  await expect(c.getByText('เก่งมาก! ตอบถูก')).toBeVisible();

  c = card(page, 'fx-class-001');
  for (const [item, cat] of [
    ['ปลูกต้นไม้', 'ช่วยลดมลพิษ'],
    ['เผาขยะ', 'ทำให้เกิดมลพิษ'],
    ['ปั่นจักรยาน', 'ช่วยลดมลพิษ'],
  ]) {
    await c.getByRole('group', { name: item }).getByText(cat!).click();
  }
  await check(c);
  await expect(c.getByText('เก่งมาก! ตอบถูก')).toBeVisible();

  c = card(page, 'fx-short-001');
  await c.getByRole('textbox', { name: 'คำตอบของหนู' }).fill('ใช้หายใจ');
  await check(c);
  await expect(c.getByRole('heading', { name: 'แนวคำตอบ' })).toBeVisible();

  c = card(page, 'fx-read-001');
  await c.getByText('white', { exact: true }).click();
  await c.getByText('ถูก', { exact: true }).click();
  await check(c);
  await expect(c.getByText('เก่งมาก! ตอบถูก')).toBeVisible();

  await expect(page.getByTestId('check-log')).toHaveText(
    JSON.stringify([
      ['fx-mcq-001', 'correct', 1],
      ['fx-multi-001', 'correct', 1],
      ['fx-tf-001', 'correct', 1],
      ['fx-fill-001', 'correct', 1],
      ['fx-fill-002', 'correct', 1],
      ['fx-match-001', 'correct', 1],
      ['fx-order-001', 'correct', 1],
      ['fx-class-001', 'correct', 1],
      ['fx-short-001', 'manual', 0],
      ['fx-read-001', 'correct', 2],
    ]),
  );
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - window.innerWidth,
  );
  expect(overflow).toBeLessThanOrEqual(0);
});

test('wrong answer shows the correct one and the explanation', async ({ page }) => {
  const c = card(page, 'fx-mcq-001');
  await c.getByText('ดินสอ').click();
  await check(c);
  await expect(c.getByText('ยังไม่ถูก ไม่เป็นไรนะ')).toBeVisible();
  await expect(c.getByText('คำตอบที่ถูก:')).toBeVisible();
  await expect(c.getByText(/อากาศต้องการที่อยู่/)).toBeVisible();
});

test('keyboard only: mcq with arrows, check with Enter', async ({ page }, info) => {
  test.skip(info.project.name === 'phone', 'keyboard flow tested on tablet/desktop');
  const c = card(page, 'fx-mcq-002');
  await c.getByRole('radio').first().focus();
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('ArrowDown');
  await page.keyboard.press('ArrowDown');
  await expect(c.getByRole('radio', { name: 'ถูกทุกข้อ' })).toBeChecked();
  await page.keyboard.press('Tab');
  await expect(c.getByRole('button', { name: 'ตรวจคำตอบ' })).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(c.getByText('เก่งมาก! ตอบถูก')).toBeVisible();
});

test('interactive controls are at least 44px tall', async ({ page }) => {
  const small = await page.evaluate(() =>
    [
      ...document.querySelectorAll(
        'main button, main label, main select, main input[type=text], main textarea',
      ),
    ]
      .filter(
        (el) => (el as HTMLElement).offsetParent !== null && !el.classList.contains('sr-only'),
      )
      .map((el) => ({
        el: (el.textContent || el.getAttribute('aria-label') || el.tagName).slice(0, 30),
        h: el.getBoundingClientRect().height,
      }))
      .filter((x) => x.h < 44),
  );
  expect(small).toEqual([]);
});

test('screenshot question types', async ({ page }, info) => {
  test.skip(info.project.name === 'desktop');
  for (const id of ['fx-mcq-001', 'fx-match-001', 'fx-order-001', 'fx-fill-001']) {
    const c = card(page, id);
    await c.scrollIntoViewIfNeeded();
    await c.screenshot({ path: `test-results/screenshots/${info.project.name}-q-${id}.png` });
  }
  const c = card(page, 'fx-mcq-001');
  await c.getByText('ดินสอ').click();
  await check(c);
  await c.screenshot({
    path: `test-results/screenshots/${info.project.name}-q-feedback-wrong.png`,
  });
});

test('every answer tile fits a 320 px phone, even with the largest text', async ({ browser }) => {
  // The narrowest phone + the "ใหญ่มาก" text setting: nothing may poke out of its box
  // (owner's report: matching words were cut off on a phone).
  const ctx = await browser.newContext({ viewport: { width: 320, height: 700 } });
  const page = await ctx.newPage();
  await page.goto(PLAYGROUND);
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  await page.evaluate(() => document.documentElement.style.setProperty('--font-scale', '1.25'));
  const problems = await page.evaluate(() => {
    const out: string[] = [];
    if (document.documentElement.scrollWidth > innerWidth) out.push('page scrolls sideways');
    for (const el of document.querySelectorAll('main li, main button, main label, main p')) {
      if (el.closest('.sr-only')) continue; // screen-reader-only text is clipped on purpose
      const r = el.getBoundingClientRect();
      const p = el.parentElement!.getBoundingClientRect();
      if (r.width && (r.right > p.right + 1 || r.left < p.left - 1))
        out.push(`box wider than its parent: ${el.textContent?.trim().slice(0, 30)}`);
      // Text inside its own tile.
      const range = document.createRange();
      range.selectNodeContents(el);
      const t = range.getBoundingClientRect();
      if (t.width && t.right > r.right + 1)
        out.push(`text cut off: ${el.textContent?.trim().slice(0, 30)}`);
    }
    return out;
  });
  expect(problems).toEqual([]);
  await ctx.close();
});
