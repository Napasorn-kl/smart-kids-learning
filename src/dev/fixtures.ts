/**
 * SAMPLE questions for the engine playground and tests ONLY.
 * Never shipped: imported only by src/dev (route exists only in `--mode playground`).
 * Not exam content — generic, generated examples to exercise every question type.
 */
import type { Question } from '@/features/question-engine';
import type { Lesson } from '@/schemas/content';

const base = {
  curriculumId: 'p3-2569-t2-midterm',
  difficulty: 'easy' as const,
  origin: 'generated' as const,
  verification: 'needs_review' as const,
  publication: 'draft' as const,
  tags: ['fixture'],
};

const sci = { ...base, subjectId: 'science', chapterId: 'science.air' } as const;

export const fixtureQuestions: Question[] = [
  {
    ...sci,
    id: 'fx-mcq-001',
    topicId: 'science.air.properties',
    type: 'mcq',
    prompt: '(ตัวอย่าง) สิ่งใดต้องใช้อากาศจึงจะพองได้',
    options: [
      { id: 'a', text: 'ลูกโป่ง' },
      { id: 'b', text: 'ก้อนหิน' },
      { id: 'c', text: 'ดินสอ' },
    ],
    answer: 'a',
    hint: 'ลองนึกถึงของที่เราเป่าลมเข้าไป',
    explanation: 'ลูกโป่งพองได้เพราะมีอากาศอยู่ข้างใน อากาศต้องการที่อยู่',
  },
  {
    ...sci,
    id: 'fx-mcq-002',
    topicId: 'science.air.importance',
    type: 'mcq',
    prompt: '(ตัวอย่าง) สิ่งมีชีวิตใดต้องการอากาศ',
    options: [
      { id: 'a', text: 'คน' },
      { id: 'b', text: 'สุนัข' },
      { id: 'c', text: 'ต้นไม้' },
      { id: 'd', text: 'ถูกทุกข้อ' },
    ],
    answer: 'd',
    hint: 'สิ่งมีชีวิตทุกชนิดต้องหายใจ',
    explanation: 'คน สัตว์ และพืชต่างก็ต้องการอากาศ จึงตอบ "ถูกทุกข้อ"',
  },
  {
    ...sci,
    id: 'fx-multi-001',
    topicId: 'science.air.properties',
    type: 'multi_select',
    prompt: '(ตัวอย่าง) ข้อใดเป็นสมบัติของอากาศ (เลือกได้มากกว่า 1 ข้อ)',
    options: [
      { id: 'a', text: 'ต้องการที่อยู่' },
      { id: 'b', text: 'มีน้ำหนัก' },
      { id: 'c', text: 'มองเห็นเป็นสีแดง' },
    ],
    answer: ['a', 'b'],
    hint: 'อากาศมองไม่เห็น แต่มีตัวตน',
    explanation: 'อากาศต้องการที่อยู่และมีน้ำหนัก แต่เรามองไม่เห็นอากาศ',
  },
  {
    ...sci,
    id: 'fx-tf-001',
    chapterId: 'science.wind',
    topicId: 'science.wind.formation',
    type: 'true_false',
    prompt: '(ตัวอย่าง) ลมคืออากาศที่เคลื่อนที่',
    answer: true,
    hint: 'เวลาลมพัด อากาศกำลังทำอะไรอยู่',
    explanation: 'ถูกต้อง ลมเกิดจากอากาศที่เคลื่อนที่จากที่หนึ่งไปอีกที่หนึ่ง',
  },
  {
    ...base,
    id: 'fx-fill-001',
    subjectId: 'english',
    chapterId: 'english.grammar',
    topicId: 'english.grammar.subject-pronouns',
    type: 'fill_blank',
    promptLang: 'en',
    prompt: '(Sample) {{1}} am a student. {{2}} is my friend.',
    blanks: [
      { id: '1', answer: 'I' },
      { id: '2', answer: 'She', acceptedAnswers: ['He'] },
    ],
    hint: 'ช่องแรกพูดถึงตัวเรา ช่องที่สองพูดถึงเพื่อน 1 คน',
    explanation: 'ใช้ I กับตัวเอง และใช้ He หรือ She กับเพื่อน 1 คน',
  },
  {
    ...base,
    id: 'fx-fill-002',
    subjectId: 'english',
    chapterId: 'english.grammar',
    topicId: 'english.grammar.articles',
    type: 'fill_blank',
    promptLang: 'en',
    prompt: '(Sample) I have {{1}} apple and {{2}} banana.',
    blanks: [
      { id: '1', answer: 'an', wordBank: ['a', 'an'] },
      { id: '2', answer: 'a', wordBank: ['a', 'an'] },
    ],
    hint: 'apple ขึ้นต้นด้วยเสียงสระ',
    explanation: 'ใช้ an หน้าคำที่ขึ้นต้นด้วยเสียงสระ (apple) และใช้ a หน้าเสียงพยัญชนะ (banana)',
  },
  {
    ...base,
    id: 'fx-match-001',
    subjectId: 'chinese',
    chapterId: 'chinese.l12',
    topicId: 'chinese.l12.vocab',
    type: 'matching',
    prompt: '(ตัวอย่าง) จับคู่คำภาษาจีนกับความหมาย',
    left: [
      { id: 'l1', text: '水', lang: 'zh' },
      { id: 'l2', text: '火', lang: 'zh' },
      { id: 'l3', text: '山', lang: 'zh' },
    ],
    right: [
      { id: 'r1', text: 'น้ำ' },
      { id: 'r2', text: 'ไฟ' },
      { id: 'r3', text: 'ภูเขา' },
    ],
    answer: [
      ['l1', 'r1'],
      ['l2', 'r2'],
      ['l3', 'r3'],
    ],
    hint: '山 มีรูปร่างเหมือนยอดเขา 3 ยอด',
    explanation: '水 = น้ำ, 火 = ไฟ, 山 = ภูเขา',
  },
  {
    ...sci,
    id: 'fx-order-001',
    topicId: 'science.air.pollution',
    type: 'ordering',
    prompt: '(ตัวอย่าง) เรียงขั้นตอนการล้างมือให้ถูกต้อง',
    items: [
      { id: 'a', text: 'เปิดน้ำให้มือเปียก' },
      { id: 'b', text: 'ถูสบู่ให้ทั่วมือ' },
      { id: 'c', text: 'ล้างฟองออกด้วยน้ำสะอาด' },
      { id: 'd', text: 'เช็ดมือให้แห้ง' },
    ],
    answer: ['a', 'b', 'c', 'd'],
    hint: 'ต้องทำให้มือเปียกก่อนใช้สบู่',
    explanation: 'เปิดน้ำ → ถูสบู่ → ล้างฟอง → เช็ดให้แห้ง',
  },
  {
    ...sci,
    id: 'fx-class-001',
    topicId: 'science.air.pollution',
    type: 'classification',
    prompt: '(ตัวอย่าง) จัดกลุ่มการกระทำ: ช่วยลดมลพิษ หรือ ทำให้เกิดมลพิษ',
    categories: [
      { id: 'good', label: 'ช่วยลดมลพิษ' },
      { id: 'bad', label: 'ทำให้เกิดมลพิษ' },
    ],
    items: [
      { id: 'i1', text: 'ปลูกต้นไม้' },
      { id: 'i2', text: 'เผาขยะ' },
      { id: 'i3', text: 'ปั่นจักรยาน' },
    ],
    answer: { i1: 'good', i2: 'bad', i3: 'good' },
    hint: 'ควันทำให้อากาศไม่สะอาด',
    explanation: 'ปลูกต้นไม้และปั่นจักรยานช่วยลดมลพิษ ส่วนการเผาขยะทำให้เกิดควัน',
  },
  {
    ...sci,
    id: 'fx-short-001',
    topicId: 'science.air.importance',
    type: 'short_answer',
    prompt: '(ตัวอย่าง) อากาศมีความสำคัญต่อสิ่งมีชีวิตอย่างไร',
    modelAnswer: 'สิ่งมีชีวิตใช้อากาศในการหายใจ ถ้าไม่มีอากาศก็มีชีวิตอยู่ไม่ได้',
    keyConcepts: ['ใช้หายใจ', 'จำเป็นต่อการมีชีวิต'],
    rubric: [
      { score: 2, description: 'บอกได้ว่าใช้หายใจ และจำเป็นต่อชีวิต' },
      { score: 1, description: 'บอกได้ 1 อย่าง' },
      { score: 0, description: 'ยังไม่ตรงประเด็น' },
    ],
    review: 'self',
    hint: 'ลองกลั้นหายใจดูสักครู่',
    explanation: 'อากาศจำเป็นต่อการหายใจของคน สัตว์ และพืช',
  },
  {
    ...base,
    id: 'fx-read-001',
    subjectId: 'english',
    chapterId: 'english.reading',
    topicId: 'english.reading.comprehension',
    type: 'reading',
    prompt: '(ตัวอย่าง) อ่านเรื่องแล้วตอบคำถาม',
    passage: {
      title: 'My Cat',
      lang: 'en',
      text: 'I have a cat. Her name is Mimi. She is white. She likes milk.',
    },
    questions: [
      {
        ...base,
        id: 'fx-read-001-q1',
        subjectId: 'english',
        chapterId: 'english.reading',
        topicId: 'english.reading.comprehension',
        type: 'mcq',
        promptLang: 'en',
        prompt: 'What colour is Mimi?',
        options: [
          { id: 'a', text: 'white', lang: 'en' },
          { id: 'b', text: 'black', lang: 'en' },
        ],
        answer: 'a',
        explanation: 'ในเรื่องบอกว่า She is white.',
      },
      {
        ...base,
        id: 'fx-read-001-q2',
        subjectId: 'english',
        chapterId: 'english.reading',
        topicId: 'english.reading.comprehension',
        type: 'true_false',
        promptLang: 'en',
        prompt: 'Mimi likes milk.',
        answer: true,
        explanation: 'ในเรื่องบอกว่า She likes milk.',
      },
    ],
    hint: 'อ่านทีละประโยคแล้วหาคำตอบในเรื่อง',
    explanation: 'คำตอบทุกข้ออยู่ในเรื่องที่อ่าน',
  },
];

