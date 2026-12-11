/**
 * npm run validate:content — validates every file under content/ (including drafts).
 * Exit code 1 on any error. See docs/CONTENT_SCHEMA.md §6.
 */
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { isPublishable, type Question } from '../src/schemas/content';
import { ROOT } from './lib/content-files';
import { loadContent } from './lib/load-content';
import { checkRules } from './lib/rules';

const content = loadContent();
const errors = [...content.errors, ...checkRules(content)];

// Media files referenced by content must exist under public/
const media: { src: string; owner: string }[] = [];
const collect = (q: Question) => {
  if (q.media) media.push({ src: q.media.src, owner: q.id });
  if (q.type === 'reading') q.questions.forEach((s) => collect(s as Question));
  if ('options' in q)
    q.options.forEach((o) => o.media && media.push({ src: o.media.src, owner: q.id }));
};
content.questions.forEach(collect);
content.lessons.forEach((l) =>
  l.blocks.forEach((b) => b.type === 'image' && media.push({ src: b.src, owner: l.id })),
);
for (const m of media)
  if (!existsSync(join(ROOT, 'public', m.src)))
    errors.push({ file: m.owner, message: `ไม่พบไฟล์ภาพ ${m.src}` });

// Summary report
const bySubject = new Map<string, { total: number; publishable: number }>();
for (const s of content.subjects) bySubject.set(s.id, { total: 0, publishable: 0 });
for (const q of content.questions) {
  const row = bySubject.get(q.subjectId) ?? { total: 0, publishable: 0 };
  row.total++;
  if (isPublishable(q)) row.publishable++;
  bySubject.set(q.subjectId, row);
}
console.log(
  `หลักสูตร ${content.curricula.length} · วิชา ${content.subjects.length} · บทเรียน ${content.lessons.length} · บัตรคำ ${content.flashcards.length}`,
);
console.table(
  Object.fromEntries(
    [...bySubject].map(([k, v]) => [k, { คำถามทั้งหมด: v.total, เผยแพร่ได้: v.publishable }]),
  ),
);

if (errors.length) {
  console.error(`\n✗ พบข้อผิดพลาด ${errors.length} รายการ`);
  for (const e of errors) console.error(`  - [${e.file}] ${e.message}`);
  process.exit(1);
}
console.log('✓ เนื้อหาผ่านการตรวจ');
