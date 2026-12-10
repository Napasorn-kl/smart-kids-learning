import type { GradeResult, Question } from '@/features/question-engine';
import type { AttemptRecord, ExamState, SessionState } from './types';
import type { SubjectId } from '@/schemas/content';

export type SessionAction =
  | { type: 'answered'; question: Question; result: GradeResult; at: number }
  | { type: 'exam/save'; exam: ExamState }
  | { type: 'exam/clear'; subjectId: SubjectId }
  | { type: 'exam/pause'; subjectId: SubjectId }
  | { type: 'attempt'; attempt: AttemptRecord };

export const initialSession: SessionState = { wrong: {}, exams: {}, attempts: [] };

/**
 * Wrong-answer list: incorrect/partial adds (count++), correct removes (resolved).
 * Unanswered and manual (short answer) leave it unchanged.
 */
export function sessionReducer(state: SessionState, action: SessionAction): SessionState {
  switch (action.type) {
    case 'answered': {
      const { question: q, result } = action;
      if (result.status === 'correct') {
        if (!state.wrong[q.id]) return state;
        const { [q.id]: _resolved, ...rest } = state.wrong;
        void _resolved;
        return { ...state, wrong: rest };
      }
      if (result.status !== 'incorrect' && result.status !== 'partial') return state;
      const prev = state.wrong[q.id];
      return {
        ...state,
        wrong: {
          ...state.wrong,
          [q.id]: {
            question: q,
            subjectId: q.subjectId,
            count: (prev?.count ?? 0) + 1,
            lastWrongAt: action.at,
          },
        },
      };
    }
    case 'exam/save':
      return { ...state, exams: { ...state.exams, [action.exam.subjectId]: action.exam } };
    case 'exam/pause': {
      const exam = state.exams[action.subjectId];
      if (!exam || exam.submittedAt || exam.paused) return state;
      return { ...state, exams: { ...state.exams, [action.subjectId]: { ...exam, paused: true } } };
    }
    case 'exam/clear': {
      const exams = { ...state.exams };
      delete exams[action.subjectId];
      return { ...state, exams };
    }
    case 'attempt':
      return { ...state, attempts: [...state.attempts, action.attempt].slice(-200) };
  }
}
