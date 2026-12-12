import { isPublishable, type Question } from '../../src/schemas/content';
import { LESSON_WIDGET_IDS } from '../../src/features/lessons/widgets/ids';
import type { ContentError, LoadedContent } from './load-content';

const norm = (s: string) => s.normalize('NFC').replace(/\s+/g, ' ').trim().toLowerCase();

function optionIds(q: Question): string[] | undefined {
  if (q.type === 'mcq' || q.type === 'multi_select') return q.options.map((o) => o.id);
  return undefined;
}

function checkQuestion(q: Question, file: string, err: (m: string) => void) {
  const dup = (ids: string[], what: string) => {
    const seen = new Set<string>();
    for (const id of ids) {
      if (seen.has(id)) err(`${q.id}: ${what} id ซ้ำ "${id}"`);
      seen.add(id);
    }
  };
  switch (q.type) {
    case 'mcq': {
      const ids = optionIds(q)!;
      dup(ids, 'option');
      if (!ids.includes(q.answer)) err(`${q.id}: เฉลย "${q.answer}" ไม่อยู่ในตัวเลือก`);
      dup(
        q.options.map((o) => norm(o.text)),
        'ข้อความตัวเลือก',
      );
      break;
    }
    case 'multi_select': {
      const ids = optionIds(q)!;
      dup(ids, 'option');
      for (const a of q.answer) if (!ids.includes(a)) err(`${q.id}: เฉลย "${a}" ไม่อยู่ในตัวเลือก`);
      break;
    }
    case 'matching':
    case 'picture_matching': {
      const l = q.left.map((i) => i.id);
      const r = q.right.map((i) => i.id);
      dup(l, 'left');
      dup(r, 'right');
      for (const [a, b] of q.answer)
        if (!l.includes(a) || !r.includes(b)) err(`${q.id}: คู่เฉลย [${a}, ${b}] อ้างถึง item ที่ไม่มี`);
      if (q.answer.length !== l.length) err(`${q.id}: จำนวนคู่เฉลยไม่เท่ากับจำนวน item ฝั่งซ้าย`);
      break;
    }
    case 'ordering': {
      const ids = q.items.map((i) => i.id);
      dup(ids, 'item');
      if (q.answer.length !== ids.length || q.answer.some((a) => !ids.includes(a)))
        err(`${q.id}: ลำดับเฉลยไม่ครบหรืออ้างถึง item ที่ไม่มี`);
      break;
    }
    case 'classification': {
      const cats = q.categories.map((c) => c.id);
      const ids = q.items.map((i) => i.id);
      dup(ids, 'item');
      for (const id of ids) {
        const c = q.answer[id];
        if (c === undefined) err(`${q.id}: item "${id}" ไม่มีเฉลยหมวด`);
        else if (!cats.includes(c)) err(`${q.id}: หมวด "${c}" ไม่มีอยู่`);
      }
      break;
    }
    case 'fill_blank': {
      for (const b of q.blanks)
        if (!q.prompt.includes(`{{${b.id}}}`)) err(`${q.id}: prompt ไม่มีช่อง {{${b.id}}}`);
      break;
    }
    case 'reading':
      for (const sub of q.questions) checkQuestion(sub as Question, file, err);
      break;
    default:
      break;
  }
}

