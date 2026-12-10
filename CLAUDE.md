# CLAUDE.md — Smart Kids Learning

เว็บแอป PWA ทบทวนบทเรียน ป.3 (7 วิชา) — static SPA, ไม่มี backend/login, progress อยู่ใน IndexedDB

## เริ่มทุก session
1. อ่าน `TASKS.md` (สถานะเฟส + งานถัดไป) ก่อนทำอะไร
2. อ่านเอกสารที่เกี่ยวกับงาน: `PROJECT_REQUIREMENTS.md`, `docs/ARCHITECTURE.md`, `docs/CONTENT_SCHEMA.md`, `docs/DESIGN_SYSTEM.md`, `docs/SECURITY.md`, `docs/TEST_PLAN.md`, `docs/DEPLOYMENT.md`
3. งานเนื้อหา: `docs/CURRICULUM_MAP.md`, `docs/CONTENT_INVENTORY.md`, `docs/CONTENT_REVIEW.md` (คำตัดสินของเจ้าของ)

## กฎที่ห้ามละเมิด
- สื่อสารกับเจ้าของเป็นภาษาไทย
- **ห้าม commit PDF ต้นฉบับ หรือข้อมูลระบุตัวนักเรียน/โรงเรียน** (ต้นฉบับอยู่ใน uploads ของ session เท่านั้น)
- ไม่แต่งเนื้อหาที่ไม่มีในต้นฉบับเป็น "ข้อสอบจริง"; คำถามใหม่ต้อง `origin: generated` และผ่านการตรวจ
- ไม่แก้เฉลยที่ขัดแย้งแบบเงียบ → บันทึกใน `docs/CONTENT_REVIEW.md`
- คำถามที่ไม่ `verified`+`approved` ห้ามเข้า production build
- ไม่ force push · ไม่ merge `main` โดยไม่ได้รับอนุมัติ · ทำงานบน branch ของ session / `feature/*` / `fix/*`
- Conventional Commits · commit `package-lock.json`
- ไม่เพิ่มบริการภายนอก/analytics/บริการเสียเงิน
- รายงานผลทดสอบตามจริง (PASS / FAIL / NOT RUN)
- หยุดรออนุมัติที่จบแต่ละเฟสหลัก และอัปเดต `TASKS.md` + `CHANGELOG.md`

## คำสั่ง
`npm ci` · `npm run dev` · `npm run lint` · `npm run typecheck` · `npm run validate:content` · `npm run check:sensitive` · `npm run test` · `npm run build` · `npm run test:e2e`
