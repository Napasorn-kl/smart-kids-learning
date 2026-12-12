/**
 * npm run content:audit — automated quality checks over PUBLISHED content (verified + approved).
 * Writes docs/QA_REPORT.md. Exits 1 on a blocking problem (missing explanation, duplicate question,
 * duplicate option, answer not among options). Advisory findings are listed but do not fail.
 *
 * `--drafts` (npm run content:audit -- --drafts): also audit draft / needs_review content so the
 * owner sees problems BEFORE approving it. Writes docs/QA_REPORT_DRAFTS.md instead (gitignored);
 * never changes any status and never touches QA_REPORT.md.
 */
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { isPublishable, type Question } from '../src/schemas/content';
import { ROOT } from './lib/content-files';
import { loadContent } from './lib/load-content';

const content = loadContent();
if (content.errors.length) {
  console.error('เนื้อหาไม่ผ่าน schema — รัน npm run validate:content ก่อน');
  process.exit(1);
}
const subjects = content.subjects.filter(
  (s) => s.curriculumId === content.curricula.find((c) => c.default)?.id,
);
const drafts = process.argv.includes('--drafts');
const audited = (x: { verification: string; publication: string }) =>
  drafts ? x.verification !== 'rejected' : isPublishable(x);
const qs = content.questions.filter(audited);

