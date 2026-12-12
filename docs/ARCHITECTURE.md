# ARCHITECTURE — Smart Kids Learning

> สถานะ: Phase 3 (ร่างเพื่ออนุมัติ) · 2026-12-10

## 1. ภาพรวม

เว็บแอปแบบ **static SPA + PWA** ไม่มี backend ไม่มี login
เนื้อหา (JSON) ถูกตรวจและรวมเข้าไปตอน build ส่วนความคืบหน้าของเด็กเก็บใน IndexedDB บนเครื่องเท่านั้น

```
 ┌──────────────────────────── GitHub (source of truth) ────────────────────────────┐
 │ content/**.json ──► scripts/validate-content.ts (Zod) ──► scripts/build-content.ts │
 │                                                              │ (เฉพาะ approved)   │
 │ src/** (React) ─────────────────────────────► vite build ◄───┘                     │
 └──────────────────────────────────────────────────┬───────────────────────────────┘
                                                    ▼ dist/ (HTML/JS/CSS/JSON/fonts/SW)
                                         GitHub Pages /smart-kids-learning/ (HTTPS, CSP <meta>, 404.html)
                                                    ▼
 ┌──────────────────────────── เบราว์เซอร์ของผู้ใช้ ──────────────────────────────────┐
 │ React UI ──► Question Engine (pure TS) ──► Scoring                                 │
 │    │                                                                               │
 │    └──► Storage layer (idb) ──► IndexedDB  [profiles, attempts, progress, prefs]   │
 │ Service Worker (Workbox): precache app shell + content → ใช้งาน offline ได้         │
 │ Web Speech API (on-device TTS) สำหรับจีน/อังกฤษ — ไม่ส่งข้อมูลออก                     │
 └────────────────────────────────────────────────────────────────────────────────────┘
```

ไม่มีการส่งข้อมูลของเด็กออกจากเครื่อง ไม่มี analytics ไม่มีการเรียก API ภายนอกตอน runtime

## 2. Technology stack (ตรวจเวอร์ชันจาก npm เมื่อ 2026-12-10)

| ด้าน | เลือกใช้ | เวอร์ชันเป้าหมาย | เหตุผล / หมายเหตุ |
|---|---|---|---|
| Runtime | Node.js LTS | **22.x** (`.nvmrc` = 22) | ตรงกับ cloud session (22.23) ทุกแพ็กเกจรองรับ วางแผนย้ายไป 24 LTS ก่อน 22 หมดอายุ (เม.ย. 2027) |
| UI | React | 19.x | |
| Build | Vite + @vitejs/plugin-react | 8.x / 6.x | |
| ภาษา | TypeScript | **6.0.x** | ไม่ใช้ 7.x เพราะ typescript-eslint ยังรองรับแค่ <6.1 |
| Styling | Tailwind CSS (+ @tailwindcss/vite) | 4.x | design tokens ผ่าน CSS variables |
| Components | Radix UI primitives + shadcn/ui pattern (copy-in) | ล่าสุด | accessible, ไม่ผูกกับ library หนัก |
| Animation | Motion | 15.x | ปิดเมื่อ `prefers-reduced-motion` |
| Icons | lucide-react | 1.x | ISC license |
| Routing | React Router | 8.x | ใช้ library mode (`createBrowserRouter`) |
| Charts | Recharts | 3.x | กราฟความคืบหน้า + แผนภูมิอากาศ |
| Validation | Zod | 4.x | schema ของเนื้อหา + การ import progress |
| Storage | idb | 8.x | wrapper บาง ๆ บน IndexedDB |
| PWA | vite-plugin-pwa (Workbox) | 2.x | `registerType: 'prompt'` |
| Unit test | Vitest + React Testing Library + fake-indexeddb | 5.x / 16.x / 6.x | |
| E2E | Playwright + @axe-core/playwright | 1.6x | |
| Lint/format | **ESLint 9.x** + typescript-eslint + react-hooks + jsx-a11y, Prettier 3 | | ไม่ใช้ ESLint 10 เพราะ jsx-a11y ยังไม่รองรับ |
| CI | GitHub Actions | | |
| Hosting | GitHub Pages (ฟรี, public repo) ผ่าน GitHub Actions | | เปลี่ยนจาก Cloudflare Pages ตามที่เจ้าของเลือก (Phase 11) — ดู DEPLOYMENT.md |

