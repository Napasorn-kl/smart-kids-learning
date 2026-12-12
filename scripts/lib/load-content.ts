import { join } from 'node:path';
import type { z } from 'zod';
import {
  curriculumSchema,
  flashcardFileSchema,
  lessonSchema,
  questionFileSchema,
  subjectSchema,
  worksheetSchema,
  type Curriculum,
  type Flashcard,
  type Lesson,
  type Question,
  type Subject,
  type Worksheet,
} from '../../src/schemas/content';
import { CONTENT_DIR, listJson, readJson, rel } from './content-files';

export interface ContentError {
  file: string;
  message: string;
}

export interface LoadedContent {
  curricula: Curriculum[];
  subjects: Subject[];
  lessons: Lesson[];
  questions: (Question & { __file: string })[];
  flashcards: (Flashcard & { __file: string })[];
  worksheets: (Worksheet & { __file: string })[];
  errors: ContentError[];
}

function parse<T>(schema: z.ZodType<T>, file: string, errors: ContentError[]): T | undefined {
  let raw: unknown;
  try {
    raw = readJson(file);
  } catch (e) {
    errors.push({ file: rel(file), message: `JSON ไม่ถูกต้อง: ${(e as Error).message}` });
    return undefined;
  }
  const r = schema.safeParse(raw);
  if (!r.success) {
    for (const issue of r.error.issues) {
      errors.push({
        file: rel(file),
        message: `${issue.path.join('.') || '(root)'}: ${issue.message}`,
      });
    }
    return undefined;
  }
  return r.data;
}

export function loadContent(dir = CONTENT_DIR): LoadedContent {
  const errors: ContentError[] = [];
  const pick = <T>(sub: string, schema: z.ZodType<T>) =>
    listJson(join(dir, sub))
      .map((f) => ({ f, d: parse(schema, f, errors) }))
      .filter((x): x is { f: string; d: T } => x.d !== undefined);

  const curricula = pick('curricula', curriculumSchema).map((x) => x.d);
  const subjects = pick('subjects', subjectSchema).map((x) => x.d);
  const lessons = pick('lessons', lessonSchema).map((x) => x.d);
  const questions = pick('questions', questionFileSchema).flatMap((x) =>
    x.d.map((q) => ({ ...q, __file: rel(x.f) })),
  );
  const flashcards = pick('flashcards', flashcardFileSchema).flatMap((x) =>
    x.d.map((c) => ({ ...c, __file: rel(x.f) })),
  );
  const worksheets = pick('worksheets', worksheetSchema).map((x) => ({ ...x.d, __file: rel(x.f) }));
  return { curricula, subjects, lessons, questions, flashcards, worksheets, errors };
}
