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

/**
 * Mock exam: spread the questions over every topic of the subject (round-robin in curriculum
 * order, random within a topic), so a short exam still covers the whole exam scope instead of
 * whatever a pure random draw happens to pick. The final order is shuffled by `seed`.
 */
export function examSelect(
  subject: Subject,
  questions: Question[],
  o: { count: number; seed: string },
): Question[] {
  const byTopic = new Map<string, Question[]>();
  for (const q of curriculumOrder(subject, seededShuffle(questions, `${o.seed}:pool`))) {
    const list = byTopic.get(q.topicId) ?? [];
    list.push(q);
    byTopic.set(q.topicId, list);
  }
  const queues = [...byTopic.values()];
  const picked: Question[] = [];
  for (let round = 0; picked.length < o.count && queues.some((l) => l.length > round); round++) {
    for (const list of queues) {
      if (picked.length >= o.count) break;
      const q = list[round];
      if (q) picked.push(q);
    }
  }
  return seededShuffle(picked, o.seed);
}

const LEVEL: Record<Difficulty, number> = { easy: 0, medium: 1, challenging: 2 };

/**
 * "ทบทวนวันนี้" for a child: questions they got wrong before come first (up to half the set),
 * the rest is filled with new questions, and the whole set runs from easy to hard so the
 * child warms up before the challenging items. Shuffled within each level by `seed`.
 */
export function smartSelect(
  subject: Subject,
  pool: Question[],
  o: { wrongIds: ReadonlySet<string>; count: number; seed: string },
): Question[] {
  const ordered = seededShuffle(curriculumOrder(subject, pool), o.seed);
  const wrong = ordered.filter((q) => o.wrongIds.has(q.id));
  const fresh = ordered.filter((q) => !o.wrongIds.has(q.id));
  const wrongPick = wrong.slice(0, Math.max(Math.ceil(o.count / 2), o.count - fresh.length));
  const freshPick = fresh.slice(0, o.count - wrongPick.length);
  return byLevel([...wrongPick, ...freshPick]);
}

/** Stable sort easy → medium → challenging. */
export const byLevel = (qs: Question[]) =>
  qs
    .map((q, i) => ({ q, i }))
    .sort((a, b) => LEVEL[a.q.difficulty] - LEVEL[b.q.difficulty] || a.i - b.i)
    .map((x) => x.q);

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