เวอร์ชันจริงจะถูก pin ใน `package-lock.json` (commit เสมอ)

## 3. โครงสร้างโฟลเดอร์

```
smart-kids-learning/
├─ .github/workflows/ci.yml          # lint → typecheck → validate:content → test → build → e2e
├─ content/
│  ├─ curricula/p3-2569-t2-midterm.json      # metadata หลักสูตร + รายชื่อวิชา
│  ├─ subjects/<subjectId>.json              # วิชา บท หัวข้อ (ตาม CURRICULUM_MAP)
│  ├─ lessons/<subjectId>/<lessonId>.json    # สรุปบทเรียน (block-based)
│  ├─ questions/<subjectId>/<topicId>.json   # คลังคำถาม
│  └─ flashcards/<subjectId>.json
├─ public/  icons/ illustrations/ _headers _redirects   (ฟอนต์ไทย/ละติน bundle ผ่าน @fontsource → dist/assets, ไม่ inline เป็น data: เพราะ CSP · ฟอนต์จีน = `src/assets/fonts/noto-sans-sc-subset.woff2` สร้างด้วย `scripts/subset-zh-font.py`)
├─ scripts/
│  ├─ validate-content.ts      # Zod + กฎเชิงตรรกะ (ID ซ้ำ, เฉลยอยู่ในตัวเลือก ฯลฯ)
│  ├─ build-content.ts         # กรองเฉพาะ publication=approved|published → src/generated/
│  └─ check-sensitive.ts       # กัน PDF / ข้อมูลส่วนตัว / secrets
├─ src/
│  ├─ app/            # App, providers, error boundary
│  ├─ routes/         # router definition
│  ├─ pages/          # Home, Subjects, Subject, Learn, Practice, Exam, Results, Review, Progress, Settings
│  ├─ features/
│  │  ├─ question-engine/   # renderers + grading (pure)
│  │  ├─ practice/  exam/  review/  lessons/  flashcards/  progress/  gamification/  profiles/
│  │  └─ interactives/      # air-chart, wind-animation, nutrition-flag, timeline, tooth-match …
│  ├─ components/ui/  # Button, Card, Dialog, ProgressBar … (Radix + Tailwind)
│  ├─ hooks/  lib/  schemas/  storage/  types/  styles/
│  └─ generated/      # (gitignored) content ที่ผ่าน build-content
├─ tests/  unit/  e2e/  fixtures/
├─ docs/   *.md
├─ CLAUDE.md  README.md  PROJECT_REQUIREMENTS.md  TASKS.md  CHANGELOG.md
└─ package.json  package-lock.json  .nvmrc  .gitignore
```

## 4. Content pipeline

1. ผู้เขียนเนื้อหา (Claude + เจ้าของ) แก้ไฟล์ใน `content/`
2. `npm run validate:content` → ตรวจทุกไฟล์ (รวม draft) ล้มเหลวถ้าผิด schema หรือผิดกฎ
3. `prebuild` → `build-content.ts` สร้าง bundle ต่อวิชา **เฉพาะคำถามที่ `verification=verified` และ `publication ∈ {approved, published}`**
   คำถาม draft/needs_review **ไม่ถูกรวมใน production build เลย** (ไม่ใช่แค่ซ่อน)
