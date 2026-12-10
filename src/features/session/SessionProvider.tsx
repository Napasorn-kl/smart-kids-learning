import { useMemo, useReducer, type ReactNode } from 'react';
import { SessionContext } from './context';
import { initialSession, sessionReducer } from './reducer';

export function SessionProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(sessionReducer, initialSession);
  const value = useMemo(() => ({ state, dispatch }), [state]);
  return <SessionContext value={value}>{children}</SessionContext>;
}
