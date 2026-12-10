import { createContext, useContext, type Dispatch } from 'react';
import { initialSession, type SessionAction } from './reducer';
import type { SessionState } from './types';

export const SessionContext = createContext<{
  state: SessionState;
  dispatch: Dispatch<SessionAction>;
}>({ state: initialSession, dispatch: () => {} });

/** In-memory learning session (wrong answers, exams in progress, attempts). Phase 8 → IndexedDB. */
export const useSession = () => useContext(SessionContext);
