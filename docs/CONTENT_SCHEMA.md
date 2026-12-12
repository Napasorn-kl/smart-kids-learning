# CONTENT_SCHEMA — Smart Kids Learning

> Schema จริงอยู่ที่ `src/schemas/*.ts` (Zod) — เอกสารนี้อธิบายความหมายและกฎ
> ไฟล์เนื้อหาทั้งหมดเป็น UTF-8 JSON, ข้อความไทยเก็บแบบ Unicode NFC

## 1. ID convention (stable)

| Entity | รูปแบบ | ตัวอย่าง |
|---|---|---|
| Curriculum | `<grade>-<year>-t<term>-<exam>` | `p3-2569-t2-midterm` |
| Subject | ตัวพิมพ์เล็ก | `science` |
| Chapter / Topic | `<subject>.<chapter>.<topic>` (ตาม CURRICULUM_MAP) | `science.air.composition` |
| Lesson | `<subject>.<chapter>` หรือ topic id | `science.air` |
| Question | `<subjectCode>-<topicShort>-<nnn>` | `sci-aircomp-001` |
| Flashcard | `<subjectCode>-fc-<nnn>` | `cn-fc-012` |

กฎ: ID ห้ามเปลี่ยนเมื่อ `publication=published` (progress ผูกกับ ID) ถ้าต้องเลิกใช้ ให้ตั้ง `publication=draft` แทนการลบ
subjectCode: `th` `en` `sci` `soc` `hist` `hlth` `cn`

## 2. Curriculum (`content/curricula/<id>.json`)

```json
{
  "id": "p3-2569-t2-midterm",
  "title": "ป.3 ภาคเรียนที่ 2/2569 — สอบกลางภาค",
  "grade": "p3", "academicYear": 2569, "term": 2, "exam": "midterm",
  "subjects": ["thai","english","science","social","history","health","chinese"],
  "default": true
}
```

## 3. Subject (`content/subjects/<subjectId>.json`)

```json
{
  "id": "science", "curriculumId": "p3-2569-t2-midterm",
  "title": "วิทยาศาสตร์", "color": "#10B981", "icon": "flask-conical",
  "scope": ["หน่วยที่ 5 อากาศรอบตัวเรา"],
  "chapters": [
    { "id": "science.air", "title": "อากาศและมลพิษของอากาศ",
      "topics": [ { "id": "science.air.composition", "title": "ส่วนประกอบของอากาศ" } ] }
  ]
}
```

## 4. Lesson (`content/lessons/<subjectId>/<lessonId>.json`)

เนื้อหาแบบ block — **ไม่มี HTML ดิบ** (render ด้วย React เท่านั้น ป้องกัน XSS)

`cards` (การ์ดอินโฟกราฟิก 2–12 ใบ, ไม่มี emoji จะแสดงเลขลำดับ) และ `steps` (ขั้นตอนมีลูกศร 2–10 ขั้น) ใช้แทนตาราง/รายการยาวเพื่อให้เด็กอ่านง่าย — เป็นข้อความจริง ไม่ใช่ภาพ จึงขยายได้และอ่านด้วย screen reader ได้ · ห้ามใช้ emoji แทนพระมหากษัตริย์หรือบุคคลจริง

