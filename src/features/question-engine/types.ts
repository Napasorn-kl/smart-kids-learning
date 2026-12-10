import type { z } from 'zod';
import type { Question, singleQuestionSchema } from '@/schemas/content';

export type { Question };
export type SingleQuestion = z.infer<typeof singleQuestionSchema>;
export type QuestionOf<T extends Question['type']> = Extract<Question, { type: T }>;
export type McqQuestion = QuestionOf<'mcq'>;
export type MultiSelectQuestion = QuestionOf<'multi_select'>;
export type TrueFalseQuestion = QuestionOf<'true_false'>;
export type FillBlankQuestion = QuestionOf<'fill_blank'>;
export type MatchingQuestion = Extract<Question, { left: unknown }>;
export type OrderingQuestion = QuestionOf<'ordering'>;
export type ClassificationQuestion = QuestionOf<'classification'>;
export type ShortAnswerQuestion = QuestionOf<'short_answer'>;
export type ReadingQuestion = QuestionOf<'reading'>;
export type Item = McqQuestion['options'][number];

/** What the learner has entered, per question type. `undefined` = not answered yet. */
export interface ResponseMap {
  mcq: string;
  multi_select: string[];
  true_false: boolean;
  fill_blank: Record<string, string>;
  matching: Record<string, string>;
  picture_matching: Record<string, string>;
  ordering: string[];
  classification: Record<string, string>;
  short_answer: { text: string; selfScore?: number };
  /** Answers of the sub-questions, keyed by sub-question id. */
  reading: Record<string, SingleResponse | undefined>;
}
export type SingleResponse = ResponseMap[Exclude<keyof ResponseMap, 'reading'>];
export type AnyResponse = ResponseMap[keyof ResponseMap] | undefined;
export type ResponseFor<Q extends Question> = ResponseMap[Q['type']] | undefined;

export type GradeStatus = 'correct' | 'incorrect' | 'partial' | 'manual' | 'unanswered';

export interface GradeResult {
  status: GradeStatus;
  score: number;
  maxScore: number;
  /** Per part (blank, pair, item, option) correctness — for feedback, not for score. */
  parts?: Record<string, boolean>;
  /** Reading questions: result per sub-question. */
  sub?: Record<string, GradeResult>;
}

/** practice = check each question · exam = no feedback until submit · review = locked, show result. */
export type QuestionMode = 'practice' | 'exam' | 'review';

/** Display order decided once per attempt (seeded) so a resumed attempt looks the same. */
export interface DisplayOrder {
  options?: string[];
  right?: string[];
  items?: string[];
}