4. แต่ละวิชาเป็นไฟล์ JSON แยก โหลดแบบ lazy (`import()`) → bundle เริ่มต้นเล็ก และ Service Worker precache ได้
5. ตรวจเนื้อหาก่อนอนุมัติ: `npm run content:review -- <วิชา>` สร้าง `docs/review/<วิชา>.md` (โจทย์ + เฉลย + ที่มา + สถานะ) และ `npm run build:review` สร้าง `dist-review/` ที่รวม draft ไว้พรีวิวในเครื่อง (เรียก `build-content --drafts` แล้วสร้าง `src/generated` แบบ production คืนทันที) — **ห้าม deploy `dist-review`**
6. รองรับหลายหลักสูตร: path `content/curricula/<curriculumId>.json` + ทุก entity มี `curriculumId` → เพิ่มชั้น/เทอมใหม่ได้โดยไม่แก้ engine

## 5. Question engine

แยกเป็น 3 ชั้น เพื่อให้ทดสอบได้โดยไม่ต้องมี UI

| ชั้น | หน้าที่ | ไฟล์ |
|---|---|---|
| Model | type ของคำถามแต่ละชนิด (discriminated union บน `type`) + response/result | `src/schemas/content.ts`, `features/question-engine/types.ts` |
| Grading (pure) | `grade(question, response) → { status: correct \| incorrect \| partial \| manual \| unanswered, score, maxScore, parts?, sub? }`, `isAnswered`, `normalizeAnswer`, `correctAnswerText` | `features/question-engine/grading/*.ts` |
| Order | `displayOrder(q, seed)` (สุ่มตัวเลือก/คอลัมน์ขวา/ชิ้นงานแบบ seeded; ไม่สุ่มเมื่อมี "ถูกทุกข้อ", "ข้อ ก และ ข" หรือ tag `keep-order`; ordering ไม่เริ่มที่ลำดับถูก), `initialResponse` | `features/question-engine/order.ts` |
| Renderer | `QuestionView` (stateless: `question`, `response`, `onChange`, `seed`, `locked`, `result`) — ไม่ส่ง `result` ระหว่างสอบ = ไม่เฉลย | `features/question-engine/QuestionView.tsx`, `renderers/*.tsx` |
| Player | `QuestionPlayer` โหมดฝึก: ตอบ → คำใบ้ → ตรวจ (ล็อก, เรียก `onChecked` ครั้งเดียว) → feedback + คำอธิบาย | `features/question-engine/QuestionPlayer.tsx` |

การโต้ตอบ (ไม่ต้องลาก ใช้ได้ทั้งสัมผัส เมาส์ คีย์บอร์ด และ screen reader):
matching = แตะซ้ายแล้วแตะขวา · ordering = ปุ่ม ↑/↓ · classification = ปุ่มเลือกหมวดต่อชิ้น · fill_blank = ช่องพิมพ์ หรือ dropdown เมื่อมี `wordBank`

Playground `/dev/questions` (ข้อมูลตัวอย่าง `src/dev/fixtures.ts`) มีเฉพาะ `vite build --mode playground` → `dist-playground/` สำหรับ E2E เท่านั้น; CI ตรวจว่าไม่มีใน `dist/`

ชนิดที่รองรับ: `mcq`, `multi_select`, `true_false`, `fill_blank`, `matching`, `picture_matching`, `ordering`, `classification` (drag & drop + แตะเลือก), `reading` (passage + คำถามย่อย), `short_answer` (manual/rubric), `flashcard` (ไม่คิดคะแนน)

กฎการให้คะแนน (ค่าเริ่มต้น):
- ข้อปรนัย 1 คะแนน/ข้อ ตรวจอัตโนมัติ
- `fill_blank` เทียบหลัง normalize (trim, ช่องว่างซ้อน, Unicode NFC, ตัวพิมพ์เล็ก-ใหญ่ภาษาอังกฤษ, เครื่องหมายวรรคตอนท้าย) กับ `answer` + `acceptedAnswers`
- `matching`/`ordering`/`classification`: ถูกทั้งหมดได้ 1 คะแนน (ไม่ให้คะแนนบางส่วนเป็นค่าเริ่มต้น เพื่อความเรียบง่ายสำหรับเด็ก) แต่แสดงจำนวนคู่ที่ถูก
- `short_answer`: `manual` — ไม่รวมในคะแนนอัตโนมัติ แสดง model answer + rubric ให้ตรวจเอง
- **ป้องกันคะแนนซ้ำ**: attempt เก็บ `answers[questionId]` ครั้งเดียว ข้อที่ "ตรวจคำตอบ" แล้วถูกล็อก (practice) / คะแนนคำนวณครั้งเดียวตอน submit (exam)

