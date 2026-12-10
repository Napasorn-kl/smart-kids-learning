import type { AnyResponse, GradeResult, Question } from '@/features/question-engine';

export interface AnsweredItem {
  question: Question;
  response: AnyResponse;
  result: GradeResult;
}

export interface TopicScore {
  topicId: string;
  score: number;
  maxScore: number;
  total: number;
}

export interface Summary {
  total: number;
  correct: number;
  partial: number;
  incorrect: number;
  unanswered: number;
  /** Short answers — checked by the child/parent, never in the score. */
  manual: number;
  score: number;
  maxScore: number;
  /** 0–100, rounded; 0 when nothing is auto-scored. */
  percent: number;
  byTopic: TopicScore[];
}

/** Pure summary of a practice set or exam. Score = auto-scored questions only. */
export function summarize(items: AnsweredItem[]): Summary {
  const s: Summary = {
    total: items.length,
    correct: 0,
    partial: 0,
    incorrect: 0,
    unanswered: 0,
    manual: 0,
    score: 0,
    maxScore: 0,
    percent: 0,
    byTopic: [],
  };
  const topics = new Map<string, TopicScore>();
  for (const { question, result } of items) {
    s[result.status === 'manual' ? 'manual' : result.status] += 1;
    s.score += result.score;
    s.maxScore += result.maxScore;
    if (result.maxScore > 0) {
      const t = topics.get(question.topicId) ?? {
        topicId: question.topicId,
        score: 0,
        maxScore: 0,
        total: 0,
      };
      t.score += result.score;
      t.maxScore += result.maxScore;
      t.total += 1;
      topics.set(question.topicId, t);
    }
  }
  s.percent = s.maxScore > 0 ? Math.round((s.score / s.maxScore) * 100) : 0;
  s.byTopic = [...topics.values()];
  return s;
}

/** Topics to revisit: lowest percentage first, only those below 80%. */
export function weakTopics(s: Summary, limit = 3): TopicScore[] {
  return s.byTopic
    .filter((t) => t.maxScore > 0 && t.score / t.maxScore < 0.8)
    .sort((a, b) => a.score / a.maxScore - b.score / b.maxScore)
    .slice(0, limit);
}

export function praise(percent: number): string {
  if (percent >= 90) return 'ยอดเยี่ยมมาก!';
  if (percent >= 70) return 'เก่งมาก!';
  if (percent >= 50) return 'ทำได้ดี ฝึกอีกนิดนะ';
  return 'ไม่เป็นไร ลองทบทวนแล้วฝึกอีกครั้งนะ';
}

export function formatDuration(ms: number): string {
  const total = Math.max(0, Math.round(ms / 1000));
  const m = Math.floor(total / 60);
  const sec = total % 60;
  return m > 0 ? `${m} นาที ${sec} วินาที` : `${sec} วินาที`;
}
