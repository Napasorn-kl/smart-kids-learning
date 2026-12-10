# TASKS — Smart Kids Learning

> อัปเดตทุกครั้งที่จบงาน · ปรับปรุงล่าสุด 2026-12-10 (จบ Phase 4)
> Branch ทำงาน: `claude/awesome-sagan-674dj4` · `main` = Production · `develop` = UAT

## สถานะเฟส

| เฟส | งาน | สถานะ |
|---|---|---|
| 1 | ตรวจความพร้อมต้นฉบับและวิเคราะห์เอกสาร | ✅ เสร็จ |
| 2 | Curriculum map + content inventory + content review | ✅ เสร็จ — เจ้าของยืนยันข้อเสนอทั้งหมดแล้ว |
| 3 | เอกสารสถาปัตยกรรม / ออกแบบ UI / เอกสารโปรเจกต์ | ✅ เสร็จ |
| 4 | สร้างแอป React + Vite + CI พื้นฐาน | ✅ เสร็จ — ⏸ รออนุมัติก่อนเริ่ม Phase 5 |
| 5 | Question engine | ⬜ |
| 6 | โหมดเรียน / ฝึก / ข้อสอบจำลอง / ผลคะแนน | ⬜ |
| 7 | ใส่และตรวจเนื้อหา 7 วิชา | ⬜ |
| 8 | Progress (IndexedDB) + PWA | ⬜ |
| 9 | ตรวจคุณภาพ / ความปลอดภัย / เนื้อหา | ⬜ |
| 10 | GitHub CI + Pull Request | ⬜ |
| 11 | UAT preview (Cloudflare Pages) | ⬜ |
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

## รอเจ้าของ
- [ ] อนุมัติ Phase 4 และเริ่ม Phase 5 (question engine)

## ถัดไป (Phase 5 — Question engine)
- [ ] Renderer + ตัวตรวจคำตอบทุกประเภท (mcq, multi_select, true_false, fill_blank, matching, ordering, classification, short_answer, reading)
- [ ] รองรับคีย์บอร์ด/สัมผัส, feedback + คำอธิบาย + hint, ไม่สุ่มลำดับตัวเลือกที่มี "ถูกทุกข้อ"
- [ ] ข้อมูลตัวอย่าง (fixture) สำหรับทดสอบเท่านั้น — ไม่เข้า production
- [ ] Unit test ตัวตรวจคำตอบ + E2E ตอบคำถามแต่ละประเภท

## งานค้าง/ข้อสังเกต
- Noto Sans SC มี ~100 ไฟล์ subset (dist ~7 MB) → ทำ subset เฉพาะตัวอักษรที่ใช้ใน Phase 7/8
- WebKit (Safari) ไม่มีใน container นี้ → E2E รันเฉพาะ Chromium (จำลองโทรศัพท์/แท็บเล็ต); ต้องทดสอบ iPad/iPhone จริงใน UAT
- CI บน GitHub ยังไม่เคยรัน (จะรันเมื่อ push) — ดูผลใน Actions

## หมายเหตุสำหรับ session ถัดไป
- ไฟล์ PDF อยู่ใน uploads ของ session เท่านั้น — ถ้า session ใหม่ต้องแนบไฟล์อีกครั้ง
- ห้าม commit PDF หรือข้อมูลระบุตัวตนนักเรียน (`.gitignore` กัน `*.pdf` ไว้แล้ว)
