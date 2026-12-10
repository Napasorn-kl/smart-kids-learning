import type { SubjectId } from '@/schemas/content';
import { starsFor } from '@/features/session/reducer';
import type { AttemptRecord, SessionState } from '@/features/session/types';

export const pct = (score: number, max: number) => (max > 0 ? Math.round((score / max) * 100) : 0);

export interface TopicAccuracy {
  topicId: string;
  score: number;
  maxScore: number;
  percent: number;
}

export interface SubjectStats {
  subjectId: SubjectId;
  attempts: AttemptRecord[];
  /** Newest first, at most 10. */
  history: AttemptRecord[];
  latest?: AttemptRecord;
  /** Best percentage of any scored attempt. */
  best?: number;
  wrong: number;
  lessonsDone: number;
  /** Auto-scored accuracy per topic over every attempt, weakest first. */
  topics: TopicAccuracy[];
  /** Topics below 80 %, weakest first (max 3). */
  recommended: TopicAccuracy[];
  /** Stars earned in this subject (attempts + finished lessons). */
  stars: number;
}

/** Lesson ids are `<subjectId>.<name>` (docs/CONTENT_SCHEMA.md). */
export const lessonSubject = (lessonId: string) => lessonId.split('.')[0];

export function subjectStats(state: SessionState, subjectId: SubjectId): SubjectStats {
  const attempts = state.attempts.filter((a) => a.subjectId === subjectId);
  const scored = attempts.filter((a) => a.maxScore > 0);
  const byTopic = new Map<string, { score: number; maxScore: number }>();
  for (const a of attempts)
    for (const t of a.byTopic ?? []) {
      const acc = byTopic.get(t.topicId) ?? { score: 0, maxScore: 0 };
      acc.score += t.score;
      acc.maxScore += t.maxScore;
      byTopic.set(t.topicId, acc);
    }
  const topics = [...byTopic]
    .filter(([, v]) => v.maxScore > 0)
    .map(([topicId, v]) => ({ topicId, ...v, percent: pct(v.score, v.maxScore) }))
    .sort((a, b) => a.percent - b.percent || a.topicId.localeCompare(b.topicId));
  const out: SubjectStats = {
    subjectId,
    attempts,
    history: attempts.slice(-10).reverse(),
    latest: attempts.at(-1),
    best: scored.length ? Math.max(...scored.map((a) => pct(a.score, a.maxScore))) : undefined,
    wrong: Object.values(state.wrong).filter((w) => w.subjectId === subjectId).length,
    lessonsDone: Object.keys(state.lessons).filter((id) => lessonSubject(id) === subjectId).length,
    topics,
    recommended: topics.filter((t) => t.percent < 80).slice(0, 3),
    stars: 0,
  };
  out.stars = attempts.reduce((n, a) => n + starsFor(a), 0) + out.lessonsDone;
  return out;
}

export interface Badge {
  id: string;
  emoji: string;
  title: string;
  earned: boolean;
}

/** Simple, encouraging badges. Derived from saved data only — nothing extra is stored. */
export function badges(state: SessionState): Badge[] {
  const { attempts } = state;
  const subjects = new Set(attempts.map((a) => a.subjectId));
  const lessons = Object.keys(state.lessons).length;
  return [
    { id: 'first', emoji: '🌱', title: 'ทำแบบฝึกชุดแรก', earned: attempts.length >= 1 },
    { id: 'lesson', emoji: '📖', title: 'อ่านบทเรียนจบ 1 บท', earned: lessons >= 1 },
    {
      id: 'perfect',
      emoji: '💯',
      title: 'ได้คะแนนเต็ม',
      earned: attempts.some((a) => a.maxScore > 0 && a.score === a.maxScore),
    },
    {
      id: 'exam',
      emoji: '📝',
      title: 'ทำข้อสอบจำลองครบ 1 ชุด',
      earned: attempts.some((a) => a.kind === 'exam'),
    },
    { id: 'ten', emoji: '🔥', title: 'ฝึกครบ 10 ชุด', earned: attempts.length >= 10 },
    { id: 'all', emoji: '🌈', title: 'ฝึกครบทุกวิชา', earned: subjects.size >= 7 },
  ];
}
