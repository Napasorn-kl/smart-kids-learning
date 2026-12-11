import { describe, expect, it } from 'vitest';
import { fixtureQuestions } from '@/dev/fixtures';
import {
  countChoices,
  curriculumOrder,
  examSelect,
  filterQuestions,
  selectQuestions,
  smartSelect,
} from '@/features/content/select';
import { createExam, examProgress, submitExam } from '@/features/exam/exam';
import { formatClock } from '@/features/exam/format';
import { grade } from '@/features/question-engine';
import { formatDuration, praise, summarize, weakTopics } from '@/features/results/summary';
import { initialSession, sessionReducer } from '@/features/session/reducer';
import { getSubject } from '@/lib/catalog';

const science = getSubject('science')!;
const sci = fixtureQuestions.filter((q) => q.subjectId === 'science');
const fx = (id: string) => fixtureQuestions.find((q) => q.id === id)!;

describe('select', () => {
  it('filters by topic and difficulty', () => {
    expect(filterQuestions(sci, { topicId: 'all' })).toHaveLength(sci.length);
    expect(filterQuestions(sci, { topicId: 'science.air.pollution' }).map((q) => q.id)).toEqual([
      'fx-order-001',
      'fx-class-001',
    ]);
    expect(filterQuestions(sci, { topicId: 'all', difficulty: 'challenging' })).toHaveLength(0);
  });
  it('orders by curriculum (chapter → topic)', () => {
    const ids = curriculumOrder(science, [...sci].reverse()).map((q) => q.topicId);
    const rank = science.chapters.flatMap((c) => c.topics.map((t) => t.id));
    expect([...ids].sort((a, b) => rank.indexOf(a) - rank.indexOf(b))).toEqual(ids);
  });
  it('count + seed: deterministic subset without duplicates', () => {
    const a = selectQuestions(science, sci, { topicId: 'all', count: 3, seed: 's' });
    expect(a).toHaveLength(3);
    expect(new Set(a.map((q) => q.id)).size).toBe(3);
    expect(selectQuestions(science, sci, { topicId: 'all', count: 3, seed: 's' })).toEqual(a);
  });
  it('examSelect: covers every topic before repeating one, deterministic, no duplicates', () => {
    const topics = new Set(sci.map((q) => q.topicId));
    const set = examSelect(science, sci, { count: topics.size, seed: 'e' });
    expect(new Set(set.map((q) => q.topicId))).toEqual(topics);
    expect(examSelect(science, sci, { count: topics.size, seed: 'e' })).toEqual(set);
    const all = examSelect(science, sci, { count: 999, seed: 'e' });
    expect(all).toHaveLength(sci.length);
    expect(new Set(all.map((q) => q.id)).size).toBe(sci.length);
  });
  it('smartSelect: wrong-before first (up to half), then easy → hard, no duplicates', () => {
    const levels = ['challenging', 'medium', 'easy'] as const;
    const pool = sci.map((q, i) => ({ ...q, difficulty: levels[i % 3]! }));
    const wrongIds = new Set(pool.slice(0, 5).map((q) => q.id));
    const set = smartSelect(science, pool, { wrongIds, count: 4, seed: 'x' });
    expect(set).toHaveLength(4);
    expect(new Set(set.map((q) => q.id)).size).toBe(4);
    expect(set.filter((q) => wrongIds.has(q.id))).toHaveLength(2);
    const rank = { easy: 0, medium: 1, challenging: 2 };
    const ranks = set.map((q) => rank[q.difficulty]);
    expect([...ranks].sort()).toEqual(ranks);
    expect(smartSelect(science, pool, { wrongIds, count: 4, seed: 'x' })).toEqual(set);
    // Few new questions left → wrong ones fill the rest.
    const all = smartSelect(science, pool, { wrongIds, count: pool.length, seed: 'y' });
    expect(all).toHaveLength(pool.length);
    // No mistakes yet → a normal easy → hard set.
    expect(smartSelect(science, pool, { wrongIds: new Set(), count: 3, seed: 'z' })).toHaveLength(
      3,
    );
  });
  it('countChoices offers steps below total plus "all"', () => {
    expect(countChoices(7)).toEqual([7]);
    expect(countChoices(25)).toEqual([10, 20, 25]);
    expect(countChoices(30)).toEqual([10, 20, 30]);
    expect(countChoices(45, [10, 20])).toEqual([10, 20, 45]);
  });
});

