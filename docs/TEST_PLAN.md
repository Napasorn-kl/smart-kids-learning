# TEST_PLAN — Smart Kids Learning

> รายงานผลเป็น **PASS / FAIL / NOT RUN** ตามที่รันจริงเท่านั้น

## 1. คำสั่ง (CI ต้องผ่านตามลำดับ)

| คำสั่ง | เครื่องมือ | ครอบคลุม |
|---|---|---|
| `npm ci` | npm | ติดตั้งตาม lockfile |
| `npm run lint` | ESLint 9 + Prettier check | style, hooks, jsx-a11y, ห้าม dangerouslySetInnerHTML |
| `npm run typecheck` | `tsc -b --noEmit` | type ทั้งโปรเจกต์ |
| `npm run validate:content` | tsx + Zod | schema + กฎเนื้อหา (CONTENT_SCHEMA §6) |
| `npm run content:audit` | tsx | ตรวจคุณภาพเนื้อหาที่เผยแพร่ (ข้อซ้ำ ตัวเลือกซ้ำ ไม่มีคำอธิบาย = fail; ความยาวคำตอบ/หัวข้อที่มีข้อน้อย = ข้อสังเกต) → `docs/QA_REPORT.md` |
| `npm run check:sensitive` | script | PDF / ข้อมูลส่วนตัว / secrets |
| `npm run test` | Vitest + RTL + fake-indexeddb | unit + component |
| `npm run build` | Vite | production build + content filter |
| `npm run audit:layout` | tsx + Playwright (ต้องเปิด `npm run dev` ก่อน; ไม่อยู่ใน CI) | ทุกหน้า ทุกบทเรียน และ**ทุกคำถามที่เผยแพร่** (หน้า `/dev/all/:subject` มีเฉพาะ dev server) ที่ความกว้าง 320–1366 px × ขนาดตัวอักษร ปกติ/ใหญ่/ใหญ่มาก: กล่องล้นกรอบ/จอ ข้อความถูกตัด คำอังกฤษขาดกลางคำ ภาพไม่พอดีจอ |
| `npm run test:e2e` | Playwright (Chromium จำลองโทรศัพท์/แท็บเล็ต/เดสก์ท็อป; WebKit ใน UAT) + axe | build `dist-playground` แล้วทดสอบบน `vite preview` (production :4173, playground :4174) |

## 2. Unit tests (Vitest)

| พื้นที่ | กรณีทดสอบหลัก |
|---|---|
| Grading | ทุกชนิดคำถาม: ถูก/ผิด/ว่าง, acceptedAnswers, normalize ไทย (NFC, ช่องว่าง, สระลอย), อังกฤษไม่สนตัวพิมพ์, matching/ordering/classification ถูกทั้งหมดเท่านั้น, short_answer = manual |
| Scoring | รวมคะแนน, ไม่นับ manual, ไม่นับซ้ำเมื่อกดตรวจหลายครั้ง, เปอร์เซ็นต์, ผลรายหัวข้อ |
| Randomization | seed เดิม → ลำดับเดิม, ไม่มีข้อซ้ำ, สุ่มตัวเลือกแต่เฉลยยังถูก |
| Exam engine | timer หมดเวลา → ส่งอัตโนมัติ, mark for review, unanswered, resume จาก storage |
| Storage | CRUD ทุก store, migration v1→v2 (mock), profile delete ลบข้อมูลที่เกี่ยวข้องทั้งหมด |
| Import/Export | round-trip, ไฟล์เสีย, เกินขนาด, key แปลก, `__proto__`, version ไม่รองรับ |
| Content | schema ตัวอย่างถูก/ผิด, build-content ตัด draft ออก |
| Gamification | ดาวแยกจากคะแนน, badge ไม่ซ้ำ |

## 3. Component tests (RTL)
Renderer ทุกชนิดคำถาม (คีย์บอร์ด + แตะ), FeedbackPanel, ExamNavigator, ConfirmDialog, EmptyState, ShareButton fallback

## 4. E2E (Playwright)

