/** Zod validation of imported progress files. Loaded only when a file is imported (keeps Zod out of the main bundle). */
import { z } from 'zod';
import { MAX_ATTEMPTS } from '@/features/session/reducer';
import { idSchema, questionSchema, safeText, subjectIdSchema } from '@/schemas/content';
import { BACKUP_FORMAT, BACKUP_VERSION, MAX_IMPORT_BYTES } from './backup';
import { AVATARS } from './db';

const time = z.number().int().nonnegative().max(8.64e15);
const count = z.number().int().nonnegative().max(1_000_000);

const profileSchema = z.strictObject({
  id: z.string().regex(/^[A-Za-z0-9-]{1,64}$/),
  nickname: safeText(20),
  avatar: z.enum(AVATARS),
  createdAt: time,
});

const wrongSchema = z.strictObject({
  question: questionSchema,
  subjectId: subjectIdSchema,
  count,
  lastWrongAt: time,
});

const attemptSchema = z.strictObject({
  kind: z.enum(['practice', 'exam']),
  subjectId: subjectIdSchema,
  topicId: z.string().max(120).optional(),
  score: z.number().nonnegative().max(10_000),
  maxScore: z.number().nonnegative().max(10_000),
  total: count,
  finishedAt: time,
  byTopic: z
    .array(
      z.strictObject({
        topicId: idSchema,
        score: z.number().nonnegative().max(10_000),
        maxScore: z.number().nonnegative().max(10_000),
      }),
    )
    .max(50)
    .optional(),
});

/** Ids only (regex) as record keys, never an Object.prototype name — rejects `__proto__`, `constructor`… */
const keySchema = idSchema.refine((k) => !(k in Object.prototype));
const dataSchema = z.strictObject({
  wrong: z.record(keySchema, wrongSchema).refine((r) => Object.keys(r).length <= 5000),
  attempts: z.array(attemptSchema).max(MAX_ATTEMPTS),
  lessons: z.record(keySchema, time).refine((r) => Object.keys(r).length <= 1000),
  stars: count,
  prefs: z.strictObject({ fontScale: z.enum(['normal', 'large', 'xlarge']) }),
});
export type BackupData = z.infer<typeof dataSchema>;

export const backupSchema = z.strictObject({
  format: z.literal(BACKUP_FORMAT),
  version: z.literal(BACKUP_VERSION),
  exportedAt: time,
  profiles: z
    .array(z.strictObject({ profile: profileSchema, data: dataSchema }))
    .min(1)
    .max(20),
});
export type Backup = z.infer<typeof backupSchema>;

export type ParseResult = { ok: true; backup: Backup } | { ok: false; error: string };

/** Never throws. Validates size, JSON syntax and the full schema; only Zod output is used. */
export function parseBackup(text: string): ParseResult {
  if (new Blob([text]).size > MAX_IMPORT_BYTES)
    return { ok: false, error: 'ไฟล์ใหญ่เกินไป (เกิน 5 MB)' };
  let raw: unknown;
  try {
    let protoKey = false;
    // Zod silently drops an own `__proto__` key; a file that contains one is rejected outright.
    raw = JSON.parse(text, (k, v: unknown) => {
      if (k === '__proto__') protoKey = true;
      return v;
    });
    if (protoKey)
      return { ok: false, error: 'ไฟล์นี้ไม่ใช่ไฟล์สำรองข้อมูลของ Smart Kids Learning หรือข้อมูลไม่ครบ' };
  } catch {
    return { ok: false, error: 'ไฟล์นี้ไม่ใช่ไฟล์สำรองข้อมูลที่อ่านได้' };
  }
  const r = backupSchema.safeParse(raw);
  if (!r.success)
    return { ok: false, error: 'ไฟล์นี้ไม่ใช่ไฟล์สำรองข้อมูลของ Smart Kids Learning หรือข้อมูลไม่ครบ' };
  return { ok: true, backup: r.data };
}
