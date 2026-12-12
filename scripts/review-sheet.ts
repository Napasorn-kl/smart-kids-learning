/**
 * npm run content:review -- <subjectId>
 * Writes docs/review/<subjectId>.md: every question of the subject with its answer,
 * explanation, source and status, so the owner can review content before approving it.
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import type { Question } from '../src/schemas/content';
import { ROOT } from './lib/content-files';
import { loadContent } from './lib/load-content';

const subjectId = process.argv[2];
const content = loadContent();
const subject = content.subjects.find((s) => s.id === subjectId);
if (!subject) {
  console.error(
    `ใช้: npm run content:review -- <subjectId> (${content.subjects.map((s) => s.id).join(', ')})`,
  );
  process.exit(1);
}

const TYPE: Record<string, string> = {
  mcq: 'ปรนัย',
  multi_select: 'เลือกหลายข้อ',
  true_false: 'ถูก/ผิด',
  fill_blank: 'เติมคำ',
  matching: 'จับคู่',
  picture_matching: 'จับคู่ภาพ',
  ordering: 'เรียงลำดับ',
  classification: 'จัดกลุ่ม',
  short_answer: 'ตอบสั้น (ตรวจเอง)',
  reading: 'อ่านจับใจความ',
};
const STATUS: Record<string, string> = {
  verified: '✅ ตรวจกับเฉลยแล้ว',
  needs_review: '🟡 รอเจ้าของตัดสิน',
  rejected: '⛔ ไม่ใช้',
};

const quote = (s: string) =>
  s
    .split('\n')
    .map((l) => `> ${l}`)
    .join('\n');

function answerLines(q: Question): string[] {
  switch (q.type) {
    case 'mcq':
      return q.options.map(
        (o) =>
          `- ${o.id === q.answer ? '**✔' : '  '} ${o.id}. ${o.text}${o.id === q.answer ? '**' : ''}`,
      );
    case 'multi_select':
      return q.options.map((o) =>
        q.answer.includes(o.id) ? `- **✔ ${o.text}**` : `- ✗ ${o.text}`,
      );
    case 'true_false':
      return [`- เฉลย: **${q.answer ? 'ถูก' : 'ผิด'}**`];
    case 'fill_blank':
      return q.blanks.map(
        (b) =>
          `- ช่อง ${b.id}: **${b.answer}**${b.acceptedAnswers?.length ? ` (รับ: ${b.acceptedAnswers.join(', ')})` : ''}${b.wordBank ? ` · ตัวเลือก: ${b.wordBank.join(' / ')}` : ''}`,
      );
    case 'matching':
    case 'picture_matching':
      return q.answer.map(
        ([l, r]) =>
          `- ${q.left.find((x) => x.id === l)?.text} ↔ **${q.right.find((x) => x.id === r)?.text}**`,
      );
    case 'ordering':
      return q.answer.map((id, i) => `${i + 1}. ${q.items.find((x) => x.id === id)?.text}`);
    case 'classification':
      return q.categories.map(
        (c) =>
          `- **${c.label}:** ${q.items
            .filter((i) => q.answer[i.id] === c.id)
            .map((i) => i.text)
            .join(' · ')}`,
      );
    case 'short_answer':
      return [`- แนวคำตอบ: ${q.modelAnswer}`, `- ประเด็นสำคัญ: ${q.keyConcepts.join(' · ')}`];
    case 'reading':
      return q.questions.flatMap((s, i) => [
        `- ข้อย่อย ${i + 1}: ${s.prompt}`,
        ...answerLines(s as Question).map((l) => `  ${l}`),
      ]);
  }
}

const out: string[] = [
  `# ตรวจเนื้อหา: ${subject.title}`,
  '',
  '> สร้างอัตโนมัติด้วย `npm run content:review -- ' +
    subject.id +
    '` — อย่าแก้ไฟล์นี้โดยตรง แก้ที่ `content/` แล้วสร้างใหม่',
  '> วิธีอนุมัติ: ตอบใน session เช่น "อนุมัติวิทย์ทั้งหมด" หรือ "sci-airpol-007: แก้ ..." แล้ว Claude จะเปลี่ยนสถานะเป็น `approved`',
  '',
];
const qs = content.questions.filter((q) => q.subjectId === subject.id);
const count = (f: (q: Question) => boolean) => qs.filter(f).length;
out.push(
  `รวม ${qs.length} ข้อ · ตรวจกับเฉลยแล้ว ${count((q) => q.verification === 'verified')} · รอตัดสิน ${count((q) => q.verification === 'needs_review')} · อนุมัติแล้ว ${count((q) => q.publication !== 'draft')}`,
  '',
);
for (const ch of subject.chapters)
  for (const t of ch.topics) {
    const list = qs.filter((q) => q.topicId === t.id);
    out.push(`## ${ch.title} › ${t.title} (${list.length} ข้อ)`, '');
    for (const q of list) {
      const src = q.source
        ? `${q.source.sourceId} หน้า ${q.source.page}${q.source.item ? ` ${q.source.item}` : ''}`
        : 'แต่งใหม่';
      out.push(
        `### ${q.id} · ${TYPE[q.type]} · ${q.difficulty}`,
        '',
        quote(q.prompt),
        '',
        ...answerLines(q),
        '',
        `- อธิบาย: ${q.explanation ?? '—'}`,
        `- คำใบ้: ${q.hint ?? '—'}`,
        `- ที่มา: ${src} (${q.origin}) · สถานะ: ${STATUS[q.verification]} / ${q.publication}${q.reviewRef ? ` · ดู ${q.reviewRef}` : ''}`,
        '',
      );
    }
  }

// Worksheets: every item with its sheet number, in sheet order
const sheets = content.worksheets.filter((w) => w.subjectId === subject.id);
if (sheets.length) out.push('---', '', '# แบบฝึกตามใบงาน', '');
for (const w of sheets) {
  const n = w.sections.reduce((a, sec) => a + sec.items.length, 0);
  out.push(
    `## ${w.title} (${n} ข้อ) · ${w.source.sourceId} หน้า ${w.source.pages.join(', ')} · ${STATUS[w.verification]} / ${w.publication}`,
    '',
  );
  for (const sec of w.sections) {
    out.push(`**คำสั่ง:** ${sec.title}`, '');
    for (const { label, question: q } of sec.items)
      out.push(
        `### ข้อ ${label} · ${q.id} · ${TYPE[q.type]}`,
        '',
        quote(q.prompt),
        '',
        ...answerLines(q),
        '',
        `- อธิบาย: ${q.explanation ?? '—'}`,
        `- ที่มา: ${q.origin} · สถานะ: ${STATUS[q.verification]} / ${q.publication}`,
        '',
      );
  }
}

const dir = join(ROOT, 'docs/review');
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, `${subject.id}.md`), out.join('\n'));
console.log(`✓ docs/review/${subject.id}.md (${qs.length} ข้อ)`);