/** SAMPLE lesson for the playground (science, chapter "air"). */
export const fixtureLessons: Lesson[] = [
  {
    id: 'science.fx-air',
    curriculumId: 'p3-2569-t2-midterm',
    subjectId: 'science',
    title: '(ตัวอย่าง) อากาศรอบตัวเรา',
    topicIds: ['science.air.properties', 'science.air.importance'],
    verification: 'needs_review',
    publication: 'draft',
    blocks: [
      { type: 'heading', text: 'อากาศคืออะไร' },
      { type: 'paragraph', text: 'อากาศอยู่รอบตัวเรา เรามองไม่เห็นอากาศ แต่รู้สึกได้เมื่อลมพัด' },
      { type: 'keyPoints', items: ['อากาศต้องการที่อยู่', 'อากาศมีน้ำหนัก', 'สิ่งมีชีวิตใช้อากาศหายใจ'] },
      { type: 'conceptCard', title: 'ลองทำดู', body: 'เป่าลูกโป่ง แล้วสังเกตว่าลูกโป่งพองขึ้น', emoji: '🎈' },
      {
        type: 'table',
        columns: ['สมบัติ', 'ตัวอย่าง'],
        rows: [
          ['ต้องการที่อยู่', 'ลูกโป่งพอง'],
          ['มีน้ำหนัก', 'ลูกบอลที่สูบลมหนักขึ้น'],
        ],
      },
      { type: 'interactive', component: 'air-composition-chart' },
      { type: 'miniQuiz', questionIds: ['fx-mcq-001', 'fx-tf-001'] },
    ],
  },
];

/** Fixture content for one subject (playground build only). */
export function fixtureBundle(subjectId: string) {
  return {
    questions: fixtureQuestions.filter((q) => q.subjectId === subjectId),
    lessons: fixtureLessons.filter((l) => l.subjectId === subjectId),
  };
}
