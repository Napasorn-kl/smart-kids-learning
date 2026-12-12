/**
 * Zod schemas for all learning content (see docs/CONTENT_SCHEMA.md).
 * Shared by the app and by scripts/validate-content.ts.
 */
import { z } from 'zod';

const ID = /^[a-z0-9][a-z0-9.-]*$/;
const SAFE_TEXT_FORBIDDEN = /<\s*\/?\s*[a-z][^>]*>|javascript:|https?:\/\//i;

/** Plain text field: no HTML tags, no scripts, no external URLs. */
export const safeText = (max = 2000) =>
  z
    .string()
    .trim()
    .min(1)
    .max(max)
    .refine((s) => !SAFE_TEXT_FORBIDDEN.test(s), {
      message: 'ห้ามมี HTML, javascript: หรือ URL ภายนอกในข้อความ',
    });

export const idSchema = z.string().regex(ID, 'ID ต้องเป็นตัวพิมพ์เล็ก ตัวเลข จุด หรือขีด');

export const subjectIdSchema = z.enum([
  'thai',
  'math',
  'english',
  'science',
  'social',
  'history',
  'health',
  'chinese',
]);
export type SubjectId = z.infer<typeof subjectIdSchema>;

export const langSchema = z.enum(['th', 'en', 'zh']);
export const difficultySchema = z.enum(['easy', 'medium', 'challenging']);
export const originSchema = z.enum(['original', 'adapted', 'generated']);
export const verificationSchema = z.enum(['verified', 'needs_review', 'rejected']);
export const publicationSchema = z.enum(['draft', 'approved', 'published']);

export const sourceRefSchema = z.object({
  sourceId: z.string().regex(/^SRC-[A-Z]{2}-[A-Z]+$/),
  page: z.number().int().positive(),
  item: z.string().max(60).optional(),
});

export const mediaSchema = z.object({
  src: z.string().regex(/^\/illustrations\/[a-z0-9/_.-]+\.(svg|webp|png)$/),
  alt: z.string().max(200),
});

const statusFields = {
  verification: verificationSchema,
  publication: publicationSchema,
};

/* ---------- Curriculum & subject ---------- */

export const curriculumSchema = z.strictObject({
  id: idSchema,
  title: safeText(120),
  grade: z.string().regex(/^p[1-6]$/),
  academicYear: z.number().int().min(2560).max(2600),
  term: z.union([z.literal(1), z.literal(2)]),
  exam: z.enum(['midterm', 'final']),
  examLabel: safeText(60),
  subjects: z.array(subjectIdSchema).min(1),
  default: z.boolean().optional(),
});
export type Curriculum = z.infer<typeof curriculumSchema>;

export const topicSchema = z.strictObject({
  id: idSchema,
  title: safeText(120),
});

export const chapterSchema = z.strictObject({
  id: idSchema,
  title: safeText(120),
  topics: z.array(topicSchema).min(1),
});

export const subjectSchema = z.strictObject({
  id: subjectIdSchema,
  curriculumId: idSchema,
  title: safeText(60),
  shortTitle: safeText(20),
  lang: langSchema,
  icon: z.string().regex(/^[a-z0-9-]+$/),
  scope: z.array(safeText(200)).min(1),
  chapters: z.array(chapterSchema).min(1),
});
export type Subject = z.infer<typeof subjectSchema>;

/* ---------- Lessons ---------- */

