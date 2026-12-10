---
name: add-content
description: Add or update lessons, questions or flashcards for Smart Kids Learning from the owner's source material. Use when asked to add content, convert a worksheet/answer key into questions, or fix a question.
---

# เพิ่ม/แก้เนื้อหา (Smart Kids Learning)

อ่านก่อนเริ่ม: `docs/CONTENT_SCHEMA.md`, `docs/CURRICULUM_MAP.md`, `docs/CONTENT_INVENTORY.md`, `docs/CONTENT_REVIEW.md`

## กฎ
1. **ห้าม commit ไฟล์ต้นฉบับ** (PDF/รูปสแกน) และห้ามใส่ชื่อนักเรียน ชื่อโรงเรียน ชื่อครู เลขที่ อีเมล เบอร์โทร ที่อยู่
2. เขียนเนื้อหาใหม่ด้วยภาษาของเราเอง (rewrite) ไม่คัดลอกทั้งหน้า
3. คำถามจากต้นฉบับ: `origin: "source"` + `sources: [{ "id": "SRC-..", "page": n }]`
   คำถามที่แต่งเพิ่ม: `origin: "generated"` และต้องผ่านการตรวจก่อน `verified`
4. ถ้าเฉลยในต้นฉบับขัดกัน/ผิด → **ห้ามแก้เงียบ** บันทึกใน `docs/CONTENT_REVIEW.md` แล้วใช้คำตัดสินที่เจ้าของอนุมัติ
5. คำถามใหม่เริ่มที่ `verification: "unverified"`, `publication: "draft"`
   เฉพาะ `verified` + (`approved`|`published`) เท่านั้นที่เข้า production build
6. ข้อที่ `approved` ต้องมี `explanation` และ `hint`
7. `topicId` ต้องมีอยู่ใน `content/subjects/<subject>.json` และขึ้นต้นด้วยรหัสวิชา

## ขั้นตอน
1. หาหัวข้อใน `docs/CURRICULUM_MAP.md` และ source ID ใน `docs/CONTENT_INVENTORY.md`
2. เพิ่มไฟล์ที่ `content/questions/<subjectId>/<topicId>.json` (หรือ `content/lessons/<subjectId>/<lessonId>.json`, `content/flashcards/`)
3. รัน `npm run validate:content` → แก้จนผ่าน
4. รัน `npm run content:audit` (ตัวเลือกซ้ำ, ข้อซ้ำ, ไม่มีคำอธิบาย → ต้องแก้) แล้วดู `docs/QA_REPORT.md`
5. ถ้าเพิ่มอักษรจีนตัวใหม่: `pip install fonttools brotli` แล้ว `python3 scripts/subset-zh-font.py` (test `zh-font` จะ fail ถ้าลืม)
6. รัน `npm run check:sensitive` และ `npm run test`
7. id บทเรียนต้องขึ้นต้นด้วยรหัสวิชา เช่น `science.air`
8. อัปเดตจำนวนข้อใน `TASKS.md` แล้ว commit แบบ `feat(content): ...`