```json
{
  "id": "science.air", "subjectId": "science", "curriculumId": "p3-2569-t2-midterm",
  "title": "อากาศรอบตัวเรา", "topicIds": ["science.air.composition"],
  "blocks": [
    { "type": "heading", "text": "อากาศคืออะไร" },
    { "type": "paragraph", "text": "อากาศเป็นแก๊ส ไม่มีสี ไม่มีกลิ่น ไม่มีรส" },
    { "type": "keyPoints", "items": ["ไนโตรเจน 78%", "ออกซิเจน 21%"] },
    { "type": "conceptCard", "title": "...", "body": "...", "emoji": "🌬️" },
    { "type": "mindmap", "root": "อากาศ", "children": [ { "label": "...", "children": [] } ] },
    { "type": "table", "columns": ["แก๊ส","สัดส่วน"], "rows": [["ไนโตรเจน","78%"]] },
    { "type": "cards", "title": "สมบัติของอากาศ", "items": [ { "emoji": "🎈", "title": "ต้องการที่อยู่", "text": "...", "points": ["..."] } ] },
    { "type": "steps", "title": "แปรงฟัน 4 ขั้นตอน", "items": [ { "emoji": "⬆️", "title": "ฟันบน", "text": "..." } ] },
    { "type": "interactive", "component": "air-composition-chart" },
    { "type": "image", "src": "/illustrations/science/wind.svg", "alt": "..." },
    { "type": "miniQuiz", "questionIds": ["sci-aircomp-001"] }
  ],
  "sources": [ { "sourceId": "SRC-SC-KEY", "pages": [2,3] } ],
  "status": { "verification": "verified", "publication": "approved" }
}
```

## 5. Question (`content/questions/<subjectId>/<topicId>.json` = array)

### 5.1 ฟิลด์ร่วม (ทุกชนิด)

| ฟิลด์ | ชนิด | บังคับ | คำอธิบาย |
|---|---|---|---|
| `id` | string | ✓ | stable unique ID |
| `curriculumId` | string | ✓ | |
| `subjectId` | string | ✓ | |
| `chapterId` / `topicId` | string | ✓ | ต้องมีอยู่ใน subject |
| `type` | enum | ✓ | ดู 5.2 |
| `prompt` | string | ✓ | ข้อความคำถาม |
| `promptLang` | `th`\|`en`\|`zh` | – | สำหรับ font/TTS (ค่าเริ่มต้นตามวิชา) |
| `media` | `{ src, alt }` | – | ภาพประกอบ (ต้องมี alt) |
| `answer` / ฟิลด์เฉลยตามชนิด | – | ✓ | ดู 5.2 |
| `acceptedAnswers` | string[] | – | คำตอบที่ยอมรับเพิ่ม (fill_blank/short_answer) |
| `explanation` | string | ✓ (ถ้า published) | อธิบายเป็นภาษาไทยสำหรับเด็ก |
| `hint` | string | ✓ (ถ้า published) | ใบ้โดยไม่บอกคำตอบตรง ๆ |
| `difficulty` | `easy`\|`medium`\|`challenging` | ✓ | |
| `points` | number | – | ค่าเริ่มต้น 1 (short_answer = 0 อัตโนมัติ) |
| `source` | `{ sourceId, page, item? }` | ✓ (origin≠generated) | อ้างอิง CONTENT_INVENTORY |
| `origin` | `original`\|`adapted`\|`generated` | ✓ | |
| `verification` | `verified`\|`needs_review`\|`rejected` | ✓ | |
| `publication` | `draft`\|`approved`\|`published` | ✓ | |
| `reviewRef` | string | – | อ้างอิง CONTENT_REVIEW เช่น `R-EN-01` |
| `tags` | string[] | – | |

### 5.2 ฟิลด์เฉพาะชนิด

| `type` | ฟิลด์ | การตรวจ |
|---|---|---|
| `mcq` | `options: {id,text,media?}[]` (2–6), `answer: optionId` | ตรงกัน |
| `multi_select` | `options`, `answer: optionId[]` | ชุดตรงกันทั้งหมด |
| `true_false` | `answer: boolean` | |
| `fill_blank` | `prompt` มี `{{1}}` `{{2}}`, `blanks: { id, answer, acceptedAnswers?, wordBank? }[]` | normalize แล้วเทียบ ทุกช่องต้องถูก |
| `matching` / `picture_matching` | `left: Item[]`, `right: Item[]`, `answer: [leftId, rightId][]` | ทุกคู่ถูก |
| `ordering` | `items: Item[]`, `answer: itemId[]` | ลำดับตรงกัน |
| `classification` | `categories: {id,label}[]`, `items: Item[]`, `answer: Record<itemId, categoryId>` | ทุกชิ้นถูก |
| `reading` | `passage: { title, text, lang }`, `questions: Question[]` (ไม่ซ้อน reading) | คะแนน = ผลรวมข้อย่อย |
| `short_answer` | `modelAnswer`, `keyConcepts: string[]`, `rubric: {score, description}[]`, `review: "self"\|"parent"` | manual — ไม่คิดคะแนนอัตโนมัติ |

