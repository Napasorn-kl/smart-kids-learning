import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { fixtureQuestions } from '@/dev/fixtures';
import { QuestionPlayer, QuestionView, type Question } from '@/features/question-engine';

const fx = (id: string) => fixtureQuestions.find((f) => f.id === id)!;

function setup(q: Question) {
  const onChecked = vi.fn();
  const user = userEvent.setup();
  render(
    <QuestionPlayer question={q} seed="t" onChecked={onChecked} next={<button>ข้อต่อไป</button>} />,
  );
  const check = () => user.click(screen.getByRole('button', { name: /ตรวจคำตอบ|ดูแนวคำตอบ/ }));
  return { user, onChecked, check };
}

describe('QuestionPlayer', () => {
  it('mcq: check disabled until answered, scores once and locks', async () => {
    const { user, onChecked, check } = setup(fx('fx-mcq-001'));
    expect(screen.getByRole('button', { name: 'ตรวจคำตอบ' })).toBeDisabled();
    await user.click(screen.getByRole('radio', { name: /ก้อนหิน/ }));
    await check();
    expect(onChecked).toHaveBeenCalledTimes(1);
    expect(onChecked.mock.calls[0]![0].result.status).toBe('incorrect');
    expect(screen.getByText('ยังไม่ถูก ไม่เป็นไรนะ')).toBeInTheDocument();
    expect(screen.getByText(/คำตอบที่ถูก:/).parentElement).toHaveTextContent('ลูกโป่ง');
    expect(screen.getByText(/ลูกโป่งพองได้เพราะ/)).toBeInTheDocument();
    for (const r of screen.getAllByRole('radio')) expect(r).toBeDisabled();
    expect(screen.queryByRole('button', { name: 'ตรวจคำตอบ' })).toBeNull();
    expect(screen.getByRole('button', { name: 'ข้อต่อไป' })).toBeInTheDocument();
  });

  it('mcq: keyboard only (arrow keys + Enter)', async () => {
    const { user, onChecked } = setup(fx('fx-mcq-002'));
    await user.tab();
    expect(screen.getAllByRole('radio')[0]).toHaveFocus();
    await user.keyboard(' ');
    await user.keyboard('{ArrowDown}{ArrowDown}{ArrowDown}');
    expect(screen.getByRole('radio', { name: 'ถูกทุกข้อ' })).toBeChecked();
    await user.tab();
    await user.keyboard('{Enter}');
    expect(onChecked.mock.calls[0]![0].result.status).toBe('correct');
    expect(screen.getByText('เก่งมาก! ตอบถูก')).toBeInTheDocument();
  });

  it('hint toggles and is recorded', async () => {
    const { user, onChecked, check } = setup(fx('fx-mcq-001'));
    const hint = screen.getByRole('button', { name: 'ขอคำใบ้' });
    expect(hint).toHaveAttribute('aria-expanded', 'false');
    await user.click(hint);
    expect(screen.getByText(/ลองนึกถึงของที่เราเป่าลม/)).toBeInTheDocument();
    await user.click(screen.getByRole('radio', { name: /ลูกโป่ง/ }));
    await check();
    expect(onChecked.mock.calls[0]![0].hintUsed).toBe(true);
  });

  it('multi_select', async () => {
    const { user, onChecked, check } = setup(fx('fx-multi-001'));
    await user.click(screen.getByRole('checkbox', { name: /ต้องการที่อยู่/ }));
    await user.click(screen.getByRole('checkbox', { name: /มีน้ำหนัก/ }));
    await check();
    expect(onChecked.mock.calls[0]![0].result.status).toBe('correct');
  });

  it('true_false', async () => {
    const { user, onChecked, check } = setup(fx('fx-tf-001'));
    await user.click(screen.getByRole('radio', { name: /ผิด/ }));
    await check();
    expect(onChecked.mock.calls[0]![0].result.status).toBe('incorrect');
    expect(screen.getByText(/คำตอบที่ถูก:/).parentElement).toHaveTextContent('ถูก');
  });

  it('fill_blank: typing and word bank', async () => {
    const { user, onChecked, check } = setup(fx('fx-fill-001'));
    await user.type(screen.getByRole('textbox', { name: 'ช่องว่างที่ 1' }), 'I');
    expect(screen.getByRole('button', { name: 'ตรวจคำตอบ' })).toBeDisabled();
    await user.type(screen.getByRole('textbox', { name: 'ช่องว่างที่ 2' }), 'she');
    await check();
    expect(onChecked.mock.calls[0]![0].result.status).toBe('correct');
  });

  it('fill_blank word bank shows the right answer when wrong', async () => {
    const { user, onChecked, check } = setup(fx('fx-fill-002'));
    const bank = (n: number) => within(screen.getByRole('radiogroup', { name: `ช่องว่างที่ ${n}` }));
    await user.click(bank(1).getByRole('radio', { name: 'a' }));
    await user.click(bank(2).getByRole('radio', { name: 'a' }));
    expect(bank(1).getByRole('radio', { name: 'a' })).toBeChecked();
    await check();
    expect(onChecked.mock.calls[0]![0].result.parts).toEqual({ 1: false, 2: true });
    expect(screen.getByText('(an)')).toBeInTheDocument();
  });

  it('matching: tap left then right; re-pairing moves the pair', async () => {
    const { user, onChecked, check } = setup(fx('fx-match-001'));
    const pair = async (l: string, r: string) => {
      await user.click(screen.getByRole('button', { name: new RegExp(`^${l}`) }));
      await user.click(screen.getByRole('button', { name: new RegExp(`^${r}`) }));
    };
    await pair('水', 'ไฟ');
    expect(screen.getByRole('button', { name: /^水 \(คู่กับ ไฟ\)/ })).toBeInTheDocument();
    await pair('火', 'ไฟ'); // steals ไฟ from 水
    expect(screen.getByRole('button', { name: /^水$/ })).toBeInTheDocument();
    await pair('水', 'น้ำ');
    await pair('山', 'ภูเขา');
    await check();
    expect(onChecked.mock.calls[0]![0].result.status).toBe('correct');
  });

  it('ordering: starts shuffled (answerable), arrows reorder, focus follows', async () => {
    const { user, onChecked, check } = setup(fx('fx-order-001'));
    const readOrder = () =>
      within(screen.getByRole('list'))
        .getAllByRole('listitem')
        .map((li) => li.textContent?.replace(/^\d+/, '').split('เลื่อน')[0] ?? '');
    expect(screen.getByRole('button', { name: 'ตรวจคำตอบ' })).toBeEnabled();
    const target = ['เปิดน้ำให้มือเปียก', 'ถูสบู่ให้ทั่วมือ', 'ล้างฟองออกด้วยน้ำสะอาด', 'เช็ดมือให้แห้ง'];
    // bubble each target item up to its place
    for (let pos = 0; pos < target.length; pos++) {
      while (readOrder().findIndex((t) => t.startsWith(target[pos]!)) > pos) {
        await user.click(screen.getByRole('button', { name: `เลื่อน ${target[pos]} ขึ้น` }));
      }
    }
    expect(document.activeElement?.getAttribute('data-item')).toBeTruthy();
    await check();
    expect(onChecked.mock.calls[0]![0].result.status).toBe('correct');
  });

  it('classification', async () => {
    const { user, onChecked, check } = setup(fx('fx-class-001'));
    const choose = (item: string, cat: string) =>
      user.click(
        within(screen.getByRole('group', { name: item })).getByRole('radio', { name: cat }),
      );
    await choose('ปลูกต้นไม้', 'ช่วยลดมลพิษ');
    await choose('เผาขยะ', 'ช่วยลดมลพิษ');
    await choose('ปั่นจักรยาน', 'ช่วยลดมลพิษ');
    await check();
    expect(onChecked.mock.calls[0]![0].result.status).toBe('incorrect');
    expect(screen.getByText('คำตอบที่ถูก: ทำให้เกิดมลพิษ')).toBeInTheDocument();
  });

  it('short_answer reveals model answer + rubric, never auto-scores', async () => {
    const { user, onChecked, check } = setup(fx('fx-short-001'));
    await user.type(screen.getByRole('textbox', { name: 'คำตอบของหนู' }), 'ใช้หายใจ');
    await check();
    expect(onChecked.mock.calls[0]![0].result).toEqual({ status: 'manual', score: 0, maxScore: 0 });
    expect(screen.getByText('แนวคำตอบ')).toBeInTheDocument();
    const rubric = screen.getByRole('radio', { name: /2 คะแนน/ });
    await user.click(rubric);
    expect(rubric).toBeChecked();
  });

  it('reading: partial result shows count', async () => {
    const { user, onChecked, check } = setup(fx('fx-read-001'));
    expect(screen.getByRole('heading', { name: 'My Cat' })).toBeInTheDocument();
    await user.click(screen.getByRole('radio', { name: /black/ }));
    await user.click(screen.getAllByRole('radio', { name: /ถูก/ })[0]!);
    await check();
    expect(onChecked.mock.calls[0]![0].result).toMatchObject({
      status: 'partial',
      score: 1,
      maxScore: 2,
    });
    expect(screen.getByText('ตอบถูก 1 จาก 2 ข้อ')).toBeInTheDocument();
  });
});

describe('QuestionView in exam mode', () => {
  it('shows no marks or answers without a result', () => {
    render(<QuestionView question={fx('fx-mcq-001')} response="b" onChange={() => {}} seed="t" />);
    expect(screen.queryByText('ถูก')).toBeNull();
    expect(screen.queryByText(/คำตอบที่ถูก/)).toBeNull();
    expect(screen.queryByText(/ลูกโป่งพองได้เพราะ/)).toBeNull();
  });
});