/** Cross-file rules (docs/CONTENT_SCHEMA.md §6). Returns additional errors. */
export function checkRules(c: LoadedContent): ContentError[] {
  const errors: ContentError[] = [];
  const add = (file: string) => (message: string) => errors.push({ file, message });

  const curriculumIds = new Set(c.curricula.map((x) => x.id));
  if (c.curricula.filter((x) => x.default).length > 1)
    errors.push({ file: 'content/curricula', message: 'มีหลักสูตร default มากกว่า 1' });

  const topics = new Map<string, { subjectId: string; chapterId: string }>();
  const subjectKeys = new Set<string>();
  for (const s of c.subjects) {
    const f = add(`content/subjects/${s.id}.json`);
    if (!curriculumIds.has(s.curriculumId)) f(`curriculumId "${s.curriculumId}" ไม่มีอยู่`);
    subjectKeys.add(`${s.curriculumId}/${s.id}`);
    for (const ch of s.chapters) {
      if (!ch.id.startsWith(`${s.id}.`)) f(`chapter "${ch.id}" ต้องขึ้นต้นด้วย "${s.id}."`);
      for (const t of ch.topics) {
        if (!t.id.startsWith(`${s.id}.`)) f(`topic "${t.id}" ต้องขึ้นต้นด้วย "${s.id}."`);
        if (topics.has(t.id)) f(`topic id ซ้ำ "${t.id}"`);
        topics.set(t.id, { subjectId: s.id, chapterId: ch.id });
      }
    }
  }
  for (const cur of c.curricula)
    for (const sid of cur.subjects)
      if (!subjectKeys.has(`${cur.id}/${sid}`))
        errors.push({ file: 'content/curricula', message: `${cur.id}: ไม่มีไฟล์วิชา "${sid}"` });

  const ids = new Map<string, string>();
  const prompts = new Map<string, string>();
  const allItems: { id: string; file: string }[] = [
    ...c.questions.map((q) => ({ id: q.id, file: q.__file })),
    ...c.flashcards.map((f) => ({ id: f.id, file: f.__file })),
    ...c.lessons.map((l) => ({ id: l.id, file: `lesson ${l.id}` })),
    ...c.worksheets.flatMap((w) => [
      { id: w.id, file: w.__file },
      ...w.sections.flatMap((sec) =>
        sec.items.map((it) => ({ id: it.question.id, file: w.__file })),
      ),
    ]),
  ];
  for (const it of allItems) {
    const prev = ids.get(it.id);
    if (prev) errors.push({ file: it.file, message: `ID ซ้ำ "${it.id}" (มีแล้วใน ${prev})` });
    else ids.set(it.id, it.file);
  }

  for (const q of c.questions) {
    const f = add(q.__file);
    const topic = topics.get(q.topicId);
    if (!topic) f(`${q.id}: topicId "${q.topicId}" ไม่มีอยู่`);
    else {
      if (topic.subjectId !== q.subjectId) f(`${q.id}: topic ไม่ได้อยู่ในวิชา ${q.subjectId}`);
      if (topic.chapterId !== q.chapterId) f(`${q.id}: chapterId ไม่ตรงกับ topic`);
    }
    if (isPublishable(q) && (!q.explanation || !q.hint))
      f(`${q.id}: ข้อที่ approved/published ต้องมี explanation และ hint`);
    if (q.publication !== 'draft' && q.verification !== 'verified')
      f(`${q.id}: publication "${q.publication}" ต้อง verification = verified`);
    if (q.origin !== 'generated' && !q.source) f(`${q.id}: origin "${q.origin}" ต้องมี source`);
    const key = `${q.subjectId}|${norm(q.prompt)}|${
      q.type === 'mcq'
        ? q.options
            .map((o) => norm(o.text))
            .sort()
            .join('/')
        : ''
    }`;
    const p = prompts.get(key);
    if (p) f(`${q.id}: คำถามซ้ำกับ ${p}`);
    else prompts.set(key, q.id);
    checkQuestion(q, q.__file, f);
  }
  // Worksheets: copied as on the sheet, so their prompts may repeat topic questions on purpose
  // (no duplicate-prompt check), but every other question rule applies.
  const subjectIds = new Set(c.subjects.map((x) => `${x.curriculumId}/${x.id}`));
  for (const w of c.worksheets) {
    const f = add(w.__file);
    if (!subjectIds.has(`${w.curriculumId}/${w.subjectId}`))
      f(`${w.id}: ไม่มีวิชา ${w.subjectId} ในหลักสูตร ${w.curriculumId}`);
    const labels = new Set<string>();
    for (const sec of w.sections)
      for (const { label, question: q } of sec.items) {
        const key = `${sec.title}|${label}`;
        if (labels.has(key)) f(`${w.id}: เลขข้อซ้ำ "${label}" ในตอนเดียวกัน`);
        labels.add(key);
        if (q.subjectId !== w.subjectId || q.curriculumId !== w.curriculumId)
          f(`${q.id}: subjectId/curriculumId ไม่ตรงกับใบงาน`);
        const topic = topics.get(q.topicId);
        if (!topic) f(`${q.id}: topicId "${q.topicId}" ไม่มีอยู่`);
        else if (topic.subjectId !== q.subjectId || topic.chapterId !== q.chapterId)
          f(`${q.id}: topic/chapter ไม่ตรงกับวิชา`);
        if (isPublishable(q) && (!q.explanation || !q.hint))
          f(`${q.id}: ข้อที่ approved/published ต้องมี explanation และ hint`);
        if (q.publication !== 'draft' && q.verification !== 'verified')
          f(`${q.id}: publication "${q.publication}" ต้อง verification = verified`);
        if (isPublishable(q) && !isPublishable(w)) f(`${q.id}: ข้อเผยแพร่ได้ แต่ใบงานยังไม่อนุมัติ`);
        if (q.origin !== 'generated' && !q.source) f(`${q.id}: origin "${q.origin}" ต้องมี source`);
        checkQuestion(q, w.__file, f);
      }
  }
  for (const fc of c.flashcards) {
    const f = add(fc.__file);
    if (!topics.has(fc.topicId)) f(`${fc.id}: topicId "${fc.topicId}" ไม่มีอยู่`);
  }
  for (const l of c.lessons) {
    const f = add(`lesson ${l.id}`);
    for (const t of l.topicIds) if (!topics.has(t)) f(`topicId "${t}" ไม่มีอยู่`);
    for (const b of l.blocks) {
      if (
        b.type === 'interactive' &&
        !(LESSON_WIDGET_IDS as readonly string[]).includes(b.component)
      )
        f(`interactive component "${b.component}" ไม่มีอยู่`);
      if (b.type === 'miniQuiz')
        for (const qid of b.questionIds) if (!ids.has(qid)) f(`miniQuiz อ้างถึงคำถาม "${qid}" ที่ไม่มี`);
    }
  }
  return errors;
}