const lessonBlockSchema = z.discriminatedUnion('type', [
  z.strictObject({ type: z.literal('heading'), text: safeText(120) }),
  z.strictObject({
    type: z.literal('paragraph'),
    text: safeText(1500),
    lang: langSchema.optional(),
  }),
  z.strictObject({ type: z.literal('keyPoints'), items: z.array(safeText(300)).min(1) }),
  z.strictObject({
    type: z.literal('conceptCard'),
    title: safeText(120),
    body: safeText(800),
    emoji: z.string().max(8).optional(),
  }),
  z.strictObject({
    type: z.literal('table'),
    columns: z.array(safeText(80)).min(1),
    rows: z.array(z.array(safeText(300))).min(1),
  }),
  // Infographic blocks: kid-friendly cards / numbered steps rendered as real text (readable,
  // zoomable, screen-reader friendly) instead of dense tables.
  z.strictObject({
    type: z.literal('cards'),
    title: safeText(120).optional(),
    items: z
      .array(
        z.strictObject({
          emoji: z.string().max(8).optional(),
          title: safeText(80),
          text: safeText(300).optional(),
          points: z.array(safeText(200)).min(1).optional(),
        }),
      )
      .min(2)
      .max(12),
  }),
  z.strictObject({
    type: z.literal('steps'),
    title: safeText(120).optional(),
    items: z
      .array(
        z.strictObject({
          emoji: z.string().max(8).optional(),
          title: safeText(80),
          text: safeText(300).optional(),
        }),
      )
      .min(2)
      .max(10),
  }),
  z.strictObject({ type: z.literal('interactive'), component: idSchema }),
  z.strictObject({ type: z.literal('image'), ...mediaSchema.shape }),
  z.strictObject({ type: z.literal('miniQuiz'), questionIds: z.array(idSchema).min(1) }),
]);

export const lessonSchema = z
  .strictObject({
    id: idSchema,
    curriculumId: idSchema,
    subjectId: subjectIdSchema,
    title: safeText(120),
    topicIds: z.array(idSchema).min(1),
    blocks: z.array(lessonBlockSchema).min(1),
    sources: z
      .array(z.object({ sourceId: z.string(), pages: z.array(z.number().int()) }))
      .optional(),
    ...statusFields,
  })
  .refine((l) => l.id.startsWith(`${l.subjectId}.`), {
    message: 'id บทเรียนต้องขึ้นต้นด้วยรหัสวิชา เช่น science.air (ใช้นับบทเรียนที่อ่านจบ)',
    path: ['id'],
  });
export type Lesson = z.infer<typeof lessonSchema>;

/* ---------- Questions ---------- */

const itemSchema = z.strictObject({
  id: z.string().min(1).max(40),
  text: safeText(300),
  media: mediaSchema.optional(),
  lang: langSchema.optional(),
});

const baseQuestion = {
  id: idSchema,
  curriculumId: idSchema,
  subjectId: subjectIdSchema,
  chapterId: idSchema,
  topicId: idSchema,
  prompt: safeText(1500),
  promptLang: langSchema.optional(),
  media: mediaSchema.optional(),
  explanation: safeText(1500).optional(),
  hint: safeText(500).optional(),
  difficulty: difficultySchema,
  points: z.number().int().min(0).max(5).optional(),
  source: sourceRefSchema.optional(),
  origin: originSchema,
  reviewRef: z.string().max(40).optional(),
  tags: z.array(z.string().max(40)).optional(),
  ...statusFields,
};

const blankSchema = z.strictObject({
  id: z.string().min(1).max(10),
  answer: safeText(200),
  acceptedAnswers: z.array(safeText(200)).optional(),
  wordBank: z.array(safeText(100)).optional(),
});

