import { grade, isAnswered, type AnyResponse } from '@/features/question-engine';
import type { AnsweredItem } from '@/features/results/summary';
import type { ExamState } from '@/features/session/types';
import type { Question } from '@/features/question-engine';
import type { SubjectId } from '@/schemas/content';

export function createExam(
  subjectId: SubjectId,
  questions: Question[],
  seed: string,
  timeLimitMin: number | null,
  now = Date.now(),
): ExamState {
  return {
    subjectId,
    seed,
    questions,
    responses: {},
    flagged: [],
    index: 0,
    startedAt: now,
    timeLimitMin,
    deadline: timeLimitMin ? now + timeLimitMin * 60_000 : null,
  };
}

export function examProgress(exam: ExamState) {
  const answered = exam.questions.filter((q) => isAnswered(q, exam.responses[q.id])).length;
  return { answered, unanswered: exam.questions.length - answered, flagged: exam.flagged.length };
}

/** Grade every question once. Idempotent: a submitted exam is returned unchanged. */
export function submitExam(exam: ExamState, now = Date.now()): ExamState {
  if (exam.submittedAt) return exam;
  const items: AnsweredItem[] = exam.questions.map((q) => {
    const response: AnyResponse = exam.responses[q.id];
    return { question: q, response, result: grade(q, response) };
  });
  return { ...exam, submittedAt: now, items };
}
