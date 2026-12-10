# DEPLOYMENT — Cloudflare Pages

> Hosting: Cloudflare Pages (Free plan) · ไม่ใช้บริการเสียเงิน
> Claude Code ไม่มีสิทธิ์เข้าบัญชี Cloudflare — เจ้าของตั้งค่าเองตามขั้นตอนด้านล่าง (ทำผ่านเบราว์เซอร์มือถือได้)

## 1. Branch & environment

| Branch | Environment | URL |
|---|---|---|
| `main` | Production | `https://smart-kids-learning.pages.dev` (ถ้าชื่อว่าง) |
| `develop` | Preview / UAT | `https://develop.smart-kids-learning.pages.dev` |
| PR / `claude/*` / `feature/*` | ไม่ deploy อัตโนมัติ (ตั้ง "Preview branches: develop เท่านั้น") | – |

## 2. Workflow

```
feature/claude branch → CI (GitHub Actions) → PR → develop
  → Cloudflare preview (UAT) → เจ้าของทดสอบ + อนุมัติ
  → PR develop → main → Cloudflare production → smoke test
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

## 3. ตั้งค่า Cloudflare Pages ครั้งแรก (มือถือ)

ทำหลังจาก Phase 4 (มีแอปที่ build ได้) ถูก merge เข้า `develop`

1. เปิด `https://dash.cloudflare.com` → สมัคร/เข้าสู่ระบบ (Free)
2. เมนู **Workers & Pages** → **Create** → แท็บ **Pages** → **Connect to Git**
3. เลือก **GitHub** → อนุญาต Cloudflare GitHub App เฉพาะ repo `Napasorn-kl/smart-kids-learning` (Only select repositories)
4. ตั้งค่า build:
   - Project name: `smart-kids-learning` (ถ้าชื่อถูกใช้แล้ว ระบบจะแจ้ง → เลือกชื่ออื่น เช่น `smart-kids-learning-p3`)
   - Production branch: `main`
   - Framework preset: **Vite** (หรือ None)
   - Build command: `npm run build`
   - Build output directory: `dist`
   - Environment variables: `NODE_VERSION` = `22`
5. **Save and Deploy** (deploy ครั้งแรกจาก `main` จะเป็นหน้า README/placeholder จนกว่าจะ merge แอป)
6. ไปที่ project → **Settings → Builds & deployments → Branch control**:
   - Production branch: `main`
   - Preview branches: **Custom branches** → Include: `develop`
7. (ไม่บังคับ) **Settings → Access policy**: ป้องกัน preview ด้วย Cloudflare Access (Free สำหรับ ≤ 50 users) ถ้าไม่อยากให้ UAT เปิดสาธารณะ

## 4. ไฟล์ที่ repo จัดเตรียม

| ไฟล์ | หน้าที่ |
|---|---|
| `public/_redirects` | `/* /index.html 200` (SPA deep link + refresh) |
| `public/_headers` | CSP + security headers (ดู SECURITY.md) + cache: `/assets/*` → `public, max-age=31536000, immutable`; `/index.html`, `/sw.js`, `/manifest.webmanifest` → `no-cache` |
| `.nvmrc` | `22` |

## 5. Smoke test หลัง deploy (5 นาที)
> UAT เต็มรูปแบบบนเครื่องจริง: ดู [UAT.md](UAT.md)

1. เปิด `/` บน iPhone/iPad และ Android → การ์ด 7 วิชาแสดง
2. เปิด `/subjects/science` ตรง ๆ แล้ว refresh → ไม่ 404
3. ทำแบบฝึก 3 ข้อ → คะแนนถูก
4. เริ่มข้อสอบ → reload → ทำต่อได้
5. เปิดโหมดเครื่องบิน → เปิดบทเรียนที่เคยเปิดได้
6. DevTools/`securityheaders.com` → headers ครบ
7. ตรวจว่าไม่มีไฟล์ `.pdf` ใน build: `https://<url>/` ไม่มีลิงก์/ไฟล์ต้นฉบับ

## 6. ติดตั้งบน iPhone / iPad (PWA)
1. เปิดลิงก์ใน **Safari**
2. แตะปุ่ม **แชร์** (สี่เหลี่ยมลูกศรขึ้น) → **เพิ่มไปยังหน้าจอโฮม** → **เพิ่ม**
3. เปิดจากไอคอนบนหน้าจอโฮม (เต็มจอ ใช้ offline ได้หลังเปิดบทเรียนครั้งแรก)
หมายเหตุ: บน iOS ข้อมูลของแอปที่ติดตั้งแยกจาก Safari ปกติ — ถ้าเปลี่ยนวิธีเปิด ให้ใช้ สำรอง/นำเข้าข้อมูล

Android (Chrome): เมนู ⋮ → **ติดตั้งแอป** / **เพิ่มลงในหน้าจอหลัก**

## 7. Rollback
Cloudflare Pages → **Deployments** → เลือก deployment ก่อนหน้า → **Rollback to this deployment** (ทันที ไม่ต้อง build ใหม่)
แล้ว revert commit บน `main` ผ่าน PR

## 8. ค่าใช้จ่าย
Free plan: 500 builds/เดือน, bandwidth ไม่จำกัดสำหรับ static — เพียงพอ ไม่มีบริการเสียเงิน
