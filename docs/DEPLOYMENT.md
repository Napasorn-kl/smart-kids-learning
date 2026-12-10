# DEPLOYMENT — GitHub Pages

> Hosting: **GitHub Pages** (ฟรี สำหรับ public repo) · ไม่ต้องสมัครบริการอื่น · ไม่ใช้บริการเสียเงิน
> เจ้าของเลือก GitHub Pages แทน Cloudflare Pages เมื่อ 2026-12-10 (ไม่ต้องสร้างบัญชีใหม่)
> Claude Code ไม่มีสิทธิ์เขียนการตั้งค่า repo — เจ้าของกดเปิด Pages เอง 1 ครั้ง (§3)

## 1. Branch & environment

| Branch | Environment | URL |
|---|---|---|
| `develop` | **ช่วง UAT**: deploy อัตโนมัติเมื่อ merge | `https://napasorn-kl.github.io/smart-kids-learning/` |
| `main` | หลัง UAT ผ่าน: เปลี่ยน workflow ให้ deploy จาก `main` แทน (เว็บจริง) | URL เดิม |
| PR / `claude/*` / `feature/*` | ไม่ deploy (มีแค่ CI) | – |

GitHub Pages มีได้ **เว็บเดียวต่อ repo** จึงไม่มีลิงก์แยกระหว่างเว็บทดสอบกับเว็บจริง — ช่วง UAT ใช้ `develop`; เมื่อเจ้าของอนุมัติ UAT แล้ว Claude เปิด PR แก้ `.github/workflows/pages.yml` ให้ deploy จาก `main` และ PR `develop` → `main`

## 2. Workflow

```
feature/claude branch → CI (GitHub Actions) → PR → develop
  → GitHub Pages (UAT, workflow "Deploy GitHub Pages") → เจ้าของทดสอบ + อนุมัติ
  → PR develop → main (+ เปลี่ยน branch ที่ deploy เป็น main) → smoke test
```
ห้าม merge `main` โดยไม่มีการอนุมัติจากเจ้าของ · ไม่ force push

### 2.1 Pull Request และ CI (Phase 10)
- ทุก PR ใช้ `.github/pull_request_template.md` (checklist เนื้อหา ความปลอดภัย และผลทดสอบ PASS/FAIL/NOT RUN)
- CI (`.github/workflows/ci.yml`) รันกับทุก push และ PR: lint → typecheck → validate:content → content:audit → check:sensitive → unit test → build → check:sensitive (dist) → ตรวจว่าไม่มีข้อตัวอย่างใน dist → npm audit (high) → E2E (Chromium 3 ขนาดจอ + axe)
- **Branch protection** (repo เป็น public แล้ว จึงตั้งได้บน GitHub Free) — เจ้าของตั้งเองใน GitHub เพราะ Claude ไม่มีสิทธิ์เขียนการตั้งค่า repo:
  Settings → Branches → Add branch protection rule → ทำซ้ำสำหรับ `main` และ `develop`
  - ✅ Require a pull request before merging (จำนวนผู้อนุมัติ = 0 เพราะเจ้าของอนุมัติ PR ของตัวเองไม่ได้)
  - ✅ Require status checks to pass → เลือก `verify`
  - ❌ Allow force pushes · ❌ Allow deletions (ปล่อยไม่ติ๊ก)
  - Do not allow bypassing: ไม่บังคับ (เจ้าของยัง merge ฉุกเฉินได้)
  - ระหว่างนี้/ควบคู่กัน ใช้กติกาการทำงาน: เจ้าของกด merge เองหลังเห็น CI เขียวเท่านั้น, Claude ไม่ merge และไม่ push ตรงไป `develop`/`main`
- ลำดับ merge: PR `claude/*` → `develop` (UAT) → เจ้าของทดสอบ → PR `develop` → `main` (production)
- แนะนำตั้งค่าใน GitHub → Settings → General → Pull Requests: เปิด "Automatically delete head branches" (ไม่บังคับ)

## 3. เปิด GitHub Pages ครั้งแรก (มือถือได้ · ทำครั้งเดียว)

ทำหลัง merge PR ที่มี `.github/workflows/pages.yml` เข้า `develop`

1. GitHub → repo → **Settings** → **Pages** (บนมือถือ: เปิดเบราว์เซอร์แบบ "เว็บไซต์เดสก์ท็อป")
2. **Build and deployment → Source** เลือก **GitHub Actions** (ไม่ต้องกด Save — เลือกแล้วมีผลทันที)
3. **Settings → Environments → `github-pages`** → ส่วน **Deployment branches and tags** → **Add deployment branch or tag rule** → พิมพ์ `develop` → **Add rule**
   (ค่าเริ่มต้นให้ deploy ได้เฉพาะ `main` — ถ้าข้ามข้อนี้ workflow จะขึ้น "Branch develop is not allowed to deploy to github-pages")
   ถ้ายังไม่เห็น `github-pages` ในรายการ ให้ทำข้อ 4 ก่อน แล้วกลับมาทำข้อ 3 แล้วรันข้อ 4 อีกครั้ง
