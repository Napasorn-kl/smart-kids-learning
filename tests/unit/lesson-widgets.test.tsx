import { mkdirSync, mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { loadContent } from '../../scripts/lib/load-content';
import { checkRules } from '../../scripts/lib/rules';
import { lessonWidgets } from '@/features/lessons/widgets';
import { LESSON_WIDGET_IDS } from '@/features/lessons/widgets/ids';
import { AirCompositionChart } from '@/features/lessons/widgets/AirCompositionChart';

describe('lesson widgets', () => {
  it('every registered id has a component', () => {
    expect(Object.keys(lessonWidgets).sort()).toEqual([...LESSON_WIDGET_IDS].sort());
  });

  it('air chart: exactly 100 cells and a correct accessible summary', async () => {
    const { container } = render(<AirCompositionChart />);
    const grid = screen.getByRole('img');
    expect(grid).toHaveAccessibleName(/ไนโตรเจน 78 ส่วน.*ออกซิเจน 21 ส่วน.*อื่น ๆ 1 ส่วน/);
    expect(container.querySelectorAll('[role="img"] > span')).toHaveLength(100);
    const user = userEvent.setup();
    const n2 = screen.getByRole('button', { name: /ไนโตรเจน/ });
    await user.click(n2);
    expect(n2).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByText(/ช่วยเจือจางแก๊สออกซิเจน/)).toBeInTheDocument();
  });

  it('validator rejects an unknown interactive component', () => {
    const dir = mkdtempSync(join(tmpdir(), 'skl-widget-'));
    for (const d of ['curricula', 'subjects', 'lessons/science'])
      mkdirSync(join(dir, d), { recursive: true });
    writeFileSync(
      join(dir, 'curricula/c.json'),
      JSON.stringify({
        id: 'p3-2569-t2-midterm',
        title: 'ป.3',
        grade: 'p3',
        academicYear: 2569,
        term: 2,
        exam: 'midterm',
        examLabel: 'สอบกลางภาค',
        subjects: ['science'],
      }),
    );
    writeFileSync(
      join(dir, 'subjects/science.json'),
      JSON.stringify({
        id: 'science',
        curriculumId: 'p3-2569-t2-midterm',
        title: 'วิทยาศาสตร์',
        shortTitle: 'วิทย์',
        lang: 'th',
        icon: 'flask-conical',
        scope: ['อากาศ'],
        chapters: [
          { id: 'science.air', title: 'อากาศ', topics: [{ id: 'science.air.x', title: 'x' }] },
        ],
      }),
    );
    writeFileSync(
      join(dir, 'lessons/science/l.json'),
      JSON.stringify({
        id: 'science.air',
        curriculumId: 'p3-2569-t2-midterm',
        subjectId: 'science',
        title: 'อากาศ',
        topicIds: ['science.air.x'],
        blocks: [
          { type: 'interactive', component: 'air-composition-chart' },
          { type: 'interactive', component: 'no-such-widget' },
        ],
        verification: 'verified',
        publication: 'draft',
      }),
    );
    const c = loadContent(dir);
    const msgs = [...c.errors, ...checkRules(c)].map((e) => e.message);
    expect(msgs).toEqual(['interactive component "no-such-widget" ไม่มีอยู่']);
  });
});

describe('MixedText', () => {
  it('marks Chinese runs inside Thai text with lang="zh"', async () => {
    const { MixedText } = await import('@/components/ui/MixedText');
    const { container } = render(<MixedText text="第十二课 水果和蔬菜 ผลไม้และผัก" />);
    const zh = container.querySelectorAll('[lang="zh"]');
    expect([...zh].map((e) => e.textContent)).toEqual(['第十二课 水果和蔬菜']);
    expect(container.textContent).toBe('第十二课 水果和蔬菜 ผลไม้และผัก');
  });
  it('leaves text without Chinese alone', async () => {
    const { MixedText } = await import('@/components/ui/MixedText');
    const { container } = render(<MixedText text="อากาศ air" />);
    expect(container.querySelector('[lang]')).toBeNull();
  });
});

describe('infographic blocks', () => {
  it('cards render every title and point as real text; steps are an ordered list', async () => {
    const { InfoCards, InfoSteps } = await import('@/features/lessons/Infographics');
    render(
      <InfoCards
        block={{
          type: 'cards',
          title: 'ชุดการ์ด',
          items: [
            { emoji: '🎈', title: 'การ์ดหนึ่ง', text: 'ข้อความ' },
            { title: 'การ์ดสอง', points: ['ข้อย่อย ก', 'ข้อย่อย ข'] },
          ],
        }}
      />,
    );
    expect(screen.getByRole('region', { name: 'ชุดการ์ด' })).toBeInTheDocument();
    expect(screen.getByText('การ์ดหนึ่ง')).toBeInTheDocument();
    expect(screen.getByText('ข้อย่อย ข')).toBeInTheDocument();
    render(
      <InfoSteps
        block={{
          type: 'steps',
          title: 'ขั้นตอน',
          items: [{ title: 'ขั้นแรก' }, { title: 'ขั้นสอง', text: 'ทำต่อ' }],
        }}
      />,
    );
    const steps = screen.getByRole('region', { name: 'ขั้นตอน' });
    expect(steps.querySelectorAll('ol > li')).toHaveLength(2);
    expect(steps).toHaveTextContent('ขั้นที่ 1');
  });
});
