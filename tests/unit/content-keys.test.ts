import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { loadContent } from '../../scripts/lib/load-content';
import { grade, maxScore, type AnyResponse, type Question } from '@/features/question-engine';

/** Builds the response a child would give by following the answer key exactly. */
function keyResponse(q: Question): AnyResponse {
  switch (q.type) {
    case 'mcq':
    case 'multi_select':
    case 'true_false':
    case 'ordering':
    case 'classification':
      return q.answer;
    case 'fill_blank':
      return Object.fromEntries(q.blanks.map((b) => [b.id, b.answer]));
    case 'matching':
    case 'picture_matching':
      return Object.fromEntries(q.answer);
    case 'short_answer':
      return { text: q.modelAnswer };
    case 'reading':
      return Object.fromEntries(
        q.questions.map((s) => [s.id, keyResponse(s as Question)]),
      ) as AnyResponse;
  }
}

// jsdom changes import.meta.url, so point at content/ explicitly.
const questions = loadContent(join(process.cwd(), 'content')).questions;

describe('real content: every answer key grades as correct', () => {
  it('has content to check', () => {
    expect(questions.length).toBeGreaterThan(0);
  });
  it.each(questions.filter((q) => q.type !== 'short_answer').map((q) => [q.id, q] as const))(
    '%s',
    (_id, q) => {
      const r = grade(q, keyResponse(q));
      expect(r.score).toBe(maxScore(q));
      expect(r.score).toBeGreaterThan(0);
    },
  );
  it('fill_blank answers appear in their own word bank', () => {
    for (const q of questions.flatMap((x) => (x.type === 'reading' ? x.questions : [x])))
      if (q.type === 'fill_blank')
        for (const b of q.blanks)
          if (b.wordBank)
            expect(
              b.wordBank.map((w) => w.toLowerCase()),
              `${q.id} blank ${b.id}`,
            ).toContain(b.answer.toLowerCase());
  });
});

describe('mock exam covers the whole exam scope', () => {
  it('a 20-question exam includes every topic that has published questions (up to 20 topics)', async () => {
    const { examSelect } = await import('@/features/content/select');
    const { subjects } = await import('@/lib/catalog');
    const published = questions.filter(
      (q) => q.verification === 'verified' && ['approved', 'published'].includes(q.publication),
    );
    for (const subject of subjects) {
      const pool = published.filter((q) => q.subjectId === subject.id) as unknown as Question[];
      const topics = new Set(pool.map((q) => q.topicId));
      const exam = examSelect(subject, pool, { count: 20, seed: 'uat' });
      expect(new Set(exam.map((q) => q.topicId)).size).toBe(Math.min(topics.size, 20));
    }
  });
});
