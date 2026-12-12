import { subjectBundles } from '@/generated/subject-bundles';
import type { Question } from '@/features/question-engine';
import { defaultCurriculum } from '@/lib/catalog';
import type { Flashcard, Lesson, SubjectId, Worksheet } from '@/schemas/content';

/** One subject's published content (built by scripts/build-content.ts). */
export interface SubjectBundle {
  questions: Question[];
  lessons: Lesson[];
  flashcards: Flashcard[];
  /** Optional so bundles built before worksheets existed (cached by the service worker) still load. */
  worksheets?: Worksheet[];
}

export const emptyBundle = (): SubjectBundle => ({ questions: [], lessons: [], flashcards: [] });

const cache = new Map<string, Promise<SubjectBundle>>();

async function load(subjectId: SubjectId): Promise<SubjectBundle> {
  const loader = subjectBundles[`${defaultCurriculum.id}--${subjectId}`];
  const bundle = loader ? ((await loader()) as SubjectBundle) : emptyBundle();
  // Engine playground build only (E2E): SAMPLE content replaces the real content so the
  // tests stay deterministic as real content grows. Constant-folded away in production.
  if (import.meta.env.MODE === 'playground') {
    const { fixtureBundle } = await import('@/dev/fixtures');
    const fx = fixtureBundle(subjectId);
    return { questions: fx.questions, lessons: fx.lessons, flashcards: [], worksheets: [] };
  }
  return bundle;
}

/** Lazy-load (and cache) a subject bundle — each subject is its own JS chunk. */
export function loadSubjectBundle(subjectId: SubjectId): Promise<SubjectBundle> {
  let p = cache.get(subjectId);
  if (!p) {
    p = load(subjectId).catch((e: unknown) => {
      cache.delete(subjectId);
      throw e;
    });
    cache.set(subjectId, p);
  }
  return p;
}
