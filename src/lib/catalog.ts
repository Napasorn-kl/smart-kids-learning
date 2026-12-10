import catalogJson from '@/generated/catalog.json';
import type { Curriculum, Subject, SubjectId } from '@/schemas/content';

interface Catalog {
  curricula: Curriculum[];
  subjects: Subject[];
  counts: Record<string, { questions: number; lessons: number; flashcards: number }>;
}

const catalog = catalogJson as unknown as Catalog;

export const defaultCurriculum: Curriculum =
  catalog.curricula.find((c) => c.default) ?? (catalog.curricula[0] as Curriculum);

/** Subjects of the default curriculum, in the curriculum's order. */
export const subjects: Subject[] = defaultCurriculum.subjects
  .map((id) => catalog.subjects.find((s) => s.id === id && s.curriculumId === defaultCurriculum.id))
  .filter((s): s is Subject => Boolean(s));

export function getSubject(id: string | undefined): Subject | undefined {
  return subjects.find((s) => s.id === id);
}

export function isSubjectId(id: string | undefined): id is SubjectId {
  return getSubject(id) !== undefined;
}

export function subjectCounts(id: SubjectId) {
  return (
    catalog.counts[`${defaultCurriculum.id}/${id}`] ?? { questions: 0, lessons: 0, flashcards: 0 }
  );
}

export function topicCount(subject: Subject) {
  return subject.chapters.reduce((n, c) => n + c.topics.length, 0);
}

export function findTopic(subject: Subject, topicId: string | undefined) {
  for (const chapter of subject.chapters) {
    const topic = chapter.topics.find((t) => t.id === topicId);
    if (topic) return { chapter, topic };
  }
  return undefined;
}

export const thaiDigits = (n: number) => n.toLocaleString('th-TH');
