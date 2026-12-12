# PROJECT_REQUIREMENTS — Smart Kids Learning

> สรุปข้อกำหนดจากเจ้าของโปรเจกต์ (ฉบับเต็มอยู่ในบทสนทนาเริ่มต้นของโปรเจกต์) · ปรับปรุง 2026-12-10

## 1. เป้าหมาย
เว็บไซต์ทบทวนบทเรียนและเตรียมสอบแบบโต้ตอบสำหรับเด็ก ใช้งานผ่าน HTTPS สาธารณะ ไม่ต้อง login
หลักสูตรแรก: **ป.3 · ปีการศึกษา 2569 · ภาคเรียนที่ 2 · สอบกลางภาค** (`p3-2569-t2-midterm`) · 8 วิชา (คณิตศาสตร์เพิ่ม 2026-12-12)
ต้องรองรับชั้น/เทอม/การสอบอื่นในอนาคตโดยไม่เขียน core ใหม่

เด็กต้องสามารถ: ทบทวนบทเรียน · เข้าใจด้วยภาพและตัวอย่าง · ฝึกทำแบบฝึกหัด · ตรวจคำตอบ · อ่านเฉลยพร้อมคำอธิบาย · ทำข้อสอบจำลอง · ดูคะแนน · ทบทวนข้อผิด · ฝึกซ้ำ

## 2. วิชาและขอบเขต
ไทย · อังกฤษ · วิทยาศาสตร์ · สังคมศึกษา · ประวัติศาสตร์ · สุขศึกษา · ภาษาจีน — รายละเอียดหัวข้อดู `docs/CURRICULUM_MAP.md`
ไม่รวมวิชาที่ไม่มีต้นฉบับ (คณิตศาสตร์เพิ่มแล้ว 2026-12-12 เมื่อเจ้าของส่งต้นฉบับมา)

## 3. คลังคำถาม
เป้าหมาย (ไม่ใช่โควตาบังคับ): ไทย 80 · อังกฤษ 80 · วิทย์ 60 · สังคม 60 · ประวัติ 60 · สุขศึกษา 50 · จีน 50 = 440
ความถูกต้องสำคัญกว่าจำนวน · ดึงข้อจากต้นฉบับก่อน · สร้างเพิ่มจากจุดประสงค์ที่ตรวจแล้ว · ไม่ทำข้อซ้ำ
ระดับ: ง่าย / ปานกลาง / ท้าทาย · ชนิดคำถามและฟิลด์ที่บังคับ: `docs/CONTENT_SCHEMA.md`
ข้อปลายเปิดต้องมี model answer, key concepts, rubric และตรวจเองโดยเด็ก/ผู้ปกครอง

## 4. ฟีเจอร์
| ส่วน | ข้อกำหนดหลัก |
|---|---|
| Home | การ์ด 8 วิชา, ความคืบหน้า, จำนวนบท/ข้อ, คะแนนล่าสุด, เรียนต่อ, หัวข้อแนะนำ, ดาว — ไม่มีตัวเลขปลอม |
| หน้าวิชา | ขอบเขตสอบ, สรุป, หัวข้อย่อย, คำศัพท์, flashcards, แบบฝึกแยกบท/รวม, ข้อสอบจำลอง, ทบทวนข้อผิด, ประวัติคะแนน |
| บทเรียน | คำอธิบายสั้น, mind map, infographic, ตัวอย่างภาพ, interactive, flashcard, concept card, mini quiz |
| Practice | เลือกวิชา/หัวข้อ/ระดับ/10-20-30-ทั้งหมด/ข้อที่เคยผิด · ทีละข้อ · progress · hint · ตรวจ · ข้าม · ต่อไป · feedback ทันที · เฉลย+คำอธิบาย · คะแนนปัจจุบัน · กันคะแนนซ้ำ |
| Mock exam | สุ่ม · timer 15/30/45/ไม่จำกัด · ก่อนหน้า/ถัดไป · ข้อยังไม่ตอบ · ทำเครื่องหมาย · ยืนยันส่ง · resume · ไม่เฉลยก่อนส่ง |
| Results | ข้อทั้งหมด/ถูก/ผิด/ไม่ตอบ, คะแนนเต็ม/ที่ได้, %, เวลา, รายหัวข้อ, คำอธิบาย, หัวข้อแนะนำ · ปรนัย 1 คะแนน/ข้อ · แยกข้อที่ต้องตรวจเอง · คะแนนแยกจากดาว |
| Wrong answers | บันทึก, กรองวิชา/หัวข้อ, คำอธิบาย, ทำข้อเดิม, ข้อเทียบเท่า, ติดตามพัฒนาการ |
| Progress | รายวิชา, ประวัติสอบ, คะแนนล่าสุด/สูงสุด, ความแม่นยำรายหัวข้อ, บทที่จบ, ข้อผิด, หัวข้อแนะนำ, ความสำเร็จ — ไม่มีการรวบรวมคะแนนส่วนกลาง |
| Gamification | ดาว, badge, สถิติส่วนตัว, คำชม, แอนิเมชันเบา ๆ · ไม่มี leaderboard/โฆษณา/การซื้อ/กลไกเร้าใจเกินควร |

