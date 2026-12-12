# Smart Kids Learning

เว็บไซต์ทบทวนบทเรียนและเตรียมสอบแบบโต้ตอบสำหรับเด็กประถม
หลักสูตรแรก: **ป.3 ปีการศึกษา 2569 ภาคเรียนที่ 2 สอบกลางภาค** — 8 วิชา (ไทย คณิต อังกฤษ วิทย์ สังคม ประวัติ สุขศึกษา จีน)

- ไม่ต้องสมัคร ไม่ต้อง login ไม่มีโฆษณา
- ความคืบหน้าบันทึกในเบราว์เซอร์ของอุปกรณ์นั้นเท่านั้น (สำรอง/นำเข้าเป็นไฟล์ได้)
- ติดตั้งเป็นแอป (PWA) และใช้งาน offline ได้

> สถานะ: Phase 10 — เปิด PR เข้า `develop` แล้ว รอเจ้าของ review · 8 วิชา (คณิตศาสตร์รอเจ้าของอนุมัติ) 702 ข้อที่เผยแพร่, บันทึกความก้าวหน้าในเครื่อง, ใช้งานออฟไลน์ได้ (PWA) · ดู `TASKS.md`

## เอกสาร

| เอกสาร | เนื้อหา |
|---|---|
| [`TASKS.md`](TASKS.md) | สถานะงานและเฟส |
| [`PROJECT_REQUIREMENTS.md`](PROJECT_REQUIREMENTS.md) | ข้อกำหนดโปรเจกต์ |
| [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md) | สถาปัตยกรรม เทคโนโลยี storage PWA |
| [`docs/CONTENT_SCHEMA.md`](docs/CONTENT_SCHEMA.md) | โครงสร้างไฟล์เนื้อหาและคำถาม |
| [`docs/DESIGN_SYSTEM.md`](docs/DESIGN_SYSTEM.md) | สี ฟอนต์ component หน้าจอ |
| [`docs/SECURITY.md`](docs/SECURITY.md) | ความปลอดภัยและความเป็นส่วนตัวของเด็ก |
| [`docs/TEST_PLAN.md`](docs/TEST_PLAN.md) | แผนการทดสอบ |
| [`docs/DEPLOYMENT.md`](docs/DEPLOYMENT.md) | GitHub Pages และการติดตั้งบน iPhone/iPad |
| [`docs/CURRICULUM_MAP.md`](docs/CURRICULUM_MAP.md) | แผนที่หลักสูตร |
| [`docs/CONTENT_INVENTORY.md`](docs/CONTENT_INVENTORY.md) | ทะเบียนต้นฉบับ |
| [`docs/CONTENT_REVIEW.md`](docs/CONTENT_REVIEW.md) | ประเด็นเนื้อหาและคำตัดสิน |
| [`CHANGELOG.md`](CHANGELOG.md) | ประวัติการเปลี่ยนแปลง |

## การพัฒนา (เริ่มใช้ได้ตั้งแต่ Phase 4)

ต้องใช้ Node.js 22 LTS (`.nvmrc`)

```bash
npm ci
npm run dev
npm run lint && npm run typecheck && npm run validate:content && npm run test && npm run build && npm run test:e2e
npm run content:review -- science   # ใบตรวจเนื้อหา → docs/review/science.md
npm run build:review                # พรีวิวรวม draft → dist-review/ (ห้าม deploy)
```

ไฟล์ PDF ต้นฉบับเป็นเอกสารส่วนตัว และจะไม่ถูก commit เข้า repository นี้
