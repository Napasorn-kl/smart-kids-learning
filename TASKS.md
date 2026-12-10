# TASKS — Smart Kids Learning

> อัปเดตทุกครั้งที่จบงาน · ปรับปรุงล่าสุด 2026-12-10 (จบ Phase 3)
> Branch ทำงาน: `claude/awesome-sagan-674dj4` · `main` = Production · `develop` = UAT

## สถานะเฟส

| เฟส | งาน | สถานะ |
|---|---|---|
| 1 | ตรวจความพร้อมต้นฉบับและวิเคราะห์เอกสาร | ✅ เสร็จ |
| 2 | Curriculum map + content inventory + content review | ✅ เสร็จ — เจ้าของยืนยันข้อเสนอทั้งหมดแล้ว |
| 3 | เอกสารสถาปัตยกรรม / ออกแบบ UI / เอกสารโปรเจกต์ | ✅ เสร็จ — ⏸ รออนุมัติก่อนเริ่ม Phase 4 |
| 4 | สร้างแอป React + Vite + CI พื้นฐาน | ⬜ |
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

## รอเจ้าของ
- [ ] อนุมัติสถาปัตยกรรม/การออกแบบ (Phase 3) และเริ่ม Phase 4

## ถัดไป (Phase 4 — สร้างแอปเริ่มต้น)
- [ ] Vite + React + TS 6.0 + Tailwind 4 + ESLint 9 + Prettier, `.nvmrc` = 22
- [ ] โครงสร้างโฟลเดอร์ตาม ARCHITECTURE §3, router + layout + หน้าเปล่าทุก route
- [ ] Design tokens + ฟอนต์ self-host + component พื้นฐาน
- [ ] Zod schema เนื้อหา + `validate:content` + `check:sensitive` + `build-content`
- [ ] `public/_headers`, `public/_redirects`
- [ ] GitHub Actions CI (lint → typecheck → validate → test → build → e2e)
- [ ] ทดสอบ + screenshot มือถือ/แท็บเล็ต
- [ ] Claude Code skill สำหรับงานเพิ่มเนื้อหา (`.claude/skills/`)

## หมายเหตุสำหรับ session ถัดไป
- ไฟล์ PDF อยู่ใน uploads ของ session เท่านั้น — ถ้า session ใหม่ต้องแนบไฟล์อีกครั้ง
- ห้าม commit PDF หรือข้อมูลระบุตัวตนนักเรียน (`.gitignore` กัน `*.pdf` ไว้แล้ว)
