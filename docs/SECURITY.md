# SECURITY & CHILD PRIVACY — Smart Kids Learning

## 1. หลักการ
- **ไม่เก็บ ไม่ส่ง ไม่ติดตาม**: ไม่มี backend, ไม่มี analytics/tracker, ไม่มีโฆษณา, ไม่มีการซื้อ
- ข้อมูลความคืบหน้าอยู่ใน IndexedDB ของเบราว์เซอร์นั้นเท่านั้น
- ข้อสอบจำลองเพื่อการฝึก **ไม่ใช่ข้อสอบที่ปลอดภัย** — เฉลยอยู่ใน frontend เสมอ (repo private ไม่ได้ทำให้เฉลยเป็นความลับ)

## 2. ข้อมูลที่ไม่เก็บ
ชื่อจริง ชื่อโรงเรียน เลขประจำตัว/เลขที่ อีเมล เบอร์โทร ที่อยู่ ตำแหน่ง รูปถ่าย
Profile ใช้ "ชื่อเล่นในแอป" (ไม่บังคับ, ≤ 20 ตัวอักษร) + avatar ที่เลือกจากชุดที่กำหนด พร้อมคำแนะนำ "ไม่ต้องใช้ชื่อจริง"

## 3. ต้นฉบับและเนื้อหา
- ห้าม commit PDF/ต้นฉบับ: `.gitignore` (`*.pdf`, `sources/`, `private/`, `uploads/`) + `npm run check:sensitive` ใน CI
- รายการคำต้องห้าม (ชื่อโรงเรียน/ชื่อนักเรียนจากต้นฉบับ) เก็บเป็น **SHA-256 hash** ใน `scripts/sensitive-hashes.json` — ไม่เก็บข้อความจริงใน repo; script แตกคำในเนื้อหาเป็น n-gram แล้วเทียบ hash
- เนื้อหาเผยแพร่เขียนใหม่ (`adapted`/`generated`) — ไม่คัดลอกภาพ/ข้อความหนังสือเรียนของสำนักพิมพ์
- ภาพประกอบสร้างใหม่ ไม่มีใบหน้า/ชื่อบุคคลจริง

## 4. Web security

### 4.1 HTTP headers และ CSP
**Hosting ปัจจุบัน: GitHub Pages** — ตั้ง HTTP header เองไม่ได้ จึงใส่ CSP เป็น `<meta http-equiv="Content-Security-Policy">` ใน `index.html` ตอน build (`vite.config.ts` → `cspMeta()`, ค่าเดียวกับ `_headers` ยกเว้น `frame-ancestors` ที่ใช้ใน meta ไม่ได้) และ `<meta name="referrer" content="no-referrer">`
- ที่ GitHub ให้เอง: HTTPS + HSTS, `X-Content-Type-Options: nosniff`
- ที่ไม่มีบน GitHub Pages (ยอมรับความเสี่ยง): `frame-ancestors`/`X-Frame-Options` (กันการฝังใน iframe), `Permissions-Policy`, COOP/CORP — แอปไม่มีบัญชี รหัสผ่าน หรือการกระทำที่อ่อนไหว ความเสี่ยง clickjacking จึงต่ำ; ข้อมูลอยู่ใน IndexedDB ของ origin `napasorn-kl.github.io` (repo อื่นของเจ้าของบน github.io ใช้ origin เดียวกัน — ห้ามเผยแพร่เว็บอื่นที่ไม่น่าเชื่อถือบน `napasorn-kl.github.io`)
- E2E `tests/e2e/pages.spec.ts` จำลอง GitHub Pages (ไม่มี header) และตรวจว่าไม่มี CSP violation

`public/_headers` (ใช้เมื่อย้ายไป host ที่รองรับ เช่น Cloudflare Pages; preview/E2E ปกติใช้ header ชุดนี้):
```
/*
  Content-Security-Policy: default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data: blob:; font-src 'self'; connect-src 'self'; manifest-src 'self'; worker-src 'self'; media-src 'self'; object-src 'none'; base-uri 'self'; form-action 'none'; frame-ancestors 'none'; upgrade-insecure-requests
  Strict-Transport-Security: max-age=31536000; includeSubDomains
  X-Content-Type-Options: nosniff
  Referrer-Policy: no-referrer
  Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()
  Cross-Origin-Opener-Policy: same-origin
  Cross-Origin-Resource-Policy: same-origin
  X-Frame-Options: DENY
```
- ไม่มี inline script; ถ้า Motion/Tailwind ต้องใช้ inline style จะพิจารณา `style-src 'self' 'unsafe-inline'` เฉพาะ style (บันทึกเหตุผลไว้ที่นี่) — ห้ามใช้ `unsafe-eval`
- ทดสอบ CSP ใน E2E (ไม่มี CSP violation ใน console)

### 4.2 Rendering
- ไม่ใช้ `dangerouslySetInnerHTML`; เนื้อหาเป็น block JSON render ด้วย React (escape อัตโนมัติ) — มี ESLint rule ห้าม
- ไม่ render URL จากข้อมูลผู้ใช้; ลิงก์แชร์สร้างจาก route ที่รู้จักเท่านั้น

