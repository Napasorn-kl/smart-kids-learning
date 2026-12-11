## สรุปการเปลี่ยนแปลง
<!-- ทำอะไร ทำไม · อ้างอิงเฟสใน TASKS.md / ข้อใน docs/CONTENT_REVIEW.md -->

## ประเภท
- [ ] feat — ฟีเจอร์ใหม่
- [ ] fix — แก้บั๊ก
- [ ] content — เนื้อหา/คำถาม
- [ ] docs / chore / test / ci

## เนื้อหา (ถ้ามี)
- [ ] คำถามที่เผยแพร่เป็น `verified` + `approved` เท่านั้น
- [ ] คำถามใหม่ที่ไม่ได้มาจากต้นฉบับเป็น `origin: generated` และผ่านการตรวจ
- [ ] คำตอบที่ขัดแย้งบันทึกใน `docs/CONTENT_REVIEW.md` (ไม่แก้แบบเงียบ)
- [ ] `npm run content:audit` ไม่มีข้อต้องแก้

## ความปลอดภัยและข้อมูลส่วนตัว
- [ ] ไม่มีไฟล์ PDF ต้นฉบับ หรือชื่อนักเรียน/ครู/โรงเรียน (`npm run check:sensitive` ผ่าน)
- [ ] ไม่มี secrets, tracking, analytics, บริการภายนอก หรือบริการเสียเงิน
- [ ] URL ไม่มีคะแนน คำตอบ หรือข้อมูลโปรไฟล์

## การทดสอบ (PASS / FAIL / NOT RUN ตามที่รันจริง)
| คำสั่ง | ผล |
|---|---|
| `npm run lint` | |
| `npm run typecheck` | |
| `npm run validate:content` | |
| `npm run test` | |
| `npm run build` | |
| `npm run test:e2e` | |

## หมายเหตุสำหรับผู้ตรวจ
<!-- สิ่งที่ควรดูใน UAT (iPad/iPhone จริง), ภาพหน้าจอ, ความเสี่ยง -->
