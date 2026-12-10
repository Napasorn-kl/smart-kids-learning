import { matchesAny } from './normalize';
import type { AnyResponse, GradeResult, Question, ResponseMap, SingleQuestion } from '../types';

const pointsOf = (q: Question) => (q.type === 'short_answer' ? 0 : (q.points ?? 1));

const result = (q: Question, ok: boolean, parts?: Record<string, boolean>): GradeResult => ({
  status: ok ? 'correct' : 'incorrect',
  score: ok ? pointsOf(q) : 0,
  maxScore: pointsOf(q),
  parts,
});

const allTrue = (parts: Record<string, boolean>) => Object.values(parts).every(Boolean);

/** Max score of a question (reading = sum of its sub-questions). */
export function maxScore(q: Question): number {
  return q.type === 'reading' ? q.questions.reduce((s, sq) => s + maxScore(sq), 0) : pointsOf(q);
}

/** True when the learner has given a complete answer that can be checked. */
export function isAnswered(q: Question, r: AnyResponse): boolean {
  if (r === undefined || r === null) return false;
  switch (q.type) {
    case 'mcq':
      return typeof r === 'string' && r.length > 0;
    case 'true_false':
      return typeof r === 'boolean';
    case 'multi_select':
    case 'ordering':
      return Array.isArray(r) && r.length > 0;
    case 'fill_blank': {
      const v = r as ResponseMap['fill_blank'];
      return q.blanks.every((b) => (v[b.id] ?? '').trim().length > 0);
    }
    case 'matching':
    case 'picture_matching': {
      const v = r as ResponseMap['matching'];
      return q.left.every((l) => !!v[l.id]);
    }
    case 'classification': {
      const v = r as ResponseMap['classification'];
      return q.items.every((i) => !!v[i.id]);
    }
    case 'short_answer':
      return (r as ResponseMap['short_answer']).text.trim().length > 0;
    case 'reading': {
      const v = r as ResponseMap['reading'];
      return q.questions.every((sq) => isAnswered(sq, v[sq.id]));
    }
  }
}

function gradeSingle(q: SingleQuestion, r: AnyResponse): GradeResult {
  switch (q.type) {
    case 'mcq':
      return result(q, r === q.answer);
    case 'true_false':
      return result(q, r === q.answer);
    case 'multi_select': {
      const chosen = new Set(r as string[]);
      const parts = Object.fromEntries(
        q.options.map((o) => [o.id, chosen.has(o.id) === q.answer.includes(o.id)]),
      );
      return result(q, allTrue(parts), parts);
    }
    case 'fill_blank': {
      const v = r as ResponseMap['fill_blank'];
      const parts = Object.fromEntries(
        q.blanks.map((b) => [
          b.id,
          matchesAny(v[b.id] ?? '', [b.answer, ...(b.acceptedAnswers ?? [])]),
        ]),
      );
      return result(q, allTrue(parts), parts);
    }
    case 'matching':
    case 'picture_matching': {
      const v = r as ResponseMap['matching'];
      const parts = Object.fromEntries(q.answer.map(([l, rt]) => [l, v[l] === rt]));
      return result(q, allTrue(parts), parts);
    }
    case 'ordering': {
      const v = r as string[];
      const parts = Object.fromEntries(q.answer.map((id, i) => [id, v[i] === id]));
      return result(q, allTrue(parts) && v.length === q.answer.length, parts);
    }
    case 'classification': {
      const v = r as ResponseMap['classification'];
      const parts = Object.fromEntries(q.items.map((i) => [i.id, v[i.id] === q.answer[i.id]]));
      return result(q, allTrue(parts), parts);
    }
    case 'short_answer':
      return { status: 'manual', score: 0, maxScore: 0 };
  }
}

/**
 * Grade one question. Pure — no side effects; safe to call repeatedly.
 * All-or-nothing per question (docs/ARCHITECTURE.md §5); `parts` shows what was right.
 */
export function grade(q: Question, r: AnyResponse): GradeResult {
  if (q.type === 'reading') {
    const v = (r ?? {}) as ResponseMap['reading'];
    const sub = Object.fromEntries(q.questions.map((sq) => [sq.id, grade(sq, v[sq.id])]));
    const subs = Object.values(sub);
    const score = subs.reduce((s, g) => s + g.score, 0);
    const max = maxScore(q);
    const autoSubs = subs.filter((g) => g.status !== 'manual');
    const status =
      autoSubs.length === 0
        ? 'manual'
        : autoSubs.every((g) => g.status === 'correct')
          ? 'correct'
          : autoSubs.some((g) => g.status === 'correct')
            ? 'partial'
            : 'incorrect';
    return { status, score, maxScore: max, sub };
  }
  if (!isAnswered(q, r)) return { status: 'unanswered', score: 0, maxScore: pointsOf(q) };
  return gradeSingle(q, r);
}