4. แท็บ **Actions** → **Deploy GitHub Pages** → **Run workflow** → เลือก branch `develop` → **Run workflow**
5. รอประมาณ 2–3 นาทีจนขึ้น ✅ → เปิด `https://napasorn-kl.github.io/smart-kids-learning/`
   หลังจากนี้ merge เข้า `develop` เมื่อไร เว็บจะอัปเดตเองอัตโนมัติ

## 4. ไฟล์ที่ repo จัดเตรียม

| ไฟล์ | หน้าที่ |
|---|---|
| `.github/workflows/pages.yml` | build ด้วย `BASE_PATH=/smart-kids-learning/` → check:sensitive → ตรวจไม่มีข้อตัวอย่าง/PDF → deploy |
| `vite.config.ts` | `base` จาก `BASE_PATH`; ใส่ CSP เป็น `<meta>` ใน `index.html` (GitHub Pages ตั้ง HTTP header เองไม่ได้); คัดลอก `index.html` → `404.html` เมื่อ build แบบ sub-path (deep link + refresh) |
| `scripts/serve-pages.ts` | จำลอง GitHub Pages ใน E2E (sub-path, ไม่มี header, 404.html) — `tests/e2e/pages.spec.ts` |
| `public/_headers`, `public/_redirects` | ใช้กับ host ที่รองรับ (เช่น Cloudflare Pages) — GitHub Pages ไม่อ่านไฟล์เหล่านี้ (ไม่มีผลเสีย) |
| `.nvmrc` | `22` |

ข้อจำกัดของ GitHub Pages (ยอมรับแล้ว): ตั้ง HTTP header เองไม่ได้ → CSP มาจาก `<meta>` (ไม่มี `frame-ancestors`/`X-Frame-Options`), HSTS และ `nosniff` มาจาก GitHub เอง; ทุกไฟล์ cache 10 นาที (service worker ตรวจเวอร์ชันใหม่ได้ตามปกติ); deep link ตอบ HTTP 404 แต่แสดงแอปได้ตามปกติ

## 5. Smoke test หลัง deploy (5 นาที)
> UAT เต็มรูปแบบบนเครื่องจริง: ดู [UAT.md](UAT.md)

1. เปิด `https://napasorn-kl.github.io/smart-kids-learning/` บน iPhone/iPad และ Android → การ์ด 7 วิชาแสดง
2. เปิด `…/smart-kids-learning/subjects/science` ตรง ๆ แล้ว refresh → แสดงหน้าวิชา (ไม่ขึ้นหน้า 404 ของ GitHub)
3. ทำแบบฝึก 3 ข้อ → คะแนนถูก
4. เริ่มข้อสอบ → reload → ทำต่อได้
5. เปิดโหมดเครื่องบิน → เปิดบทเรียนที่เคยเปิดได้
6. ดูซอร์สหน้าเว็บ → มี `<meta http-equiv="Content-Security-Policy">`
7. ตรวจว่าไม่มีไฟล์ `.pdf` ใน build: `https://<url>/` ไม่มีลิงก์/ไฟล์ต้นฉบับ

## 6. ติดตั้งบน iPhone / iPad (PWA)
1. เปิดลิงก์ใน **Safari**
2. แตะปุ่ม **แชร์** (สี่เหลี่ยมลูกศรขึ้น) → **เพิ่มไปยังหน้าจอโฮม** → **เพิ่ม**
3. เปิดจากไอคอนบนหน้าจอโฮม (เต็มจอ ใช้ offline ได้หลังเปิดบทเรียนครั้งแรก)
หมายเหตุ: บน iOS ข้อมูลของแอปที่ติดตั้งแยกจาก Safari ปกติ — ถ้าเปลี่ยนวิธีเปิด ให้ใช้ สำรอง/นำเข้าข้อมูล

Android (Chrome): เมนู ⋮ → **ติดตั้งแอป** / **เพิ่มลงในหน้าจอหลัก**

## 7. Rollback
revert commit ที่มีปัญหาผ่าน PR → merge แล้ว workflow deploy เวอร์ชันก่อนหน้าให้เอง
(ด่วน: แท็บ **Actions** → **Deploy GitHub Pages** → **Run workflow** เลือก commit/branch ที่ยังดี)

## 8. ค่าใช้จ่าย
GitHub Pages ฟรีสำหรับ public repo (เว็บ ≤ 1 GB, bandwidth แนะนำ ≤ 100 GB/เดือน; เว็บนี้ ~2 MB) · GitHub Actions ฟรีสำหรับ public repo — ไม่มีบริการเสียเงิน
