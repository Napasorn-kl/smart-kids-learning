# Changelog

รูปแบบตาม [Keep a Changelog](https://keepachangelog.com/) · เวอร์ชันตาม SemVer

## [Unreleased]

### Added
- ภาพประกอบบทเรียน 18 ภาพ (SVG วาดใหม่) ครบ 7 วิชา เช่น อาหาร 5 หมู่ ธงโภชนาการ ชนิดของฟัน ผลไม้/ผักภาษาจีน คำแทนชื่อ สมบัติของอากาศ ประโยชน์ของลม หลัก 7R เส้นเวลา 4 อาณาจักร · บนมือถือภาพแสดงขนาดอ่านง่ายและปัดซ้าย-ขวาได้
- Phase 11: เช็กลิสต์ UAT บน iPad/iPhone จริง (`docs/UAT.md`)
- Phase 11: deploy ด้วย GitHub Pages (`.github/workflows/pages.yml`) — รองรับ sub-path `/smart-kids-learning/`, CSP ผ่าน `<meta>`, deep link ผ่าน `404.html`, E2E จำลอง GitHub Pages

- Phase 10: PR template (checklist เนื้อหา ความปลอดภัย ผลทดสอบ) และเอกสาร workflow PR/CI
- Phase 10: ขั้นตอนตั้ง branch protection ของ `main`/`develop` (repo เป็น public แล้ว) ใน DEPLOYMENT §2.1
- Phase 9: `npm run content:audit` ตรวจคุณภาพเนื้อหาที่เผยแพร่ → `docs/QA_REPORT.md` (รันใน CI)
- Phase 9: `/third-party-notices.txt` (สัญญาอนุญาตซอฟต์แวร์และฟอนต์) ลิงก์จากหน้าตั้งค่า, `robots.txt`
- Phase 8: บันทึกความก้าวหน้าในเครื่อง (IndexedDB) — ข้อผิด ข้อสอบค้าง ประวัติคะแนน บทเรียนที่อ่านจบ ดาว และขนาดตัวอักษร อยู่ครบหลังรีเฟรช/ปิดแท็บ
- Phase 8: ผู้เรียนหลายคนบนเครื่องเดียว (ชื่อเล่น + ตัวการ์ตูน ไม่ใช้ชื่อจริง), สลับ/แก้/ลบ/ล้างความก้าวหน้า พร้อมกล่องยืนยัน
- Phase 8: หน้าความก้าวหน้า, ดาวและเหรียญรางวัล, ปุ่ม "เรียนจบแล้ว", การ์ด "เรียนต่อจากครั้งก่อน", แถบความคืบหน้าในการ์ดวิชา
- Phase 8: สำรอง/นำเข้าข้อมูลเป็นไฟล์ JSON (ตรวจด้วย Zod, แสดงสรุปก่อนนำเข้า, rollback เมื่อผิดพลาด)
- Phase 8: PWA — ติดตั้งเป็นแอปได้, ใช้งานออฟไลน์ได้ทุกวิชา, แถบแจ้งเวอร์ชันใหม่ (กดอัปเดตเอง ไม่แสดงระหว่างทำข้อสอบ), หน้า `/offline`
- Phase 7 (ไทย): คำถาม 143 ข้อ + บทเรียน บทอ่าน 9–12, คำศัพท์ และหลักภาษา (draft รออนุมัติ; ข้อบทอ่านเป็น needs_review)
- Phase 7 (จีน): คำถาม 97 ข้อ + บทเรียน บทที่ 12, บทที่ 13 และทักษะภาษาจีน (draft รออนุมัติ)
- Phase 7 (สุขศึกษา): คำถาม 64 ข้อ + บทเรียน "อาหารหลัก 5 หมู่และธงโภชนาการ" และ "ทันตสุขภาพ" (draft รออนุมัติ)
- Phase 7 (ประวัติ): คำถาม 68 ข้อ + บทเรียน "ปัจจัยการสถาปนาอาณาจักร" และ "พระมหากษัตริย์ผู้สถาปนาอาณาจักรไทย" (draft รออนุมัติ)
- Phase 7 (สังคม): คำถาม 60 ข้อ + บทเรียน 3 บท (draft รออนุมัติ)
- Phase 7 (อังกฤษ): คำถาม 177 ข้อ + บทเรียน Vocabulary และ Pronouns & Articles (draft รออนุมัติ), test ตรวจเฉลยเนื้อหาจริงทุกข้อ
- Phase 7 (วิทย์นำร่อง): คำถาม 80 ข้อ + บทเรียน "อากาศรอบตัวเรา" และ "ลมรอบตัวเรา" (สถานะ draft รอเจ้าของอนุมัติ), widget แผนภูมิส่วนประกอบอากาศ 100 ช่อง และแผนภาพการเกิดลม, ใบตรวจเนื้อหา `content:review`, พรีวิวเนื้อหา draft `build:review`
- Phase 6: โหมดฝึก, ข้อสอบจำลอง (จับเวลา, ภาพรวมข้อ, ทำเครื่องหมาย, ยืนยันส่ง, ทำต่อได้), หน้าผลคะแนน + เฉลยรายข้อ, ทบทวนข้อผิด, หน้าสรุปบทเรียน, โหลดเนื้อหาแยกวิชาแบบ lazy
- Phase 5: question engine — ตัวตรวจคำตอบ 9 ชนิด (mcq, multi_select, true_false, fill_blank, matching/picture_matching, ordering, classification, short_answer, reading), normalize คำตอบ, seeded order (ไม่สุ่มตัวเลือก "ถูกทุกข้อ"), renderer + `QuestionPlayer` (คำใบ้, ตรวจครั้งเดียวแล้วล็อก, feedback + คำอธิบาย)
- Phase 5: playground ทดสอบ (`--mode playground`) + ข้อมูลตัวอย่าง ไม่รวมใน production
- Phase 4: แอป React 19 + Vite 8 + TypeScript 6 + Tailwind 4 พร้อมหน้าเปล่าทุก route, layout มือถือ/แท็บเล็ต/เดสก์ท็อป, design tokens, ฟอนต์ไทย/อังกฤษ/จีนแบบ self-host
- Phase 4: Zod schema เนื้อหา, `validate:content`, `build-content` (ส่งเฉพาะข้อ verified+approved), `check:sensitive`
- Phase 4: security headers/CSP สำหรับ Cloudflare Pages, SPA fallback
- Phase 4: Vitest + Testing Library, Playwright + axe, GitHub Actions CI, skill `add-content`
- Phase 3: เอกสารโปรเจกต์ — `CLAUDE.md`, `PROJECT_REQUIREMENTS.md`, `docs/ARCHITECTURE.md`, `docs/CONTENT_SCHEMA.md`, `docs/DESIGN_SYSTEM.md`, `docs/SECURITY.md`, `docs/TEST_PLAN.md`, `docs/DEPLOYMENT.md`
- Phase 1–2: `docs/CONTENT_INVENTORY.md`, `docs/CURRICULUM_MAP.md`, `docs/CONTENT_REVIEW.md`, `TASKS.md`
- เริ่ม repository: `README.md`, `.gitignore` (กันไฟล์ PDF และ secrets)

### Changed
- Hosting เปลี่ยนจาก Cloudflare Pages เป็น GitHub Pages (ไม่ต้องสมัครบริการเพิ่ม)
- R-QA-01: ตัวลวง 20 ข้อยาวใกล้เคียงคำตอบ (เฉลยเดิม) · R-QA-02: คำใบ้คำอ่านแยกตามคำ
- ฟอนต์จีนเป็นไฟล์ subset เดียว ~28 KB (เดิม ~5.7 MB) ใช้ออฟไลน์ได้ทันที
- อักษรจีนในหัวข้อ/ตาราง/รายการบทเรียนระบุ `lang="zh"` (screen reader อ่านถูกภาษา)
- id บทเรียนต้องขึ้นต้นด้วยรหัสวิชา (ตรวจใน schema)

### Fixed
- การจัดการโปรไฟล์ที่ล้มเหลวกลางทาง ไม่ทำให้หยุดบันทึกความก้าวหน้าอีกต่อไป
- Storage ใช้ snapshot ต่อ profile แทนหลาย store ตามชนิดข้อมูล (ARCHITECTURE §7)
- Zod โหลดเฉพาะตอนนำเข้าไฟล์สำรอง (main bundle เล็กลง)
- ตัวอักษรจีนที่อยู่ในข้อความภาษาไทยใช้ฟอนต์ Noto Sans SC (self-host) · ย่อหน้าบทเรียนแสดงการขึ้นบรรทัดใหม่ (บทสนทนา)
- คำถามแสดงการขึ้นบรรทัดใหม่ในโจทย์ (เช่น รายการสถานการณ์ A–E) รวมถึงข้อเติมคำ

### Decided
- เจ้าของอนุมัติเนื้อหาไทย 143 ข้อ + บทเรียน 3 บท + R-TH-07..11 (2026-12-10) — Phase 7 ครบ 7 วิชา
- เจ้าของอนุมัติเนื้อหาจีน 97 ข้อ + บทเรียน 3 บท + R-CN-06..08 (2026-12-10)
- เจ้าของอนุมัติเนื้อหาสุขศึกษา 64 ข้อ + บทเรียน 2 บท + R-HE-04 (2026-12-10)
- เจ้าของอนุมัติเนื้อหาประวัติ 68 ข้อ + บทเรียน 2 บท (2026-12-10)
- เจ้าของอนุมัติเนื้อหาสังคม 60 ข้อ พร้อม R-SO-03, R-SO-04 (2026-12-10)
- เจ้าของอนุมัติเนื้อหาวิทย์ 80 ข้อ และอังกฤษ 177 ข้อ พร้อมข้อเสนอ R-SC-05–13, R-EN-11–13 (2026-12-10) — playground ใช้ข้อมูลตัวอย่างแทนเนื้อหาจริงเพื่อให้ E2E คงที่
- เจ้าของยืนยันข้อเสนอทั้งหมดใน `docs/CONTENT_REVIEW.md` (2026-12-10)
