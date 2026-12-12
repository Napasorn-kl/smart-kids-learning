import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import { answer, currentCard, currentId, PLAY } from './helpers';

const axe = async (page: Page) => {
  const r = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'])
    .analyze();
  return r.violations
    .filter((v) => v.impact === 'serious' || v.impact === 'critical')
    .map((v) => v.id);
};

test.describe('production build', () => {
  test('all eight subjects are published; a fresh review list is an honest empty state', async ({
    page,
  }) => {
    const counts: Record<string, number> = {
      thai: 145,
      math: 152,
      english: 177,
      science: 84,
      social: 61,
      history: 71,
      health: 67,
      chinese: 97,
    };
    for (const [subject, n] of Object.entries(counts)) {
      await page.goto(`/practice/${subject}/all`);
      await expect(page.getByText(/เลือกแบบที่อยากฝึก/)).toContainText(String(n));
    }
    await page.goto('/review/thai');
    await expect(page.getByText('ยังไม่มีข้อที่ตอบผิดเลย เก่งจัง!')).toBeVisible();
    await page.goto('/learn/thai/thai.grammar');
    await expect(page.getByRole('heading', { name: /การันต์ คำยืม และชนิดของคำ/ })).toBeVisible();
    expect(await axe(page)).toEqual([]);
  });

  test('approved science content is published: practice, exam and lesson', async ({ page }) => {
    await page.goto('/practice/science/all');
    await expect(page.getByText(/เลือกแบบที่อยากฝึก/)).toContainText('84');
    await page.goto('/exam/science');
    await expect(page.getByText('ข้อสอบจำลองจะสุ่มข้อจากทุกหัวข้อของวิชานี้')).toBeVisible();
    await page.goto('/learn/science/science.air');
    const chart = page.getByRole('img', { name: /ไนโตรเจน 78 ส่วน/ });
    await expect(chart).toBeVisible();
    await page.getByRole('button', { name: /แก๊สไนโตรเจน/ }).click();
    await expect(page.getByText(/ช่วยเจือจางแก๊สออกซิเจน/).first()).toBeVisible();
    expect(await axe(page)).toEqual([]);
  });
});

