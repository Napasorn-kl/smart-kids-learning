import { subjectBundles } from '@/generated/subject-bundles';
import type { Question } from '@/features/question-engine';
import { defaultCurriculum } from '@/lib/catalog';
import type { Flashcard, Lesson, SubjectId } from '@/schemas/content';

/** One subject's published content (built by scripts/build-content.ts). */
export interface SubjectBundle {
  questions: Question[];
  lessons: Lesson[];
  flashcards: Flashcard[];
}

export const emptyBundle = (): SubjectBundle => ({ questions: [], lessons: [], flashcards: [] });

const cache = new Map<string, Promise<SubjectBundle>>();

async function load(subjectId: SubjectId): Promise<SubjectBundle> {
  const loader = subjectBundles[`${defaultCurriculum.id}--${subjectId}`];
  const bundle = loader ? ((await loader()) as SubjectBundle) : emptyBundle();
  // Engine playground build only (E2E): add SAMPLE content. Constant-folded away in production.
  if (import.meta.env.MODE === 'playground') {
    const { fixtureBundle } = await import('@/dev/fixtures');
    const fx = fixtureBundle(subjectId);
    return {
      questions: [...bundle.questions, ...fx.questions],
      lessons: [...bundle.lessons, ...fx.lessons],
      flashcards: bundle.flashcards,
    };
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