const singleQuestionVariants = [
  z.strictObject({
    ...baseQuestion,
    type: z.literal('mcq'),
    options: z.array(itemSchema).min(2).max(6),
    answer: z.string(),
  }),
  z.strictObject({
    ...baseQuestion,
    type: z.literal('multi_select'),
    options: z.array(itemSchema).min(2).max(8),
    answer: z.array(z.string()).min(1),
  }),
  z.strictObject({ ...baseQuestion, type: z.literal('true_false'), answer: z.boolean() }),
  z.strictObject({
    ...baseQuestion,
    type: z.literal('fill_blank'),
    blanks: z.array(blankSchema).min(1),
  }),
  z.strictObject({
    ...baseQuestion,
    type: z.enum(['matching', 'picture_matching']),
    left: z.array(itemSchema).min(2),
    right: z.array(itemSchema).min(2),
    answer: z.array(z.tuple([z.string(), z.string()])).min(2),
  }),
  z.strictObject({
    ...baseQuestion,
    type: z.literal('ordering'),
    items: z.array(itemSchema).min(2),
    answer: z.array(z.string()).min(2),
  }),
  z.strictObject({
    ...baseQuestion,
    type: z.literal('classification'),
    categories: z.array(z.strictObject({ id: z.string(), label: safeText(80) })).min(2),
    items: z.array(itemSchema).min(2),
    answer: z.record(z.string(), z.string()),
  }),
  z.strictObject({
    ...baseQuestion,
    type: z.literal('short_answer'),
    modelAnswer: safeText(1500),
    acceptedAnswers: z.array(safeText(300)).optional(),
    keyConcepts: z.array(safeText(200)).min(1),
    rubric: z
      .array(z.strictObject({ score: z.number().int().min(0).max(5), description: safeText(300) }))
      .min(2),
    review: z.enum(['self', 'parent']),
  }),
] as const;

export const singleQuestionSchema = z.union(singleQuestionVariants);

export const readingQuestionSchema = z.strictObject({
  ...baseQuestion,
  type: z.literal('reading'),
  passage: z.strictObject({ title: safeText(120), text: safeText(4000), lang: langSchema }),
  questions: z.array(singleQuestionSchema).min(1),
});

export const questionSchema = z.union([...singleQuestionVariants, readingQuestionSchema]);
export type Question = z.infer<typeof questionSchema>;
export type QuestionType = Question['type'];

export const questionFileSchema = z.array(questionSchema);

/* ---------- Worksheets ---------- */

/**
 * "แบบฝึกตามใบงาน": one worksheet page set copied as on the sheet — same item numbers, wording,
 * order and question format. Its questions live here (not in content/questions) so they never
 * enter the topic pools and never count as duplicates of the rewritten topic questions.
 */
export const worksheetSchema = z
  .strictObject({
    id: idSchema,
    curriculumId: idSchema,
    subjectId: subjectIdSchema,
    title: safeText(120),
    /** Short line under the title, e.g. "ใบงานหน้า 3–4 · 12 ข้อ". */
    subtitle: safeText(120).optional(),
    source: z.object({
      sourceId: z.string().regex(/^SRC-[A-Z]{2}-[A-Z]+$/),
      pages: z.array(z.number().int().positive()).min(1),
    }),
    sections: z
      .array(
        z.strictObject({
          /** The sheet's instruction for this part (คำชี้แจง / ตอนที่ …). */
          title: safeText(600),
          items: z
            .array(
              z.strictObject({
                /** Item number as printed on the sheet, e.g. "1", "2.3", "ก". */
                label: z.string().min(1).max(20),
                question: questionSchema,
              }),
            )
            .min(1),
        }),
      )
      .min(1),
    ...statusFields,
  })
  .refine((w) => w.id.startsWith(`${w.subjectId}.ws`), {
    message: 'id ใบงานต้องขึ้นต้นด้วย <วิชา>.ws เช่น thai.ws01',
    path: ['id'],
  });
export type Worksheet = z.infer<typeof worksheetSchema>;
export type WorksheetItem = Worksheet['sections'][number]['items'][number];

/* ---------- Flashcards ---------- */

export const flashcardSchema = z.strictObject({
  id: idSchema,
  curriculumId: idSchema,
  subjectId: subjectIdSchema,
  topicId: idSchema,
  front: safeText(200),
  back: safeText(400),
  pinyin: z.string().max(100).optional(),
  lang: langSchema,
  media: mediaSchema.optional(),
  source: sourceRefSchema.optional(),
  origin: originSchema,
  ...statusFields,
});
export type Flashcard = z.infer<typeof flashcardSchema>;
export const flashcardFileSchema = z.array(flashcardSchema);

/** Only verified + approved/published content may be shipped. */
export const isPublishable = (c: { verification: string; publication: string }) =>
  c.verification === 'verified' && (c.publication === 'approved' || c.publication === 'published');