| Spec | สิ่งที่ตรวจ |
|---|---|
| `navigation.spec` | ทุก route เปิดตรงและ refresh ได้ (deep link), 404 |
| `subjects.spec` | 7 วิชาแสดงครบ ฟอนต์ไทย/อังกฤษ/จีนแสดงถูก (ไม่มี tofu) |
| `practice.spec` | เลือกวิชา/หัวข้อ/ระดับ/จำนวน → ตอบ → hint → ตรวจ → คะแนนไม่ซ้ำ → สรุป |
| `exam.spec` | สุ่ม, timer, ข้ามไป-กลับ, mark, ไม่มีเฉลยก่อนส่ง, ยืนยันส่ง, ผลลัพธ์ |
| `exam-recovery.spec` | reload/ปิดแท็บกลางสอบ → resume ได้ คำตอบครบ |
| `review.spec` | ข้อผิดถูกบันทึก กรอง ทำซ้ำ แก้ถูกแล้วหายจากรายการ |
| `progress.spec` | dashboard แสดงค่าจริง, export → reset → import คืนค่า |
| `profiles.spec` | สร้าง/สลับ/ลบ profile (มี confirm) |
| `offline.spec` | ติดตั้ง SW → offline → เปิดบทเรียน/ฝึก/ให้คะแนนได้ |
| `pwa-update.spec` | มีเวอร์ชันใหม่ระหว่างสอบ → ไม่ reload |

> Phase 8: กรณี exam-recovery / progress / profiles / offline รวมอยู่ใน `tests/e2e/progress.spec.ts`; pwa-update ทดสอบด้วย unit test `tests/unit/app-status.test.tsx` (จำลองสถานะมีเวอร์ชันใหม่) — การอัปเดตจริงข้าม 2 build ยังไม่มี E2E · storage/migration/backup/provider อยู่ใน `tests/unit/storage.test.tsx` (fake-indexeddb)
| `a11y.spec` | axe ทุกหน้าหลัก: 0 violations ระดับ serious/critical; keyboard-only flow |
| `responsive.spec` | iPhone 15, Pixel 8, iPad (แนวตั้ง/นอน), desktop — ไม่มี horizontal scroll, touch target ≥ 48 px |
| `security.spec` | ไม่มี CSP violation, ไม่มี request ไปโดเมนอื่น |

Screenshot สำหรับ review บนมือถือ: เก็บใน `test-results/screenshots/` (ไม่ commit) และแนบในรายงาน phase

หมายเหตุ cloud session: Chromium ติดตั้งไว้แล้ว (Playwright 1.63) — ถ้าโปรเจกต์ pin เวอร์ชันอื่น ให้ใช้ `executablePath: '/opt/pw-browsers/chromium'` ใน config เฉพาะ local (ผ่าน env `PW_CHROMIUM_PATH`) ส่วน CI ใช้ `npx playwright install --with-deps chromium webkit`

## 5. Content QA (คน)
- เจ้าของตรวจคำถามทีละวิชาใน preview build ที่แสดง draft (โหมด `npm run dev:review` — **ไม่ deploy**)
- Checklist ต่อข้อ: ถูกต้องตามต้นฉบับ, เฉลยเดียว, ภาษาเหมาะกับ ป.3, explanation/hint มี, ไม่มีข้อมูลส่วนตัว

## 6. Definition of passing
- CI เขียวทุก job บน PR
- ไม่มี axe violation serious/critical
- Lighthouse (manual, mobile): Performance ≥ 85, Accessibility ≥ 95, Best Practices ≥ 95, PWA installable

## 7. ผลตรวจ Phase 9 (2026-12-10, เครื่อง cloud, Chromium)

| รายการ | ผล |
|---|---|
| Lighthouse mobile `/` | Performance 93 · Accessibility 100 · Best Practices 100 · SEO 100 |
| Lighthouse mobile `/learn/chinese/chinese.l12`, `/practice/thai/all`, `/progress` | Performance 93–95 · Accessibility 100 · Best Practices 100 · (SEO 91 ก่อนเพิ่ม robots.txt) |
| axe (serious/critical) | 0 บน 14 หน้า × 3 อุปกรณ์ + หน้าที่มีข้อมูล (progress, settings) |
| ไม่มี horizontal scroll | 320×640, 768×1024, Pixel 7, 1024×768, 1366×900 |
| WebKit / iPad / iPhone จริง | **NOT RUN** — ไม่มีใน container ต้องทดสอบใน UAT ([UAT.md](UAT.md)) |
| Screen reader จริง (VoiceOver/TalkBack) | **NOT RUN** — ทดสอบใน UAT |
