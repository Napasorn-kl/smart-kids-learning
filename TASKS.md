# TASKS — Smart Kids Learning

> อัปเดตทุกครั้งที่จบงาน · ปรับปรุงล่าสุด 2026-12-10 (Phase 11 — UX สำหรับเด็ก)
> Branch ทำงาน: `claude/awesome-sagan-674dj4` · `main` = Production · `develop` = UAT

## สถานะเฟส

| เฟส | งาน | สถานะ |
|---|---|---|
| 1 | ตรวจความพร้อมต้นฉบับและวิเคราะห์เอกสาร | ✅ เสร็จ |
| 2 | Curriculum map + content inventory + content review | ✅ เสร็จ — เจ้าของยืนยันข้อเสนอทั้งหมดแล้ว |
| 3 | เอกสารสถาปัตยกรรม / ออกแบบ UI / เอกสารโปรเจกต์ | ✅ เสร็จ |
| 4 | สร้างแอป React + Vite + CI พื้นฐาน | ✅ เสร็จ |
| 5 | Question engine | ✅ เสร็จ |
| 6 | โหมดเรียน / ฝึก / ข้อสอบจำลอง / ผลคะแนน | ✅ เสร็จ |
| 7 | ใส่และตรวจเนื้อหา 7 วิชา (+ คณิตศาสตร์ 2026-12-12) | ✅ ครบ 8 วิชา อนุมัติแล้ว (854 ข้อ) |
| 8 | Progress (IndexedDB) + PWA | ✅ เสร็จ |
| 9 | ตรวจคุณภาพ / ความปลอดภัย / เนื้อหา | ✅ เสร็จ |
| 10 | GitHub CI + Pull Request | ✅ PR #1, #2 merge เข้า `develop` แล้ว |
| 11 | UAT บน GitHub Pages (เดิม Cloudflare Pages) | 🔄 GitHub Pages ใช้งานได้ · ปรับ UX สำหรับเด็ก + ภาพในคำตอบแล้ว · รอเจ้าของทดสอบบนเครื่องจริงตาม `docs/UAT.md` |
| 11a | ตรวจความครอบคลุมชีททุกวิชา (`docs/COVERAGE.md`) | ✅ เพิ่ม 7 ข้อ (วิทย์ 4 · ประวัติ 3) เจ้าของอนุมัติแล้ว (R-COV-01) |
| 11b | Layout พอดีจอทุกขนาด ทุกวิชา (ตามภาพที่เจ้าของส่ง: ข้อจับคู่บนมือถือ) | ✅ `npm run audit:layout` ไม่พบปัญหา · `develop` merge เข้า `main` แล้ว (PR #6) |
| 11c | วาดภาพใหม่ทั้งหมดแบบเหมือนจริงสำหรับเด็ก (ไอคอน 64 + บทเรียน 18) | ✅ สร้างจาก `scripts/illustrations/` · รอเจ้าของดูใน UAT (R-IMG) |
| 11d | อ่านสรุปทุกวิชาฉบับละเอียด (เจ้าของแจ้งว่าเนื้อหาไม่ครบ) | ✅ เติมครบ 7 วิชา + บทเรียน Unseen Passage ใหม่ · รอเจ้าของดู R-LES-01..04 |
| 11e | เพิ่มวิชาคณิตศาสตร์ (การหาร · การวัดความยาว · เงินและบันทึกรายรับรายจ่าย) จาก 2 ไฟล์ที่เจ้าของส่ง | ✅ 152 ข้อ + บทเรียน 3 บท เจ้าของอนุมัติแล้ว 2026-12-12 (R-MA-01..05) · รวมคำถามที่เผยแพร่ 854 ข้อ |
| 12 | Production release | ⬜ |

## เสร็จแล้ว
- [x] ตรวจ repo / branch / Node 22 / เครื่องมือ PDF
- [x] สร้าง `main` และ `develop` จาก commit เริ่มต้น (README + .gitignore กัน PDF)
- [x] อ่านต้นฉบับครบ 16 ไฟล์ 159 หน้า (ข้อความ + ภาพทุกหน้า)
- [x] `docs/CONTENT_INVENTORY.md`
- [x] `docs/CURRICULUM_MAP.md`
- [x] `docs/CONTENT_REVIEW.md`
- [x] เจ้าของยืนยันข้อเสนอทั้งหมดใน `docs/CONTENT_REVIEW.md`
- [x] Phase 3: `CLAUDE.md`, `PROJECT_REQUIREMENTS.md`, `CHANGELOG.md`, `docs/ARCHITECTURE.md`, `docs/CONTENT_SCHEMA.md`, `docs/DESIGN_SYSTEM.md`, `docs/SECURITY.md`, `docs/TEST_PLAN.md`, `docs/DEPLOYMENT.md`

- [x] Phase 4: Vite 8 + React 19 + TS 6.0 + Tailwind 4 + ESLint 9 + Prettier, router + layout + หน้าเปล่าทุก route
- [x] Phase 4: design tokens, ฟอนต์ self-host (@fontsource), component พื้นฐาน, มาสคอต "ฮูกกี้"
- [x] Phase 4: Zod schema + `validate:content` + `build-content` + `check:sensitive` (hash ชื่อต้องห้าม)
- [x] Phase 4: `public/_headers` (CSP `'self'`), `_redirects`, preview ใช้ header เดียวกับ production
- [x] Phase 4: unit test 28 ข้อ, E2E 111 ข้อ (โทรศัพท์/แท็บเล็ต/เดสก์ท็อป: deep link, axe, CSP, touch target, ฟอนต์)
- [x] Phase 4: `.github/workflows/ci.yml`, `.claude/skills/add-content/SKILL.md`

- [x] Phase 5: ตัวตรวจคำตอบ (pure) ครบ 9 ชนิด + normalize ภาษาไทย/อังกฤษ/จีน + seeded order
- [x] Phase 5: renderer ทุกชนิด (สัมผัส/คีย์บอร์ด/screen reader), `QuestionPlayer` (คำใบ้ ตรวจ ล็อก feedback คำอธิบาย)
- [x] Phase 5: playground `/dev/questions` เฉพาะ build ทดสอบ + ข้อมูลตัวอย่าง 11 ข้อ (ไม่ขึ้น production)
- [x] Phase 5: unit 81 ข้อ, E2E เพิ่ม 19 ข้อ (ตอบครบทุกชนิด, axe, keyboard, ปุ่ม ≥44px)

- [x] Phase 6: โหลดเนื้อหาแยกวิชาแบบ lazy + เลือกคำถามตามหัวข้อ/ระดับ/จำนวน (seeded)
- [x] Phase 6: โหมดฝึก (ทีละข้อ, คะแนนปัจจุบัน, ข้าม, คำใบ้, ผลท้ายชุด)
- [x] Phase 6: ข้อสอบจำลอง (สุ่ม, จับเวลา 15/30/45/ไม่จำกัด, ภาพรวมข้อ, ทำเครื่องหมาย, ยืนยันส่ง, หมดเวลาส่งอัตโนมัติ, ทำต่อได้, เตือนก่อนปิดแท็บ)
- [x] Phase 6: หน้าผลคะแนน (คะแนน/%, ถูก/ผิด/ไม่ตอบ/ตรวจเอง, เวลา, รายหัวข้อ, หัวข้อแนะนำ, เฉลยรายข้อ)
- [x] Phase 6: ทบทวนข้อผิด (ตอบถูกแล้วหายจากรายการ), หน้าสรุปบทเรียน (block renderer + mini quiz)

## รอเจ้าของ
- [x] อนุมัติคำถามจากชีทสรุป 6 ข้อ (R-COV-02 ใน `docs/CONTENT_REVIEW.md`)
- [x] อนุมัติคำถามเพิ่มเพื่อให้ครอบคลุมชีท 7 ข้อ (R-COV-01 ใน `docs/CONTENT_REVIEW.md`, รายการใน `docs/COVERAGE.md`) → เปลี่ยน `publication` เป็น `approved`
- [x] อนุมัติ Phase 6 และเริ่ม Phase 7

- [x] Phase 7 วิทย์: คำถาม 80 ข้อ (6 หัวข้อ, 8 ชนิด) + บทเรียน 2 บท จาก SRC-SC-KEY — ตรวจกับเฉลยแล้ว 76 ข้อ, รอตัดสิน 4 ข้อ (R-SC-05, 09, 10 + ลำดับการเกิดลมที่แต่งใหม่)
- [x] Phase 7: interactive `air-composition-chart` (ตาราง 100 ช่อง สัดส่วนจริง ตาม R-SC-02) และ `wind-formation-diagram` (มีลูกศรบอกทิศ ตาม R-SC-03); validator ตรวจชื่อ widget
- [x] Phase 7 อังกฤษ: คำถาม 177 ข้อ (8 หัวข้อ) + บทเรียน 2 บท จาก SRC-EN-KEY/SRC-EN-SUM — แก้ตาม R-EN-01 ถึง 10 แล้ว; Articles/No articles 25 ข้อแต่งใหม่ (R-EN-11) รอตรวจ
- [x] Phase 7 สังคม: คำถาม 60 ข้อ (7 หัวข้อ) + บทเรียน 3 บท จาก SRC-SO-KEY/SRC-SO-SUM — ตรวจกับเฉลยแล้วทุกข้อ รอเจ้าของอนุมัติ (R-SO-03, R-SO-04)
- [x] Phase 7: unit test ตรวจว่าเฉลยทุกข้อของเนื้อหาจริงได้คะแนนเต็ม และคำตอบอยู่ใน word bank
- [x] Phase 7: `npm run content:review -- <วิชา>` → `docs/review/<วิชา>.md` (ใบตรวจเนื้อหาให้เจ้าของ), `npm run build:review` → `dist-review/` (พรีวิวรวม draft ใช้ตรวจเท่านั้น ห้าม deploy)

## ถัดไป (Phase 7 — เนื้อหา)
- [x] เจ้าของอนุมัติวิทย์ 80 ข้อ + อังกฤษ 177 ข้อ และข้อเสนอ R-SC-05–13, R-EN-11–13 ทั้งหมด (2026-12-10) → `verified` + `approved`
- [x] เจ้าของอนุมัติสังคม 60 ข้อ + R-SO-03, R-SO-04 (2026-12-10)
- [x] Phase 7 ประวัติ: คำถาม 68 ข้อ (7 หัวข้อ) + บทเรียน 2 บท จาก SRC-HI-KEY — ตรวจกับเฉลยแล้วทุกข้อ ใช้ R-HI-01..04 รวมข้อซ้ำ รอเจ้าของอนุมัติ
- [x] เจ้าของอนุมัติประวัติ 68 ข้อ + บทเรียน 2 บท (2026-12-10)
- [x] Phase 7 สุขศึกษา: คำถาม 64 ข้อ (7 หัวข้อ) + บทเรียน 2 บท จาก SRC-HE-KEY/SUM/NOTE — เขียนใหม่ตาม P-03, ไม่ใช้กิจกรรมสำรวจส่วนตัว (P-06), ใช้ R-HE-01..03 รอเจ้าของอนุมัติ (R-HE-04)
- [x] เจ้าของอนุมัติสุขศึกษา 64 ข้อ + บทเรียน 2 บท + R-HE-04 (2026-12-10)
- [x] Phase 7 จีน: คำถาม 97 ข้อ (6 หัวข้อ) + บทเรียน 3 บท จาก SRC-CN-KEY — ร่างคำแปลมาตรฐานใหม่ (R-CN-04), ลำดับขีด 水 มาตรฐาน (R-CN-03), ไม่ใช้ชื่อโรงเรียน/นักเรียน (P-04) รอเจ้าของอนุมัติ (R-CN-06..08)
- [x] เจ้าของอนุมัติจีน 97 ข้อ + บทเรียน 3 บท + R-CN-06..08 (2026-12-10)
- [x] Phase 7 ไทย: คำถาม 143 ข้อ (11 หัวข้อ) + บทเรียน 3 บท จาก SRC-TH-WB/SUM — หลักภาษาตรวจตามหลักและสรุปบทเรียน · บทอ่าน 16 ข้อเป็น needs_review · ข้อที่ต้องใช้เนื้อเรื่องในหนังสือยังไม่ทำ (R-TH-07) รอเจ้าของอนุมัติ (R-TH-07..11)
- [x] เจ้าของอนุมัติไทย 143 ข้อ + บทเรียน 3 บท + R-TH-07..11 (2026-12-10)
- [x] รายงานจบ Phase 7 (2026-12-10)
- [x] เจ้าของอนุมัติจบ Phase 7 และเริ่ม Phase 8 (2026-12-10)
- [x] Phase 8: บันทึกความก้าวหน้าลง IndexedDB (snapshot ต่อ profile, debounce 300 ms + flush ตอนซ่อนหน้า), fallback หน่วยความจำ + คำเตือน
- [x] Phase 8: หลายผู้เรียน (ชื่อเล่น + ตัวการ์ตูน), สลับ/ลบ/ล้าง พร้อมยืนยัน
- [x] Phase 8: หน้าความก้าวหน้า (ล่าสุด/ดีที่สุด/ประวัติ/ความแม่นยำรายหัวข้อ/ข้อผิด/บทเรียนที่อ่านจบ/หัวข้อแนะนำ), ดาว + เหรียญ, ปุ่ม "เรียนจบแล้ว", การ์ด "เรียนต่อ" หน้าแรก, แถบความคืบหน้าในการ์ดวิชา
- [x] Phase 8: สำรอง/นำเข้า JSON (Zod, ≤ 5 MB, ปฏิเสธ `__proto__`, แสดงสรุป + ยืนยัน, rollback), ขนาดตัวอักษร 3 ระดับ
- [x] Phase 8: PWA — manifest + ไอคอน, service worker (precache 1.7 MB), ใช้งานออฟไลน์, แถบอัปเดตที่ไม่แสดงในหน้าข้อสอบ, หน้า `/offline`
- [x] Phase 8: unit test 773 ข้อ, E2E 180 ข้อ (ผ่าน 177, ข้าม 3)
- [x] เจ้าของอนุมัติจบ Phase 8 และเริ่ม Phase 9 (2026-12-10)
- [x] Phase 9: ฟอนต์จีน subset ไฟล์เดียว 28 KB (เดิม 5.7 MB) + test ตรวจว่าครอบคลุมอักษรในเนื้อหา · dist 7.9 MB → 2.3 MB
- [x] Phase 9: `npm run content:audit` + `docs/QA_REPORT.md` (ต้องแก้ 0 · ข้อสังเกต 20 → R-QA-01..03 ใน CONTENT_REVIEW) · เพิ่มใน CI
- [x] Phase 9: ตรวจ license (MIT/ISC/OFL), `/third-party-notices.txt`, `robots.txt`, ป้องกัน session ค้างสถานะหยุดบันทึกเมื่อการจัดการโปรไฟล์ล้มเหลว
- [x] Phase 9: อักษรจีนในหัวข้อภาษาไทยมี `lang="zh"`, axe เพิ่มเป็น 14 หน้า, ทดสอบจอ 320 px และ iPad แนวตั้ง, Lighthouse mobile ผ่านเกณฑ์
- [x] เจ้าของอนุมัติจบ Phase 9 และ R-QA-01..03 (2026-12-10)
- [x] R-QA-01: เขียนตัวลวงใหม่ 20 ข้อ (เฉลยเดิม) · R-QA-02: แยกคำใบ้คำอ่าน 8 ข้อ · audit ข้อสังเกตเหลือ 0
- [x] Phase 10: PR template, เอกสาร workflow PR/CI (DEPLOYMENT §2.1) — repo เป็น public แล้ว; branch protection เจ้าของตั้งเองตามขั้นตอนใน DEPLOYMENT §2.1 (Claude ไม่มีสิทธิ์เขียนการตั้งค่า repo)
- [x] Phase 10: เปิด PR `claude/awesome-sagan-674dj4` → `develop`
- [x] Phase 11: เช็กลิสต์ UAT บนเครื่องจริง (`docs/UAT.md`)
- [x] Phase 11: เปลี่ยน hosting เป็น GitHub Pages ตามที่เจ้าของเลือก — base path `/smart-kids-learning/`, CSP `<meta>`, `404.html`, workflow `pages.yml`, E2E จำลอง GitHub Pages
- [x] Phase 11 (เจ้าของ): merge PR #1 และ PR #2 เข้า `develop` · เปิด GitHub Pages แล้ว (https://napasorn-kl.github.io/smart-kids-learning/)
- [ ] (ไม่บังคับ) ตั้ง branch protection (DEPLOYMENT §2.1)
- [ ] หลัง UAT ผ่าน: เปลี่ยน `pages.yml` ให้ deploy จาก `main` + PR `develop` → `main`
- [x] Phase 11: ภาพประกอบบทเรียน 18 ภาพ (SVG วาดใหม่) ใน 14 บทเรียน ครบ 7 วิชา — รอเจ้าของดูใน UAT (CONTENT_REVIEW §H)
- [ ] Phase 11 (เจ้าของ): ทดสอบตาม `docs/UAT.md` บน iPad/iPhone แล้วส่งผลกลับ → Claude แก้ข้อ FAIL
- [x] Phase 11 (เจ้าของขอ): ปรับ UX/UI ให้เด็กใช้ง่าย — หน้าแรกการ์ดวิชาใหญ่ + ดาว, หน้าวิชาเป็นเส้นทาง 3 ขั้น (อ่านสรุป → ฝึก → ข้อสอบจำลอง) + ปุ่ม "ทบทวนวันนี้", หน้าเลือกแบบฝึกเป็นการ์ดใหญ่ (ทบทวนวันนี้ / อุ่นเครื่อง / ฝึกปกติ / ท้าทาย / เลือกเอง), ตัวเลือก ก ข ค ง, เติมคำแบบแตะคำ, ผลคะแนนมีดาว 1–3 ดวงและปุ่มทำต่ออยู่ด้านบน, ส่วนของผู้ปกครอง (ขอบเขตที่สอบ/แชร์) พับเก็บ
- [x] Phase 11: "ทบทวนวันนี้" — ข้อที่เคยผิดมาก่อน (ไม่เกินครึ่งชุด) + ข้อใหม่ เรียงง่าย → ยาก (`smartSelect`, ไม่เปลี่ยนรูปแบบข้อมูลที่บันทึก)
- [x] Phase 11: ภาพประกอบในคำตอบ 64 ภาพ (ไอคอน SVG วาดใหม่) ใน 30 ข้อ: จีน 23 · สุขศึกษา 2 · วิทย์ 2 · สังคม 2 · อังกฤษ 1 — รอเจ้าของดูใน UAT (CONTENT_REVIEW R-IMG-08..12)
- [ ] ค้าง: ข้อบทอ่านภาษาไทยที่ต้องใช้เนื้อเรื่อง (R-TH-07)
- [ ] ⚠️ ต้องแนบไฟล์ PDF ต้นฉบับอีกครั้งถ้าเป็น session ใหม่

## งานค้าง/ข้อสังเกต
- WebKit (Safari) ไม่มีใน container นี้ → E2E รันเฉพาะ Chromium (จำลองโทรศัพท์/แท็บเล็ต); ต้องทดสอบ iPad/iPhone จริงใน UAT
- ข้อมูลอยู่ในเบราว์เซอร์เครื่องเดียว — ล้างข้อมูลเบราว์เซอร์ = หาย → แนะนำผู้ปกครองกด "สำรองข้อมูล"
- ฟอนต์จีน: เพิ่มอักษรจีนใหม่ต้องรัน `scripts/subset-zh-font.py` (ต้องใช้ Python + fonttools บนเครื่องผู้ดูแล) — test จะเตือนถ้าลืม
- `npm audit`: 4 moderate ใน dev dependency (workbox-build → glob/minimatch) ไม่อยู่ในไฟล์ที่ ship (`npm audit --omit=dev` = 0)
- การทดสอบ "แถบอัปเดตไม่แสดงในหน้าข้อสอบ" เป็น unit test (จำลองสถานะมีเวอร์ชันใหม่) — การอัปเดตจริงระหว่าง 2 build ยังไม่ได้ทดสอบแบบ E2E
- กราฟรายหัวข้อใช้แถบ CSS แทน Recharts (เบากว่า, อ่านด้วย screen reader ได้)

## หมายเหตุสำหรับ session ถัดไป
- ไฟล์ PDF อยู่ใน uploads ของ session เท่านั้น — ถ้า session ใหม่ต้องแนบไฟล์อีกครั้ง
- ห้าม commit PDF หรือข้อมูลระบุตัวตนนักเรียน (`.gitignore` กัน `*.pdf` ไว้แล้ว)