การสุ่ม: seeded PRNG (`mulberry32`) — seed เก็บใน attempt เพื่อให้ resume แล้วลำดับเดิม และทดสอบซ้ำได้

## 6. โหมดการใช้งานและ state

> สถานะปัจจุบัน (Phase 8): state อยู่ใน `features/session` (React context + reducer) — `wrong`, `exams` (รวมข้อสอบค้าง), `attempts` (+ `byTopic`), `lessons`, `stars`, `prefs` — และถูกบันทึกลง IndexedDB ต่อ profile (§7)
> โค้ด: `features/content` (โหลด bundle, เลือกข้อ), `features/practice`, `features/exam` (create/submit pure), `features/results` (summarize pure + ResultsView), `features/lessons`

| โหมด | พฤติกรรม | การเก็บ |
|---|---|---|
| Learn | อ่านสรุป บัตรคำ mini-quiz, ปุ่ม "เรียนจบแล้ว" | `lessons` (+1 ดาว ครั้งเดียว) |
| Practice | ทีละข้อ, hint, ตรวจทันที, เฉลย+คำอธิบาย | `attempts` (kind=practice, byTopic), `wrong` |
| Exam | สุ่ม, จับเวลา (ไม่บังคับ), ข้าม/ทำเครื่องหมาย, ไม่เฉลยจนกว่าจะส่ง, resume | `exams[subjectId]` ระหว่างทำ → `attempts` (kind=exam) เมื่อส่ง |
| Review | ข้อที่ผิด กรองวิชา/หัวข้อ ทำซ้ำ | `wrong` |

State management: React context + reducer (`SessionProvider`), profile API ผ่าน `useProfiles()` (ไม่ใช้ Redux)
ทุกการเปลี่ยนแปลงเขียนลง IndexedDB แบบ debounce 300 ms (`SAVE_DELAY_MS`) และ flush ทันทีเมื่อ `pagehide` / `visibilitychange → hidden` → ปิดแท็บ/สลับแอปแล้วกลับมาทำข้อสอบต่อได้
หน้าเว็บ render หลังอ่าน snapshot ของ profile ที่ใช้อยู่เสร็จ (ไม่มีการเขียนทับข้อมูลเดิมด้วย state ว่าง)

## 7. Storage (IndexedDB) — DB `skl`, version 1

โค้ด: `src/storage/db.ts` (stores + migration), `src/storage/backup.ts` (export/normalize), `src/storage/backup-parse.ts` (Zod — โหลดเฉพาะตอนนำเข้าไฟล์)

| Store | key | เนื้อหา |
|---|---|---|
| `profiles` | `id` (uuid, keyPath) | `{ id, nickname (≤ 20 ตัว, ไม่ใช่ชื่อจริง), avatar (8 แบบตายตัว), createdAt }` |
| `snapshots` | profileId (out-of-line) | `SessionState` ทั้งก้อนของ profile นั้น: `wrong`, `exams`, `attempts` (≤ 200 ล่าสุด), `lessons`, `stars`, `prefs` |
| `meta` | key | `activeProfile` |

