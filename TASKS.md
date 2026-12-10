# TASKS — Smart Kids Learning

> อัปเดตทุกครั้งที่จบงาน · ปรับปรุงล่าสุด 2026-12-10
> Branch ทำงาน: `claude/awesome-sagan-674dj4` · `main` = Production · `develop` = UAT

## สถานะเฟส

| เฟส | งาน | สถานะ |
|---|---|---|
| 1 | ตรวจความพร้อมต้นฉบับและวิเคราะห์เอกสาร | ✅ เสร็จ |
| 2 | Curriculum map + content inventory + content review | ✅ เสร็จ — ⏸ รอเจ้าของตัดสินรายการใน `docs/CONTENT_REVIEW.md` |
| 3 | เอกสารสถาปัตยกรรม / ออกแบบ UI / เอกสารโปรเจกต์ | ⬜ |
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

## รอเจ้าของ
- [ ] ตัดสินรายการ 🔴 ใน `docs/CONTENT_REVIEW.md` (P-02, R-HE-01, R-HI-01, R-SO-01, R-TH-05)
- [ ] ยืนยันรายการ 🟡 (หรือตอบ "ยืนยันข้อเสนอทั้งหมด")
- [ ] อนุมัติเริ่ม Phase 3

## ถัดไป (Phase 3)
- [ ] `CLAUDE.md`, `PROJECT_REQUIREMENTS.md`, `ARCHITECTURE.md`, `CONTENT_SCHEMA.md`
- [ ] `DESIGN_SYSTEM.md`, `SECURITY.md`, `TEST_PLAN.md`, `DEPLOYMENT.md`, `CHANGELOG.md`

## หมายเหตุสำหรับ session ถัดไป
- ไฟล์ PDF อยู่ใน uploads ของ session เท่านั้น — ถ้า session ใหม่ต้องแนบไฟล์อีกครั้ง
- ห้าม commit PDF หรือข้อมูลระบุตัวตนนักเรียน (`.gitignore` กัน `*.pdf` ไว้แล้ว)
