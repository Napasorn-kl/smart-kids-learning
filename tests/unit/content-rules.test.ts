import { mkdirSync, mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { loadContent } from '../../scripts/lib/load-content';
import { checkRules } from '../../scripts/lib/rules';

function fixture(questions: unknown[]) {
  const dir = mkdtempSync(join(tmpdir(), 'skl-content-'));
  for (const d of ['curricula', 'subjects', 'questions/science'])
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
      default: true,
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
        {
          id: 'science.air',
          title: 'อากาศ',
          topics: [{ id: 'science.air.composition', title: 'ส่วนประกอบ' }],
        },
      ],
    }),
  );
  writeFileSync(join(dir, 'questions/science/q.json'), JSON.stringify(questions));
  return dir;
}

const q = (over: Record<string, unknown>) => ({
  id: 'sci-aircomp-001',
  curriculumId: 'p3-2569-t2-midterm',
  subjectId: 'science',
  chapterId: 'science.air',
  topicId: 'science.air.composition',
  type: 'mcq',
  prompt: 'แก๊สใดมากที่สุด',
  options: [
    { id: 'a', text: 'ออกซิเจน' },
    { id: 'b', text: 'ไนโตรเจน' },
  ],
  answer: 'b',
  explanation: 'ไนโตรเจน 78%',
  hint: 'มากกว่าครึ่ง',
  difficulty: 'easy',
  origin: 'generated',
  verification: 'verified',
  publication: 'approved',
  ...over,
});

const run = (questions: unknown[]) => {
  const c = loadContent(fixture(questions));
  return [...c.errors, ...checkRules(c)].map((e) => e.message);
};

describe('content rules', () => {
  it('passes a valid question', () => {
    expect(run([q({})])).toEqual([]);
  });
  it('detects answer not in options', () => {
    expect(run([q({ answer: 'z' })]).join()).toMatch(/ไม่อยู่ในตัวเลือก/);
  });
  it('detects duplicate ids', () => {
    expect(run([q({}), q({ prompt: 'อีกข้อ' })]).join()).toMatch(/ID ซ้ำ/);
  });
  it('detects duplicate questions', () => {
    expect(run([q({}), q({ id: 'sci-aircomp-002' })]).join()).toMatch(/คำถามซ้ำ/);
  });
  it('requires explanation and hint for approved questions', () => {
    expect(run([q({ explanation: undefined })]).join()).toMatch(/explanation และ hint/);
  });
  it('requires a source for non-generated questions', () => {
    expect(run([q({ origin: 'original' })]).join()).toMatch(/ต้องมี source/);
  });
  it('rejects approved but unverified questions', () => {
    expect(run([q({ verification: 'needs_review' })]).join()).toMatch(/verification = verified/);
  });
  it('detects unknown topic', () => {
    expect(run([q({ topicId: 'science.air.nope' })]).join()).toMatch(/ไม่มีอยู่/);
  });
});