(`flashcard` เก็บแยกที่ `content/flashcards/` : `{ id, subjectId, topicId, front, back, pinyin?, lang, media?, source, status }`)

### 5.3 ตัวอย่าง

```json
{
  "id": "en-objpro-004",
  "curriculumId": "p3-2569-t2-midterm",
  "subjectId": "english", "chapterId": "english.grammar", "topicId": "english.grammar.object-pronouns",
  "type": "fill_blank",
  "prompt": "We visited our grandparents on Sunday. → We visited {{1}} on Sunday.",
  "blanks": [ { "id": "1", "answer": "them", "wordBank": ["they", "them", "their"] } ],
  "explanation": "grandparents (คุณปู่คุณย่า) เป็นพหูพจน์ และอยู่หลังกริยา visited จึงใช้ object pronoun 'them'",
  "hint": "คำนี้มาแทนคนหลายคน และอยู่หลังกริยา",
  "difficulty": "easy",
  "source": { "sourceId": "SRC-EN-KEY", "page": 3, "item": "Rewrite 4" },
  "origin": "adapted", "reviewRef": "R-EN-01",
  "verification": "verified", "publication": "approved"
}
```

## 5b. Worksheet (`content/worksheets/<subjectId>/<worksheetId>.json`)

แบบฝึกตามใบงาน: ใบงาน 1 แผ่น (หรือชุดหน้า) เล่นตามลำดับในไฟล์ ไม่สุ่ม
- `id` ขึ้นต้นด้วย `<subjectId>.ws` · `title`, `subtitle?`, `source: { sourceId, pages[] }`
- `sections[]`: `{ title (คำสั่งของตอน ≤600 ตัวอักษร), items[]: { label (เลขข้อตามแผ่นงาน ≤20), question } }`
- `question` เป็น Question ปกติ (หัวข้อ 5) ใส่ tag `keep-order` เพื่อไม่สลับตัวเลือก/คอลัมน์ขวา/รายการ · prompt ซ้ำกับคำถามตามหัวข้อได้ (ตั้งใจ) แต่ id ต้องไม่ซ้ำ
- ใบงานและแต่ละข้อมี `verification` + `publication` ของตัวเอง: ขึ้นเว็บเฉพาะใบงานที่ verified+approved และเฉพาะข้อที่ verified+approved ข้างใน

## 6. กฎการตรวจ (`npm run validate:content`)

1. ทุกไฟล์ผ่าน Zod schema
2. ID ไม่ซ้ำทั้งหลักสูตร และตรงรูปแบบ
3. `topicId`/`chapterId` มีอยู่จริงใน subject
4. เฉลยอ้างถึง option/item ที่มีอยู่จริง ไม่มีตัวเลือกซ้ำ
5. `published`/`approved` ต้อง `verified` และมี `explanation` + `hint`
6. `origin ≠ generated` ต้องมี `source`
7. ไม่มี HTML tag / `javascript:` / URL ภายนอกในข้อความ
8. รูปภาพที่อ้างถึงมีอยู่จริงใน `public/` และมี `alt`
9. ตรวจหาข้อความซ้ำ (prompt เหมือนกันหลัง normalize) → error
10. คำต้องห้าม (ชื่อโรงเรียน/ชื่อนักเรียนจากต้นฉบับ) → error ผ่าน `check:sensitive`
11. รายงานสรุป: จำนวนคำถามต่อวิชา/หัวข้อ/ชนิด/ความยาก/สถานะ

## 7. Workflow สถานะ

```
draft + needs_review ──(เจ้าของตรวจ)──► verified + approved ──(merge main)──► published
                    └──► rejected (ไม่ build)
```
