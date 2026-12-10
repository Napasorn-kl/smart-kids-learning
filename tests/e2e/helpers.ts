import { expect, type Locator, type Page } from '@playwright/test';

export const PLAY = 'http://localhost:4174';

/** Answer a SAMPLE (fixture) question correctly, or wrongly when `wrong` is true. */
export async function answer(c: Locator, id: string, wrong = false) {
  switch (id) {
    case 'fx-mcq-001':
      return c.getByText(wrong ? 'ดินสอ' : 'ลูกโป่ง', { exact: true }).click();
    case 'fx-mcq-002':
      return c.getByText(wrong ? 'คน' : 'ถูกทุกข้อ', { exact: true }).click();
    case 'fx-multi-001':
      await c.getByText('ต้องการที่อยู่', { exact: true }).click();
      return c.getByText(wrong ? 'มองเห็นเป็นสีแดง' : 'มีน้ำหนัก', { exact: true }).click();
    case 'fx-tf-001':
      return c.getByText(wrong ? 'ผิด' : 'ถูก', { exact: true }).click();
    case 'fx-short-001':
      return c.getByRole('textbox', { name: 'คำตอบของหนู' }).fill('ใช้หายใจ');
    case 'fx-class-001':
      for (const [item, cat] of [
        ['ปลูกต้นไม้', 'ช่วยลดมลพิษ'],
        ['เผาขยะ', wrong ? 'ช่วยลดมลพิษ' : 'ทำให้เกิดมลพิษ'],
        ['ปั่นจักรยาน', 'ช่วยลดมลพิษ'],
      ] as const)
        await c.getByRole('group', { name: item }).getByText(cat).click();
      return;
    case 'fx-order-001': {
      const target = ['เปิดน้ำให้มือเปียก', 'ถูสบู่ให้ทั่วมือ', 'ล้างฟองออกด้วยน้ำสะอาด', 'เช็ดมือให้แห้ง'];
      if (wrong)
        return c
          .getByRole('button', { name: /^เลื่อน .* ลง$/ })
          .first()
          .click();
      for (let pos = 0; pos < target.length; pos++)
        for (let g = 0; g < 4; g++) {
          const texts = await c.getByRole('listitem').allTextContents();
          if (texts.findIndex((t) => t.includes(target[pos]!)) <= pos) break;
          await c.getByRole('button', { name: `เลื่อน ${target[pos]} ขึ้น` }).click();
        }
      return;
    }
    default:
      throw new Error(`no answer helper for ${id}`);
  }
}

export const currentCard = (page: Page) => page.locator('main [data-question-id]').first();

export async function currentId(page: Page) {
  const c = currentCard(page);
  await expect(c).toBeVisible();
  return (await c.getAttribute('data-question-id'))!;
}