const CJK = /[一-鿿]/;
const norm = (s: string) => s.replace(/[\s.,!?'"“”‘’()（）_…:;·\-–—]/g, '').toLowerCase();
/** Options: only spacing/case — hyphens matter (Thai readings like คอ-ม vs คอม). */
const optNorm = (s: string) => s.trim().replace(/\s+/g, ' ').toLowerCase();

type Finding = { id: string; msg: string };
const blocking: Finding[] = [];
const advisory: Finding[] = [];

/** Every gradable unit (reading → its sub-questions). */
const units = (q: Question): Question[] =>
  q.type === 'reading' ? q.questions.map((s) => s as Question) : [q];

function checkUnit(q: Question, parentId: string) {
  const id = q.id === parentId ? q.id : `${parentId} › ${q.id}`;
  if (q.type === 'mcq' || q.type === 'multi_select') {
    const texts = q.options.map((o) => optNorm(o.text));
    if (new Set(texts).size !== texts.length) blocking.push({ id, msg: 'ตัวเลือกซ้ำกัน' });
    const ids = new Set(q.options.map((o) => o.id));
    const ans = Array.isArray(q.answer) ? q.answer : [q.answer];
    if (!ans.every((a) => ids.has(a))) blocking.push({ id, msg: 'เฉลยไม่อยู่ในตัวเลือก' });
    for (const o of q.options)
      if (CJK.test(o.text) && o.lang !== 'zh' && q.promptLang !== 'zh')
        advisory.push({ id, msg: `ตัวเลือก "${o.text}" มีอักษรจีนแต่ไม่ได้ระบุ lang` });
    if (q.type === 'mcq') {
      const correct = q.options.find((o) => o.id === q.answer)!;
      const longest = Math.max(...q.options.map((o) => o.text.length));
      const others = q.options.filter((o) => o.id !== q.answer).map((o) => o.text.length);
      if (
        correct.text.length === longest &&
        correct.text.length > 1.8 * Math.max(...others) &&
        correct.text.length > 15
      )
        advisory.push({ id, msg: 'คำตอบที่ถูกยาวกว่าตัวเลือกอื่นมาก (อาจเดาได้จากความยาว)' });
    }
  }
}

const perSubject = new Map<
  string,
  {
    n: number;
    units: number;
    types: Record<string, number>;
    diff: Record<string, number>;
    origin: Record<string, number>;
    hint: number;
  }
>();
const seen = new Map<string, string>();

for (const q of qs) {
  const s = perSubject.get(q.subjectId) ?? {
    n: 0,
    units: 0,
    types: {},
    diff: {},
    origin: {},
    hint: 0,
  };
  s.n++;
  s.units += units(q).length;
  s.types[q.type] = (s.types[q.type] ?? 0) + 1;
  s.diff[q.difficulty] = (s.diff[q.difficulty] ?? 0) + 1;
  s.origin[q.origin] = (s.origin[q.origin] ?? 0) + 1;
  if (q.hint) s.hint++;
  perSubject.set(q.subjectId, s);

  if (!q.explanation && q.type !== 'short_answer' && q.type !== 'reading')
    blocking.push({ id: q.id, msg: 'ไม่มีคำอธิบายเฉลย' });
  if (q.type === 'reading')
    for (const sub of q.questions)
      if (!sub.explanation && sub.type !== 'short_answer')
        blocking.push({ id: `${q.id} › ${sub.id}`, msg: 'ไม่มีคำอธิบายเฉลย' });

  const key = `${q.subjectId}|${q.type}|${norm(q.prompt)}|${JSON.stringify((q as { answer?: unknown }).answer ?? null)}|${
    'options' in q
      ? q.options
          .map((o) => norm(o.text))
          .sort()
          .join('/')
      : ''
  }`;
  const dup = seen.get(key);
  if (dup) blocking.push({ id: q.id, msg: `ซ้ำกับ ${dup} (โจทย์ ตัวเลือก และเฉลยเหมือนกัน)` });
  else seen.set(key, q.id);

  if (CJK.test(q.prompt) && q.promptLang !== 'zh' && q.subjectId !== 'chinese')
    advisory.push({ id: q.id, msg: 'โจทย์มีอักษรจีนแต่ไม่ได้ระบุ promptLang' });
  for (const u of units(q)) checkUnit(u, q.id);
}

// Worksheets ("แบบฝึกตามใบงาน"): copied from the sheet on purpose, so no duplicate check against
// topic questions — but every item must have an explanation and valid options/answers.
let worksheetItems = 0;
for (const w of content.worksheets.filter(audited))
  for (const sec of w.sections)
    for (const { question: q } of sec.items) {
      if (!audited(q)) continue;
      worksheetItems++;
      if (!q.explanation && q.type !== 'short_answer' && q.type !== 'reading')
        blocking.push({ id: q.id, msg: 'ไม่มีคำอธิบายเฉลย (ใบงาน)' });
      for (const u of units(q)) checkUnit(u, q.id);
    }

// Same prompt text with different answers/options is allowed (e.g. "ข้อใดถูกต้อง"), but very common prompts are listed.
const promptCount = new Map<string, string[]>();
for (const q of qs) {
  const k = `${q.subjectId}|${norm(q.prompt)}`;
  promptCount.set(k, [...(promptCount.get(k) ?? []), q.id]);
}

// Topic coverage
const coverage: string[] = [];
for (const s of subjects)
  for (const c of s.chapters)
    for (const t of c.topics) {
      const n = qs.filter((q) => q.topicId === t.id).length;
      if (n < 3) coverage.push(`| ${s.title} | ${t.title} (\`${t.id}\`) | ${n} |`);
    }

const pct = (a: number, b: number) => (b ? `${Math.round((a / b) * 100)}%` : '–');
const fmt = (r: Record<string, number>) =>
  Object.entries(r)
    .sort((a, b) => b[1] - a[1])
    .map(([k, v]) => `${k} ${v}`)
    .join(', ');
const total = qs.length;
const lessons = content.lessons.filter(audited);

const lines = [
  '# QA_REPORT — ตรวจเนื้อหาอัตโนมัติ',
  '',
  `> สร้างโดย \`npm run content:audit\` · ตรวจเฉพาะเนื้อหาที่เผยแพร่ (verified + approved) · ${total} ข้อ · ${lessons.length} บทเรียน`,
  '> ไม่แทนการตรวจโดยคน — ใช้หาจุดที่ควรดูซ้ำ',
  '',
  '## สรุปต่อวิชา',
  '',
  '| วิชา | ข้อ | หน่วยให้คะแนน | ชนิด | ระดับ | ที่มา | มีคำใบ้ |',
  '|---|---:|---:|---|---|---|---:|',
  ...subjects.map((s) => {
    const r = perSubject.get(s.id);
    return r
      ? `| ${s.title} | ${r.n} | ${r.units} | ${fmt(r.types)} | ${fmt(r.diff)} | ${fmt(r.origin)} | ${pct(r.hint, r.n)} |`
      : `| ${s.title} | 0 | 0 | – | – | – | – |`;
  }),
  '',
  `## ปัญหาที่ต้องแก้ (${blocking.length})`,
  '',
  ...(blocking.length ? blocking.map((f) => `- \`${f.id}\` — ${f.msg}`) : ['ไม่พบ ✅']),
  '',
  `## ข้อสังเกต (${advisory.length})`,
  '',
  ...(advisory.length ? advisory.map((f) => `- \`${f.id}\` — ${f.msg}`) : ['ไม่พบ ✅']),
  '',
  `## หัวข้อที่มีคำถามน้อยกว่า 3 ข้อ (${coverage.length})`,
  '',
  ...(coverage.length ? ['| วิชา | หัวข้อ | ข้อ |', '|---|---|---:|', ...coverage] : ['ไม่มี ✅']),
  '',
  '## โจทย์ที่ใช้ข้อความเดียวกันมากกว่า 5 ข้อ (ตัวเลือก/เฉลยต่างกัน — ตรวจว่าไม่สับสน)',
  '',
  ...(() => {
    const many = [...promptCount].filter(([, ids]) => ids.length > 5);
    return many.length
      ? many.map(
          ([k, ids]) =>
            `- "${qs.find((q) => q.id === ids[0])!.prompt.slice(0, 60)}" (${k.split('|')[0]}) × ${ids.length}`,
        )
      : ['ไม่มี ✅'];
  })(),
  '',
];
writeFileSync(
  join(ROOT, drafts ? 'docs/QA_REPORT_DRAFTS.md' : 'docs/QA_REPORT.md'),
  lines.join('\n'),
);
console.log(
  `content:audit — ${total} ข้อ + ใบงาน ${worksheetItems} ข้อ · ต้องแก้ ${blocking.length} · ข้อสังเกต ${advisory.length} · หัวข้อ < 3 ข้อ ${coverage.length} → docs/${drafts ? 'QA_REPORT_DRAFTS' : 'QA_REPORT'}.md`,
);
process.exit(blocking.length ? 1 : 0);