- **เปลี่ยนจากแบบเดิม (หลาย store แยกตามชนิดข้อมูล) เป็น snapshot ต่อ profile**: ข้อมูลต่อคนเล็ก (ไม่กี่ร้อย KB), reducer เดียวเป็นแหล่งความจริง, เขียน/อ่านครั้งเดียว, ลบ profile = ลบ 2 record ใน transaction เดียว; badges คำนวณจากข้อมูลที่มี ไม่เก็บแยก
- snapshot เก่าที่ขาด field ถูกเติมค่าเริ่มต้นด้วย `normalizeSnapshot` ตอนโหลด
- Migration: `upgrade(db, oldVersion)` เป็น `switch` ทีละ version — เพิ่ม `case` เมื่อขึ้น `DB_VERSION` ใหม่ พร้อม unit test (`tests/unit/storage.test.tsx` ใช้ fake-indexeddb)
- Profile: สร้าง "ฉัน 🦉" อัตโนมัติเมื่อเปิดครั้งแรก; เพิ่ม/แก้/สลับ/ลบ (ลบคนสุดท้ายไม่ได้ — ใช้ "ล้างความก้าวหน้า" แทน) ทุกครั้งที่สลับ/ล้าง/นำเข้า จะ flush ข้อมูลค้าง แล้วหยุดเขียนจาก session เดิม ก่อนโหลดใหม่
- Export: JSON `{ format: "skl-progress", version: 1, exportedAt, profiles: [{ profile, data }] }` — **ไม่รวมข้อสอบที่ยังทำค้าง** (`exams` อยู่ในเครื่องเดิมเท่านั้น); ดาวน์โหลดเป็นไฟล์ในเครื่อง ไม่ส่งออกนอกเครื่อง
- Import: ตรวจด้วย Zod (SECURITY §4.3) → แสดงสรุปรายคน → ยืนยัน → เขียน (profile id เดียวกันถูกแทนที่, ข้อสอบค้างในเครื่องคงไว้) → ถ้าเขียนล้มเหลว rollback ค่าเดิมที่อ่านไว้ก่อน
- IndexedDB ใช้ไม่ได้ (เช่น private mode บางเบราว์เซอร์) → `memoryStorage()` + คำเตือนในหน้าตั้งค่าว่าข้อมูลจะหายเมื่อปิดหน้าเว็บ
- ขนาดตัวอักษร (ปกติ/ใหญ่/ใหญ่มาก = ×1, ×1.125, ×1.25) ตั้งผ่าน CSS var `--font-scale` บน `<html>`

## 8. Routing

ตาม PROJECT_REQUIREMENTS §14 ทุก route อยู่ใต้ curriculum เริ่มต้นโดยปริยาย
รูปแบบอนาคต: `/c/:curriculumId/...` (alias) — route ปัจจุบันชี้ไปหลักสูตร default

```
/                         Home
/subjects                 รายวิชา
/subjects/:subjectId      หน้าวิชา
/learn/:subjectId/:lessonId
/practice/:subjectId/:topicId   (topicId = "all" ได้)
/worksheet/:subjectId/:worksheetId   แบบฝึกตามใบงาน (เลขข้อ/ลำดับ/รูปแบบตามแผ่นงาน)
/exam/:subjectId          ตั้งค่า → ทำข้อสอบ → /exam/:subjectId/result/:attemptId
/review/:subjectId        (subjectId = "all" ได้)
/progress  /settings  /offline  *(404)
```

URL ไม่มีคะแนน คำตอบ หรือข้อมูล profile — attempt id เป็น uuid ภายในเครื่อง (เปิดจากเครื่องอื่นจะขึ้น "ไม่พบผลสอบบนอุปกรณ์นี้")
Base path: build สำหรับ GitHub Pages ใช้ `BASE_PATH=/smart-kids-learning/` → Vite `base`, router `basename`, manifest `start_url`/`scope`, SW scope และ `withBase()` (`src/lib/base-url.ts`) สำหรับรูปเนื้อหา/ไฟล์ใน `public/` — local/E2E ปกติใช้ `/`
SPA fallback: GitHub Pages → `404.html` (สำเนาของ `index.html`, สร้างตอน build แบบ sub-path); host ที่รองรับ `_redirects` → `/* /index.html 200`

## 9. PWA