describe('summarize', () => {
  const item = (id: string, r: unknown) => {
    const q = fx(id);
    return { question: q, response: r as never, result: grade(q, r as never) };
  };
  it('counts statuses, excludes short answers from score', () => {
    const s = summarize([
      item('fx-mcq-001', 'a'),
      item('fx-tf-001', false),
      item('fx-multi-001', undefined),
      item('fx-short-001', { text: 'x' }),
      item('fx-read-001', { 'fx-read-001-q1': 'a', 'fx-read-001-q2': false }),
    ]);
    expect(s).toMatchObject({
      total: 5,
      correct: 1,
      incorrect: 1,
      unanswered: 1,
      manual: 1,
      partial: 1,
      score: 2,
      maxScore: 5,
      percent: 40,
    });
    expect(s.byTopic.find((t) => t.topicId === 'science.air.properties')).toEqual({
      topicId: 'science.air.properties',
      score: 1,
      maxScore: 2,
      total: 2,
    });
    expect(weakTopics(s).map((t) => t.topicId)).toContain('science.wind.formation');
  });
  it('empty set is 0%', () => expect(summarize([]).percent).toBe(0));
  it('helpers', () => {
    expect(praise(95)).toBe('ยอดเยี่ยมมาก!');
    expect(praise(10)).toContain('ไม่เป็นไร');
    expect(formatDuration(65_000)).toBe('1 นาที 5 วินาที');
    expect(formatDuration(9_000)).toBe('9 วินาที');
    expect(formatClock(61_000)).toBe('1:01');
    expect(formatClock(-5)).toBe('0:00');
  });
});

describe('session reducer (wrong answers)', () => {
  const q = fx('fx-mcq-001');
  it('adds on incorrect, counts repeats, removes when correct', () => {
    let s = sessionReducer(initialSession, {
      type: 'answered',
      question: q,
      result: grade(q, 'b'),
      at: 1,
    });
    s = sessionReducer(s, { type: 'answered', question: q, result: grade(q, 'c'), at: 2 });
    expect(s.wrong[q.id]).toMatchObject({ count: 2, lastWrongAt: 2, subjectId: 'science' });
    s = sessionReducer(s, { type: 'answered', question: q, result: grade(q, 'a'), at: 3 });
    expect(s.wrong[q.id]).toBeUndefined();
  });
  it('ignores unanswered and manual', () => {
    const short = fx('fx-short-001');
    const s1 = sessionReducer(initialSession, {
      type: 'answered',
      question: q,
      result: grade(q, undefined),
      at: 1,
    });
    const s2 = sessionReducer(s1, {
      type: 'answered',
      question: short,
      result: grade(short, { text: 'x' }),
      at: 1,
    });
    expect(s2.wrong).toEqual({});
  });
});

describe('exam', () => {
  it('deadline, progress and single submission', () => {
    const e = createExam('science', sci, 'seed', 15, 1000);
    expect(e.deadline).toBe(1000 + 15 * 60_000);
    expect(createExam('science', sci, 'seed', null).deadline).toBeNull();
    const answered = { ...e, responses: { 'fx-mcq-001': 'a' }, flagged: ['fx-tf-001'] };
    expect(examProgress(answered)).toEqual({ answered: 1, unanswered: sci.length - 1, flagged: 1 });
    const done = submitExam(answered, 5000);
    expect(done.submittedAt).toBe(5000);
    expect(done.items).toHaveLength(sci.length);
    expect(done.items!.find((i) => i.question.id === 'fx-mcq-001')!.result.status).toBe('correct');
    expect(submitExam(done, 9999)).toBe(done);
  });
  it('pause only affects running exams', () => {
    const e = createExam('science', sci, 'seed', null);
    let s = sessionReducer(initialSession, { type: 'exam/save', exam: e });
    s = sessionReducer(s, { type: 'exam/pause', subjectId: 'science' });
    expect(s.exams.science!.paused).toBe(true);
    const sub = sessionReducer(initialSession, { type: 'exam/save', exam: submitExam(e) });
    expect(sessionReducer(sub, { type: 'exam/pause', subjectId: 'science' })).toBe(sub);
  });
});
