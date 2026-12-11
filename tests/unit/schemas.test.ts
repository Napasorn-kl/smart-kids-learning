import { describe, expect, it } from 'vitest';
import { isPublishable, questionSchema, safeText } from '@/schemas/content';

const base = {
  id: 'sci-aircomp-001',
  curriculumId: 'p3-2569-t2-midterm',
  subjectId: 'science',
  chapterId: 'science.air',
  topicId: 'science.air.composition',
  prompt: 'แก๊สชนิดใดมีปริมาณมากที่สุดในอากาศ',
  explanation: 'ไนโตรเจนมีประมาณร้อยละ 78',
  hint: 'เกินครึ่งหนึ่งของอากาศ',
  difficulty: 'easy',
  origin: 'adapted',
  source: { sourceId: 'SRC-SC-KEY', page: 8, item: 'MCQ 9' },
  verification: 'verified',
  publication: 'approved',
} as const;

describe('questionSchema', () => {
  it('accepts a valid MCQ', () => {
    const r = questionSchema.safeParse({
      ...base,
      type: 'mcq',
      options: [
        { id: 'a', text: 'ออกซิเจน' },
        { id: 'b', text: 'ไนโตรเจน' },
      ],
      answer: 'b',
    });
    expect(r.success).toBe(true);
  });

  it('rejects unknown keys (strict)', () => {
    const r = questionSchema.safeParse({ ...base, type: 'true_false', answer: true, extra: 1 });
    expect(r.success).toBe(false);
  });

  it('rejects HTML and external URLs in text', () => {
    expect(safeText().safeParse('<img src=x onerror=alert(1)>').success).toBe(false);
    expect(safeText().safeParse('ดูที่ https://example.com').success).toBe(false);
    expect(safeText().safeParse('javascript:alert(1)').success).toBe(false);
    expect(safeText().safeParse('อากาศมีน้ำหนัก 1 < 2').success).toBe(true);
  });

  it('accepts a reading question with nested items', () => {
    const r = questionSchema.safeParse({
      ...base,
      id: 'en-unseen-001',
      subjectId: 'english',
      chapterId: 'english.reading',
      topicId: 'english.reading.unseen',
      type: 'reading',
      passage: { title: 'The Pony', text: 'A pony has a long tail.', lang: 'en' },
      questions: [{ ...base, id: 'en-unseen-001a', type: 'true_false', answer: true }],
    });
    expect(r.success).toBe(true);
  });

  it('isPublishable requires verified + approved/published', () => {
    expect(isPublishable({ verification: 'verified', publication: 'approved' })).toBe(true);
    expect(isPublishable({ verification: 'verified', publication: 'draft' })).toBe(false);
    expect(isPublishable({ verification: 'needs_review', publication: 'approved' })).toBe(false);
  });
});
