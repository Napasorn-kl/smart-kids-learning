import type { AnyResponse, Question } from '@/features/question-engine';
import type { AnsweredItem } from '@/features/results/summary';
import type { SubjectId } from '@/schemas/content';

export interface WrongEntry {
  question: Question;
  subjectId: SubjectId;
  count: number;
  lastWrongAt: number;
}

export interface ExamState {
  subjectId: SubjectId;
  seed: string;
  questions: Question[];
  responses: Record<string, AnyResponse>;
  flagged: string[];
  index: number;
  startedAt: number;
  /** Epoch ms when time is up; null = no time limit. */
  deadline: number | null;
  timeLimitMin: number | null;
  /** Left the exam page without submitting → ask "ทำต่อ / เริ่มใหม่" on return. */
  paused?: boolean;
  /** Set once on submit — results are computed exactly once. */
  submittedAt?: number;
  timedOut?: boolean;
  items?: AnsweredItem[];
}

export interface AttemptRecord {
  kind: 'practice' | 'exam';
  subjectId: SubjectId;
  topicId?: string;
  score: number;
  maxScore: number;
  total: number;
  finishedAt: number;
}

export interface SessionState {
  wrong: Record<string, WrongEntry>;
  exams: Partial<Record<SubjectId, ExamState>>;
  attempts: AttemptRecord[];
}
