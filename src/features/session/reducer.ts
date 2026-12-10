import type { GradeResult, Question } from '@/features/question-engine';
import type { AttemptRecord, ExamState, Prefs, SessionState } from './types';
import type { SubjectId } from '@/schemas/content';

export type SessionAction =
  | { type: 'hydrate'; state: SessionState }
  | { type: 'answered'; question: Question; result: GradeResult; at: number }
  | { type: 'exam/save'; exam: ExamState }
  | { type: 'exam/clear'; subjectId: SubjectId }
  | { type: 'exam/pause'; subjectId: SubjectId }
  | { type: 'attempt'; attempt: AttemptRecord }
  | { type: 'lesson/complete'; lessonId: string; at: number }
  | { type: 'prefs'; prefs: Partial<Prefs> };

export const MAX_ATTEMPTS = 200;

export const initialSession: SessionState = {
  wrong: {},
  exams: {},
  attempts: [],
  lessons: {},
  stars: 0,
  prefs: { fontScale: 'normal' },
};

/** Stars for one finished practice/exam: 1 for finishing, +1 at ≥ 80 %, +1 at 100 %. */
export function starsFor(a: Pick<AttemptRecord, 'score' | 'maxScore'>): number {
  if (a.maxScore <= 0) return 1;
  const p = a.score / a.maxScore;
  return 1 + (p >= 0.8 ? 1 : 0) + (p >= 1 ? 1 : 0);
}

/**
 * Wrong-answer list: incorrect/partial adds (count++), correct removes (resolved).
 * Unanswered and manual (short answer) leave it unchanged.
 */
export function sessionReducer(state: SessionState, action: SessionAction): SessionState {
  switch (action.type) {
    case 'hydrate':
      return action.state;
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
      return {
        ...state,
        attempts: [...state.attempts, action.attempt].slice(-MAX_ATTEMPTS),
        stars: state.stars + starsFor(action.attempt),
      };
    case 'lesson/complete':
      if (state.lessons[action.lessonId]) return state;
      return {
        ...state,
        lessons: { ...state.lessons, [action.lessonId]: action.at },
        stars: state.stars + 1,
      };
    case 'prefs':
      return { ...state, prefs: { ...state.prefs, ...action.prefs } };
  }
}