- `vite-plugin-pwa` 2 + Workbox `generateSW` (ปิดใน build `playground`)
- Precache (~1.6 MB, 43 ไฟล์): app shell, JS/CSS, content bundle ทุกวิชา, ไอคอน, ฟอนต์ไทย/ละติน (Prompt, Sarabun, Nunito: thai, latin, latin-ext) และฟอนต์จีน subset
- ฟอนต์จีน (Phase 9): Noto Sans SC 500 ตัดเหลือเฉพาะอักษรที่ใช้ในเนื้อหา + ละติน/พินอิน → ไฟล์เดียว ~28 KB (เดิม ~100 ไฟล์ 5.7 MB) — unit test `zh-font` ตรวจว่าอักษรจีนทุกตัวในเนื้อหามีในฟอนต์ ถ้าเพิ่มเนื้อหาจีนต้องรัน `python3 scripts/subset-zh-font.py` ใหม่ (ต้องการ fonttools, เฉพาะเครื่องผู้ดูแล)
- `navigateFallbackDenylist` ไม่รวมไฟล์ (`*.txt` ฯลฯ) เพื่อให้ `/third-party-notices.txt`, `/robots.txt` เปิดได้จริง
- `navigateFallback: <base>index.html` → ทุก route เปิดได้ออฟไลน์ (ยกเว้น `<base>dev/*`)
- Registration: `src/features/pwa/sw.ts` (workbox-window, โหลดแบบ lazy, เฉพาะ production) — `skipWaiting: false`, `clientsClaim: false`: เวอร์ชันใหม่ **รอ** จนผู้ใช้กด "อัปเดต" ในแถบแจ้งเตือน แล้วจึง reload
- แถบ "มีเว็บเวอร์ชันใหม่" **ไม่แสดงในหน้า `/exam/*`** และไม่มีการ reload อัตโนมัติใดๆ (unit test `app-status.test.tsx`)
- แถบ "ตอนนี้ไม่มีอินเทอร์เน็ต ยังเรียนต่อได้ตามปกติ" เมื่อ offline + หน้า `/offline` อธิบายสิ่งที่ใช้ได้
- Manifest: `lang: th`, `display: standalone`, ไอคอน 192/512 + maskable 512 (สร้างจาก `favicon.svg`), apple-touch-icon 180
- `_headers` (เฉพาะ host ที่รองรับ): `/sw.js` และ `/manifest.webmanifest` เป็น `no-cache` · GitHub Pages cache ทุกไฟล์ 10 นาที (เบราว์เซอร์ตรวจ `sw.js` ใหม่โดยไม่ใช้ HTTP cache อยู่แล้ว); CSP รองรับแล้ว (`worker-src 'self'`, `manifest-src 'self'`, ไม่มี inline script)

## 10. Text-to-speech

`window.speechSynthesis` เลือก voice `zh-CN` / `en-US` ถ้ามีบนเครื่อง ถ้าไม่มีซ่อนปุ่มฟังเสียง — ไม่มี API เสียงแบบเสียเงิน ไม่ส่งข้อความออกนอกเครื่อง

## 11. การตัดสินใจสำคัญ (ADR สั้น)

| # | การตัดสินใจ | ทางเลือกที่ไม่เลือก |
|---|---|---|
| 1 | Static SPA + IndexedDB ไม่มี backend | Firebase/Supabase (ขัดข้อกำหนด privacy/ค่าใช้จ่าย) |
| 2 | เนื้อหาเป็น JSON ใน repo + Zod | Headless CMS (ไม่มี admin ใน MVP) |
| 3 | กรอง draft ออกตอน build | ซ่อนด้วย flag ใน runtime (เฉลย draft จะรั่วใน bundle) |
| 4 | Radix + Tailwind (shadcn pattern) | MUI/Chakra (หนักกว่า, ปรับสไตล์เด็กยาก) |
| 5 | TypeScript 6.0 + ESLint 9 | TS 7 / ESLint 10 (plugin ยังไม่รองรับ) |
| 6 | Self-host ฟอนต์ OFL | Google Fonts CDN (ส่ง IP ผู้ใช้ไปภายนอก) |
