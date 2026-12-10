import { maxScore, seededShuffle, type Question } from '@/features/question-engine';
import type { Subject } from '@/schemas/content';

export type Difficulty = Question['difficulty'];

export interface SelectOptions {
  /** Topic id, or 'all' for the whole subject. */
  topicId: string;
  difficulty?: Difficulty | 'any';
  /** Number of questions; undefined = all. */
  count?: number;
  /** Shuffle with this seed; undefined keeps curriculum order. */
  seed?: string;
}

/** Order questions as in the curriculum (chapter → topic → file order). */
export function curriculumOrder(subject: Subject, questions: Question[]): Question[] {
  const rank = new Map<string, number>();
  subject.chapters.forEach((c) => c.topics.forEach((t) => rank.set(t.id, rank.size)));
  return questions
    .map((q, i) => ({ q, i }))
    .sort((a, b) => (rank.get(a.q.topicId) ?? 1e9) - (rank.get(b.q.topicId) ?? 1e9) || a.i - b.i)
    .map((x) => x.q);
}

export function filterQuestions(
  questions: Question[],
  o: Pick<SelectOptions, 'topicId' | 'difficulty'>,
) {
  return questions.filter(
    (q) =>
      (o.topicId === 'all' || q.topicId === o.topicId) &&
      (!o.difficulty || o.difficulty === 'any' || q.difficulty === o.difficulty),
  );
}

export function selectQuestions(
  subject: Subject,
  questions: Question[],
  o: SelectOptions,
): Question[] {
  const pool = curriculumOrder(subject, filterQuestions(questions, o));
  const ordered = o.seed ? seededShuffle(pool, o.seed) : pool;
  return o.count ? ordered.slice(0, o.count) : ordered;
}

/** Count choices offered to the child: 10/20/30 when there are more questions, plus "all". */
export function countChoices(total: number, steps = [10, 20, 30]): number[] {
  return [...steps.filter((n) => n < total), total];
}

/** Auto-scored questions only (short answers are checked by the child/parent). */
export const autoScoredMax = (qs: Question[]) => qs.reduce((s, q) => s + maxScore(q), 0);

/** Random seed for a new attempt (stored with the attempt so a resume keeps the order). */
export function newSeed(): string {
  const a = new Uint32Array(2);
  crypto.getRandomValues(a);
  return `${a[0]!.toString(36)}${a[1]!.toString(36)}`;
}