Interaction เฉพาะวิชา: ดู `docs/CURRICULUM_MAP.md` (คอลัมน์ interaction) · TTS บนเครื่องสำหรับจีน/อังกฤษ ไม่ใช้ API เสียเงิน

## 5. UX/UI
Tablet-first, responsive, touch ≥ 48 px, การ์ดมุมโค้ง, พาสเทล, animation เบา, accessible — ดู `docs/DESIGN_SYSTEM.md`
สีวิชา: ไทย #F59E0B · อังกฤษ #8B5CF6 · วิทย์ #10B981 · สังคม #3B82F6 · ประวัติ #D97706 · สุขศึกษา #EC4899 · จีน #EF4444 · พื้น #F8FAFC · ข้อความ #243047
ฟอนต์: Prompt/Sarabun · Nunito · Noto Sans SC (OFL, self-host)

## 6. เทคโนโลยี
React · Vite · TypeScript · Tailwind · shadcn/ui (Radix) · Motion · Lucide · React Router · Recharts · Zod · IndexedDB · JSON content · PWA · Vitest · RTL · Playwright · ESLint · Prettier · GitHub Actions · GitHub Pages (เดิม Cloudflare Pages — เจ้าของเปลี่ยนใน Phase 11) — ดู `docs/ARCHITECTURE.md`
MVP ไม่มี: backend, database server, login, registration, admin CMS, paid AI API, third-party analytics

## 7. Progress ในเครื่อง
IndexedDB: บทที่จบ, การฝึก, การสอบ, ข้อสอบค้าง, คะแนน, ข้อผิด, ดาว, ความสำเร็จ, การตั้งค่า
Profile แบบไม่ระบุตัวตนหลายคนต่อเครื่อง · Export/Import JSON (ตรวจความถูกต้อง) · Reset · ลบ profile (ยืนยันก่อน) · แจ้งชัดว่าข้อมูลอยู่ในเครื่องนี้ ไม่ sync ข้ามเครื่อง

## 8. URL
`/` `/subjects` `/subjects/{thai,english,science,social,history,health,chinese}` `/learn/:subjectId/:lessonId` `/practice/:subjectId/:topicId` `/exam/:subjectId` `/review/:subjectId` `/progress` `/settings`
ปุ่ม Share/Copy (Web Share API, LINE) · URL ห้ามมีคะแนน/คำตอบ/profile · deep link + refresh ต้องทำงาน

## 9. PWA
Manifest, icons, service worker, offline page, ติดตั้งได้, บทเรียน/ฝึก/ให้คะแนนแบบ offline, อัปเดตอย่างปลอดภัย — ห้าม reload ระหว่างสอบ, เก็บข้อสอบค้างไว้

## 10. Security & privacy
ดู `docs/SECURITY.md` — HTTPS, CSP, headers, safe rendering, import ปลอดภัย, ไม่มี secrets/tracking/โฆษณา/ส่งข้อมูลออก, ไม่เก็บข้อมูลระบุตัวตน, ไม่เผยแพร่ PDF, ตรวจสิทธิ์การเผยแพร่เนื้อหา

## 11. Hosting & workflow
GitHub Pages (ฟรี) · ช่วง UAT deploy จาก `develop` → หลังอนุมัติ deploy จาก `main` (เปลี่ยนจาก Cloudflare Pages ตามที่เจ้าของเลือก) — ดู `docs/DEPLOYMENT.md`
GitHub เป็น source of truth · branch: `main`/`develop`/`feature/*`/`fix/*` · Conventional Commits · ไม่ force push · PR ให้เจ้าของ review · merge main ต้องได้รับอนุมัติ

## 12. Definition of Done (production)
8 วิชาพร้อม · เฉลยตรวจและอนุมัติแล้ว · ทุกข้อที่เผยแพร่มีคำอธิบาย · practice/exam/scoring/review ทำงาน · progress ถาวร · responsive · URL แชร์ได้ · test ผ่าน · build ผ่าน · ไม่มี PDF/ข้อมูลนักเรียน · ตรวจสิทธิ์เผยแพร่แล้ว · ตั้งค่า GitHub · เว็บ HTTPS สาธารณะ · เอกสาร deploy · เจ้าของอนุมัติ release

## 13. การตัดสินใจของเจ้าของ (บันทึก)
| วันที่ | การตัดสินใจ |
|---|---|
| 2026-12-10 | อนุมัติแผน, ใช้แนวทางเขียนเนื้อหาใหม่ (ไม่คัดลอกต้นฉบับ), สร้าง `main`/`develop` |
| 2026-12-10 | ยืนยันข้อเสนอทั้งหมดใน `docs/CONTENT_REVIEW.md` |
