import { useEffect, useState } from 'react';
import { loadSubjectBundle, type SubjectBundle } from './bundle';
import type { SubjectId } from '@/schemas/content';

export type BundleState =
  | { status: 'loading' }
  | { status: 'error'; retry: () => void }
  | { status: 'ready'; bundle: SubjectBundle };

export function useSubjectBundle(subjectId: SubjectId | undefined): BundleState {
  const [state, setState] = useState<{ id?: string; bundle?: SubjectBundle; error?: boolean }>({});
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (!subjectId) return;
    let alive = true;
    loadSubjectBundle(subjectId).then(
      (bundle) => alive && setState({ id: subjectId, bundle }),
      () => alive && setState({ id: subjectId, error: true }),
    );
    return () => {
      alive = false;
    };
  }, [subjectId, attempt]);

  if (state.id !== subjectId) return { status: 'loading' };
  if (state.error) return { status: 'error', retry: () => setAttempt((a) => a + 1) };
  if (state.bundle) return { status: 'ready', bundle: state.bundle };
  return { status: 'loading' };
}