test.describe('playground build (sample questions)', () => {
  test('kid flow: subject page → "ทบทวนวันนี้" starts at once; setup shows big presets', async ({
    page,
  }) => {
    await page.goto(`${PLAY}/subjects/science`);
    await expect(page.getByRole('link', { name: /ขั้นที่ 1.*อ่านสรุป/ })).toBeVisible();
    expect(await axe(page)).toEqual([]);
    await page.getByRole('link', { name: /ทบทวนวันนี้/ }).click();
    await expect(page.getByText('ข้อ 1/7')).toBeVisible();
    await page.goto(`${PLAY}/practice/science/all`);
    for (const name of [/ทบทวนวันนี้/, /อุ่นเครื่อง/, /ฝึกปกติ/])
      await expect(page.getByRole('button', { name })).toBeVisible();
    await expect(page.getByRole('button', { name: 'เริ่มฝึก' })).toBeHidden();
    await page.getByText(/เลือกเอง/).click();
    await expect(page.getByRole('button', { name: 'เริ่มฝึก' })).toBeVisible();
    expect(await axe(page)).toEqual([]);
  });

  test('practice: answer all (one wrong, one skipped) → results → review → fix the wrong one', async ({
    page,
  }) => {
    await page.goto(`${PLAY}/practice/science/all`);
    await expect(page.getByText(/เลือกแบบที่อยากฝึก/)).toBeVisible();
    await page.getByRole('button', { name: /ฝึกปกติ/ }).click();

    let wrongDone = false;
    let skipped = false;
    for (let n = 1; n <= 7; n++) {
      await expect(page.getByText(`ข้อ ${n}/7`)).toBeVisible();
      const id = await currentId(page);
      const c = currentCard(page);
      if (!skipped && id === 'fx-tf-001') {
        skipped = true;
        await c.getByRole('button', { name: 'ข้าม' }).click();
        continue;
      }
      const wrong = !wrongDone && id === 'fx-mcq-001';
      if (wrong) wrongDone = true;
      await answer(c, id, wrong);
      await c.getByRole('button', { name: /ตรวจคำตอบ|ดูแนวคำตอบ/ }).click();
      await c.getByRole('button', { name: n === 7 ? 'ดูผลคะแนน' : 'ข้อต่อไป' }).click();
    }

    await expect(page.getByRole('heading', { name: 'ผลการฝึก' })).toBeVisible();
    // 7 questions: short answer (manual) excluded → max 6; 1 wrong, 1 skipped → 4/6
    await expect(page.getByText('/6 คะแนน')).toBeVisible();
    await expect(page.locator('dd').filter({ hasText: /^4$/ })).toHaveCount(1);
    await expect(page.getByText('ตรวจเอง (ไม่คิดคะแนน)')).toBeVisible();
    await expect(page.getByRole('heading', { name: 'เฉลยรายข้อ' })).toBeVisible();
    expect(await axe(page)).toEqual([]);

    await page.getByRole('link', { name: 'ทบทวนข้อผิด' }).click();
    await expect(page.getByText('มีข้อที่ควรฝึกซ้ำ')).toBeVisible();
    await expect(page.getByText(/ผิด 1 ครั้ง/)).toBeVisible();
    await page.getByRole('button', { name: 'ฝึกข้อที่ผิดอีกครั้ง' }).click();
    const c = currentCard(page);
    await answer(c, 'fx-mcq-001');
    await c.getByRole('button', { name: 'ตรวจคำตอบ' }).click();
    await c.getByRole('button', { name: 'ดูผลคะแนน' }).click();
    await expect(page.getByRole('heading', { name: 'ผลการทบทวน' })).toBeVisible();
    await page.getByRole('button', { name: 'กลับไปรายการข้อผิด' }).click();
    await expect(page.getByText('ยังไม่มีข้อที่ตอบผิดเลย เก่งจัง!')).toBeVisible();
  });

  test('exam: no feedback while answering, flag, navigator, confirm submit, results', async ({
    page,
  }) => {
    await page.goto(`${PLAY}/exam/science`);
    await page.getByRole('button', { name: 'เริ่มทำข้อสอบ' }).click();
    await expect(page.getByText(/ข้อ 1\/7/)).toBeVisible();

    // Answer the first two questions; no right/wrong shown during the exam
    for (let i = 0; i < 2; i++) {
      const id = await currentId(page);
      await answer(currentCard(page), id);
      await expect(page.getByText(/คำตอบที่ถูก|เก่งมาก|ยังไม่ถูก/)).toHaveCount(0);
      if (i === 1) await page.getByRole('button', { name: 'ทำเครื่องหมาย' }).click();
      await page.getByRole('button', { name: 'ถัดไป' }).click();
    }
    await expect(page.getByText('ข้อ 3/7 · ตอบแล้ว 2')).toBeVisible();

    await page.getByRole('button', { name: 'ภาพรวมข้อ' }).click();
    await expect(page.getByRole('button', { name: 'ข้อ 2: ตอบแล้ว, ทำเครื่องหมาย' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'ข้อ 5: ยังไม่ตอบ' })).toBeVisible();
    expect(await axe(page)).toEqual([]);
    await page.getByRole('button', { name: 'ข้อ 7: ยังไม่ตอบ' }).click();
    await expect(page.getByText(/ข้อ 7\/7/)).toBeVisible();

    await page.getByRole('button', { name: 'ส่งคำตอบ', exact: true }).click();
    const dialog = page.getByRole('dialog', { name: 'ส่งคำตอบเลยไหม?' });
    await expect(dialog).toBeVisible();
    await expect(dialog).toContainText('ตอบแล้ว 2/7 ข้อ · ยังไม่ตอบ 5 ข้อ · ทำเครื่องหมาย 1 ข้อ');
    await expect(dialog.getByRole('button', { name: 'กลับไปทำต่อ' })).toBeFocused();
    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();
    await page.getByRole('button', { name: 'ส่งคำตอบ', exact: true }).click();
    await dialog.getByRole('button', { name: 'ยืนยันส่งคำตอบ' }).click();

    await expect(page.getByRole('heading', { name: 'ผลสอบ' })).toBeVisible();
    await expect(page.locator('details')).toHaveCount(7);
    await expect(page.locator('summary').filter({ hasText: 'ไม่ได้ตอบ' })).toHaveCount(5);
    expect(await axe(page)).toEqual([]);
  });

  test('exam resume after leaving the page keeps answers', async ({ page }) => {
    await page.goto(`${PLAY}/exam/science`);
    await page.getByRole('button', { name: 'เริ่มทำข้อสอบ' }).click();
    const id = await currentId(page);
    await answer(currentCard(page), id);
    await page.getByRole('link', { name: 'วิทยาศาสตร์' }).first().click();
    await expect(page).toHaveURL(/\/subjects\/science$/);
    await page.getByRole('link', { name: 'ข้อสอบจำลอง' }).click();
    await expect(page.getByText('มีข้อสอบที่ทำค้างไว้')).toBeVisible();
    await expect(page.getByText('ตอบแล้ว 1/7 ข้อ')).toBeVisible();
    await page.getByRole('button', { name: 'ทำต่อ' }).click();
    await expect(page.getByText('ข้อ 1/7 · ตอบแล้ว 1')).toBeVisible();
  });

  test('timed exam auto-submits when time is up', async ({ page }) => {
    await page.clock.install();
    await page.goto(`${PLAY}/exam/science`);
    await page.getByText('15 นาที').click();
    await page.getByRole('button', { name: 'เริ่มทำข้อสอบ' }).click();
    await expect(page.getByRole('timer')).toContainText('15:00');
    await page.clock.fastForward('10:30');
    await expect(page.getByRole('timer')).toContainText('4:30');
    await page.clock.fastForward('05:00');
    await expect(page.getByText('หมดเวลาแล้ว ระบบส่งคำตอบให้อัตโนมัติ')).toBeVisible();
    await expect(page.getByRole('heading', { name: 'ผลสอบ' })).toBeVisible();
  });

  test('lesson page renders blocks and a mini quiz', async ({ page }) => {
    await page.goto(`${PLAY}/learn/science/science.air`);
    await expect(page.getByRole('heading', { name: '(ตัวอย่าง) อากาศรอบตัวเรา' })).toBeVisible();
    await expect(page.getByText('ประเด็นสำคัญ')).toBeVisible();
    await expect(page.getByRole('table')).toBeVisible();
    const c = page.locator('[data-question-id="fx-mcq-001"]');
    await answer(c, 'fx-mcq-001');
    await c.getByRole('button', { name: 'ตรวจคำตอบ' }).click();
    await expect(c.getByText('เก่งมาก! ตอบถูก')).toBeVisible();
    expect(await axe(page)).toEqual([]);
  });

  test('screenshots of modes', async ({ page }, info) => {
    test.skip(info.project.name === 'desktop');
    const shot = (n: string) =>
      page.screenshot({ path: `test-results/screenshots/${info.project.name}-mode-${n}.png` });
    await page.goto(`${PLAY}/practice/science/all`);
    await shot('practice-setup');
    await page.getByRole('button', { name: /ฝึกปกติ/ }).click();
    await currentId(page);
    await shot('practice-question');
    await page.goto(`${PLAY}/exam/science`);
    await page.getByText('30 นาที').click();
    await page.getByRole('button', { name: 'เริ่มทำข้อสอบ' }).click();
    await page.getByRole('button', { name: 'ภาพรวมข้อ' }).click();
    await shot('exam-navigator');
    await page.getByRole('button', { name: 'ส่งคำตอบตอนนี้' }).click();
    await shot('exam-confirm');
    await page.getByRole('button', { name: 'ยืนยันส่งคำตอบ' }).click();
    await expect(page.getByRole('heading', { name: 'ผลสอบ' })).toBeVisible();
    await page.screenshot({
      path: `test-results/screenshots/${info.project.name}-mode-results.png`,
      fullPage: info.project.name !== 'phone',
    });
  });
});