### 4.3 Import progress JSON
- จำกัดขนาด 5 MB, `JSON.parse` ใน try/catch
- ตรวจด้วย Zod `.strict()` (ไม่รับ key เกิน), จำกัดความยาว string/จำนวน record, ตรวจ `format` และ `version`
- ปฏิเสธ `__proto__`/`constructor`/`prototype` (ป้องกัน prototype pollution) — key `__proto__` ตรวจตอน `JSON.parse` (Zod จะตัดทิ้งเงียบๆ จึงปฏิเสธทั้งไฟล์แทน), key ของ record ต้องเป็น id และไม่ใช่ชื่อใน `Object.prototype` — ใช้ Zod output เท่านั้น ไม่ merge object ดิบ
- ชื่อเล่นผ่าน `safeText(20)` (ไม่มี HTML/URL), avatar ต้องอยู่ในรายการตายตัว, คำถามใน `wrong` ผ่าน `questionSchema` เดียวกับเนื้อหา
- แสดงตัวอย่างสิ่งที่จะนำเข้า + ยืนยันก่อนเขียน; สำรองข้อมูลเดิมไว้ใน memory เพื่อ rollback ถ้าเขียนล้มเหลว
- โค้ด: `src/storage/backup-parse.ts`, test: `tests/unit/storage.test.tsx`

### 4.3.1 ข้อมูลในเครื่อง (IndexedDB)
- เก็บเฉพาะ: ชื่อเล่น (ไม่บังคับใช้ชื่อจริง — หน้าตั้งค่าบอกไว้), avatar จากรายการ, คะแนน/ข้อผิด/บทเรียนที่อ่านจบ/ดาว/ขนาดตัวอักษร
- ไม่ส่งออกนอกเครื่อง; ไฟล์สำรองถูกดาวน์โหลดลงเครื่องผู้ใช้เท่านั้น (ชื่อไฟล์ไม่มีชื่อเล่น)
- Service worker cache เฉพาะไฟล์ของเว็บเอง (same-origin) ไม่ cache ข้อมูลผู้ใช้

### 4.4 URL & sharing
URL ไม่มีคะแนน คำตอบ profile หรือข้อมูลส่วนตัว; ข้อความแชร์เป็นข้อความทั่วไป ("มาทบทวนวิชาวิทย์กัน") + URL

## 4.5 ลิขสิทธิ์ซอฟต์แวร์และฟอนต์
- Dependency ที่ ship ไปยังเบราว์เซอร์ (ตรวจ Phase 9): MIT / ISC / OFL-1.1 ทั้งหมด — ไม่มี GPL/ลิขสิทธิ์ที่ห้ามแจกจ่าย
- `check:sensitive` ไม่ตรวจอีเมลใน `dist/third-party-notices.txt` (เป็นบรรทัดลิขสิทธิ์สาธารณะของผู้เขียนแพ็กเกจที่สัญญาอนุญาตกำหนดให้คงไว้) แต่ยังตรวจ secrets และชื่อจากต้นฉบับ
- `scripts/third-party-notices.ts` รันก่อน build ทุกครั้ง → `/third-party-notices.txt` (ข้อความสัญญาอนุญาตครบทุกแพ็กเกจ + ฟอนต์ OFL + Workbox ใน service worker) ลิงก์จากหน้าตั้งค่า
- ฟอนต์จีน subset เป็นงานดัดแปลงตาม OFL-1.1 (คงชื่อ Noto Sans SC — Reserved Font Name ของต้นฉบับคือ "Source" ไม่ใช่ "Noto")
- เนื้อหาบทเรียน/คำถามเขียนใหม่ทั้งหมด (P-01) ไม่คัดลอกเนื้อเรื่องหนังสือเรียน (R-TH-06)

## 5. Supply chain
- `package-lock.json` commit เสมอ, CI ใช้ `npm ci`
- `npm audit --audit-level=high` ใน CI (fail ถ้ามี high/critical ใน dependencies ที่ ship)
- Dependabot (security updates) — เปิดเมื่อเจ้าของอนุมัติ
- ไม่มี secrets ใน repo; deploy GitHub Pages ใช้ OIDC token ของ Actions (`pages: write`, `id-token: write` เฉพาะ job deploy) ไม่ต้องมี API token
- GitHub Actions: `permissions: contents: read`, pin action ด้วย major tag ที่เชื่อถือได้ (`actions/checkout@v5` ฯลฯ)

## 6. Threat model (สรุป)

| ภัย | ผลกระทบ | การป้องกัน |
|---|---|---|
| ต้นฉบับ/ข้อมูลนักเรียนรั่วสู่ repo หรือเว็บ | ละเมิดความเป็นส่วนตัว/ลิขสิทธิ์ | gitignore, check:sensitive, review ก่อน merge |
| เฉลย draft ที่ยังไม่ตรวจรั่ว | เนื้อหาผิดถูกเผยแพร่ | build-content กรองออกตั้งแต่ build |
| XSS ผ่านเนื้อหา/การ import | ขโมยข้อมูลในเครื่อง | ไม่มี HTML ดิบ, CSP เข้ม, Zod |
| Third-party script | tracking | ไม่มี third-party runtime, CSP `'self'` |
| Service Worker cache ค้างเวอร์ชันผิด | เนื้อหาเก่า | prompt update, versioned precache |
| เด็กเปิดลิงก์ภายนอก | เนื้อหาไม่เหมาะสม | ไม่มีลิงก์ภายนอกในแอป (ยกเว้นปุ่มแชร์ LINE ที่ผู้ใหญ่กด) |

## 7. การรายงานปัญหา
แจ้งเจ้าของ repository โดยตรง (repo private) — ห้ามเปิด issue ที่มีข้อมูลส่วนตัว
