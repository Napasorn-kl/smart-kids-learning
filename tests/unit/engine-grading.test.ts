import { describe, expect, it } from 'vitest';
import { fixtureQuestions } from '@/dev/fixtures';
import {
  correctAnswerText,
  grade,
  isAnswered,
  isNumericAnswer,
  matchesAny,
  maxScore,
  normalizeAnswer,
  type Question,
} from '@/features/question-engine';
import { questionSchema } from '@/schemas/content';

const fx = (id: string) => {
  const q = fixtureQuestions.find((f) => f.id === id);
  if (!q) throw new Error(id);
  return q;
};

describe('fixtures', () => {
  it('cover every question type and pass the content schema', () => {
    for (const q of fixtureQuestions) expect(questionSchema.safeParse(q).success, q.id).toBe(true);
    const types = new Set(fixtureQuestions.map((q) => q.type));
    for (const t of [
      'mcq',
      'multi_select',
      'true_false',
      'fill_blank',
      'matching',
      'ordering',
      'classification',
      'short_answer',
      'reading',
    ])
      expect(types.has(t as Question['type']), t).toBe(true);
  });
  it('are never publishable', () => {
    for (const q of fixtureQuestions) expect(q.publication).toBe('draft');
  });
});

describe('normalizeAnswer', () => {
  it.each([
    ['  She ', 'she'],
    ['She.', 'she'],
    ['"an"', 'an'],
    ['ＡＢＣ', 'abc'],
    ['๑๒๓', '123'],
    ['นํา', 'นำ'],
    ['แฮนดี ไดรฟ์', 'แฮนดีไดรฟ์'],
    ['水 果', '水果'],
    ['a​b', 'ab'],
    ['big   red  car', 'big red car'],
    ['你好。', '你好'],
  ])('%j → %j', (input, out) => expect(normalizeAnswer(input)).toBe(out));

  it('empty input never matches', () => expect(matchesAny('   ', [''])).toBe(false));
  it('accepted alternatives match', () => {
    expect(matchesAny('แฮนดิไดรฟ์', ['แฮนดีไดรฟ์', 'แฮนดิไดรฟ์'])).toBe(true);
    expect(matchesAny('ไดรฟ์', ['แฮนดีไดรฟ์'])).toBe(false);
  });
  it('numbers match with or without thousands separators and trailing zeros', () => {
    expect(matchesAny('1054', ['1,054'])).toBe(true);
    expect(matchesAny('12,000', ['12000'])).toBe(true);
    expect(matchesAny('๑,๐๕๔', ['1,054'])).toBe(true);
    expect(matchesAny('244.5', ['244.50'])).toBe(true);
    expect(matchesAny('351.00', ['351'])).toBe(true);
    expect(matchesAny('8,718.75', ['8718.75'])).toBe(true);
    expect(matchesAny('105', ['1,054'])).toBe(false);
    expect(matchesAny('24.45', ['244.5'])).toBe(false);
    expect(matchesAny('1,05,4', ['1054'])).toBe(false);
  });
  it('isNumericAnswer picks the number keypad only for numbers', () => {
    expect(isNumericAnswer(['1,054', '1054'])).toBe(true);
    expect(isNumericAnswer(['244.50'])).toBe(true);
    expect(isNumericAnswer(['เมตร'])).toBe(false);
    expect(isNumericAnswer(['5', 'ห้า'])).toBe(false);
  });
});

describe('grade', () => {
  it('mcq', () => {
    const q = fx('fx-mcq-001');
    expect(grade(q, 'a')).toMatchObject({ status: 'correct', score: 1, maxScore: 1 });
    expect(grade(q, 'b')).toMatchObject({ status: 'incorrect', score: 0 });
    expect(grade(q, undefined).status).toBe('unanswered');
  });

  it('multi_select needs the exact set', () => {
    const q = fx('fx-multi-001');
    expect(grade(q, ['b', 'a']).status).toBe('correct');
    expect(grade(q, ['a']).status).toBe('incorrect');
    const r = grade(q, ['a', 'b', 'c']);
    expect(r.status).toBe('incorrect');
    expect(r.parts).toEqual({ a: true, b: true, c: false });
  });

  it('true_false (false is an answer, not "unanswered")', () => {
    const q = fx('fx-tf-001');
    expect(grade(q, true).status).toBe('correct');
    expect(grade(q, false).status).toBe('incorrect');
    expect(isAnswered(q, false)).toBe(true);
  });

  it('fill_blank normalises and accepts alternatives', () => {
    const q = fx('fx-fill-001');
    expect(grade(q, { 1: ' i ', 2: 'she.' }).status).toBe('correct');
    expect(grade(q, { 1: 'I', 2: 'He' }).status).toBe('correct');
    const r = grade(q, { 1: 'I', 2: 'They' });
    expect(r.status).toBe('incorrect');
    expect(r.parts).toEqual({ 1: true, 2: false });
    expect(isAnswered(q, { 1: 'I' })).toBe(false);
    expect(isAnswered(q, { 1: 'I', 2: '  ' })).toBe(false);
  });

  it('matching: every pair must be right', () => {
    const q = fx('fx-match-001');
    expect(grade(q, { l1: 'r1', l2: 'r2', l3: 'r3' }).status).toBe('correct');
    const r = grade(q, { l1: 'r2', l2: 'r1', l3: 'r3' });
    expect(r.status).toBe('incorrect');
    expect(r.parts).toEqual({ l1: false, l2: false, l3: true });
    expect(isAnswered(q, { l1: 'r1' })).toBe(false);
  });

  it('ordering', () => {
    const q = fx('fx-order-001');
    expect(grade(q, ['a', 'b', 'c', 'd']).status).toBe('correct');
    const r = grade(q, ['b', 'a', 'c', 'd']);
    expect(r.status).toBe('incorrect');
    expect(r.parts).toEqual({ a: false, b: false, c: true, d: true });
  });

  it('classification', () => {
    const q = fx('fx-class-001');
    expect(grade(q, { i1: 'good', i2: 'bad', i3: 'good' }).status).toBe('correct');
    expect(grade(q, { i1: 'good', i2: 'good', i3: 'good' }).status).toBe('incorrect');
    expect(isAnswered(q, { i1: 'good' })).toBe(false);
  });

  it('short_answer is manual and never scored', () => {
    const q = fx('fx-short-001');
    expect(grade(q, { text: 'ใช้หายใจ' })).toEqual({ status: 'manual', score: 0, maxScore: 0 });
    expect(isAnswered(q, { text: '   ' })).toBe(false);
    expect(maxScore(q)).toBe(0);
  });

  it('reading sums its sub-questions', () => {
    const q = fx('fx-read-001');
    expect(maxScore(q)).toBe(2);
    expect(grade(q, { 'fx-read-001-q1': 'a', 'fx-read-001-q2': true })).toMatchObject({
      status: 'correct',
      score: 2,
      maxScore: 2,
    });
    expect(grade(q, { 'fx-read-001-q1': 'b', 'fx-read-001-q2': true })).toMatchObject({
      status: 'partial',
      score: 1,
    });
    expect(grade(q, {}).status).toBe('incorrect');
    expect(isAnswered(q, { 'fx-read-001-q1': 'a' })).toBe(false);
  });

  it('respects custom points', () => {
    const q = { ...fx('fx-mcq-001'), points: 2 } as Question;
    expect(grade(q, 'a').score).toBe(2);
  });

  it('is pure (same input → same result)', () => {
    const q = fx('fx-multi-001');
    const r = ['a', 'b'];
    expect(grade(q, r)).toEqual(grade(q, r));
    expect(r).toEqual(['a', 'b']);
  });
});

describe('correctAnswerText', () => {
  it('describes the answer for each type', () => {
    expect(correctAnswerText(fx('fx-mcq-001'))).toBe('ลูกโป่ง');
    expect(correctAnswerText(fx('fx-tf-001'))).toBe('ถูก');
    expect(correctAnswerText(fx('fx-match-001'))).toContain('水 → น้ำ');
    expect(correctAnswerText(fx('fx-order-001'))).toContain('→');
    expect(correctAnswerText(fx('fx-class-001'))).toContain('ช่วยลดมลพิษ: ปลูกต้นไม้, ปั่นจักรยาน');
    expect(correctAnswerText(fx('fx-read-001'))).toBeNull();
  });
});
