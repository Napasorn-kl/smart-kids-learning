/**
 * Layout audit (docs/TEST_PLAN.md): opens every page, every lesson and every published
 * question at phone → desktop widths and every font size, and reports anything wider
 * than its box or the screen, Latin words broken inside, and pictures that do not fit.
 *
 *   npm run dev            # in one terminal (the /dev/all/:subject page is dev-only)
 *   npm run audit:layout   # in another; WIDTHS=320,390 SCALES=1 ONLY=q|l|p to narrow
 *
 * Exit code 1 when anything is found (a word broken at a hyphen is fine and ignored).
 */
import { readdirSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { chromium } from '@playwright/test';

const ROOT = path.resolve(import.meta.dirname, '..');
const BASE = process.env.BASE_URL ?? 'http://localhost:5173';
const widths = (process.env.WIDTHS ?? '320,360,390,430,768,1024,1366').split(',').map(Number);
const scales = (process.env.SCALES ?? '1,1.125,1.25').split(',');
const subjects = ['thai', 'math', 'english', 'science', 'social', 'history', 'health', 'chinese'];
const only = process.env.ONLY;

const lessons: [string, string][] = [];
for (const s of subjects)
  for (const f of readdirSync(path.join(ROOT, 'content/lessons', s)))
    lessons.push([
      s,
      (JSON.parse(readFileSync(path.join(ROOT, 'content/lessons', s, f), 'utf8')) as { id: string })
        .id,
    ]);

const pages: { url: string; wait: string }[] = [];
if (!only || only === 'q')
  for (const s of subjects) pages.push({ url: `/dev/all/${s}`, wait: '[data-testid=all-loaded]' });
if (!only || only === 'l')
  for (const [s, l] of lessons) pages.push({ url: `/learn/${s}/${l}`, wait: 'main h1' });
if (!only || only === 'p')
  for (const u of [
    '/',
    '/subjects',
    '/progress',
    '/settings',
    ...subjects.flatMap((s) => [`/subjects/${s}`, `/exam/${s}`, `/review/${s}`]),
  ])
    pages.push({ url: u, wait: 'main h1' });

// Runs inside the page.
const check = () => {
  const out: string[] = [];
  const vw = innerWidth;
  if (document.documentElement.scrollWidth > vw + 1)
    out.push(`PAGE scrollWidth ${document.documentElement.scrollWidth} > ${vw}`);
  const boxSel =
    'button,label,li,fieldset,td,th,article,figure,section,.rounded-\\(--radius-control\\),.rounded-\\(--radius-card\\)';
  const label = (el: Element) => {
    const q = el.closest<HTMLElement>('[data-question]');
    return (q ? q.dataset.question + ': ' : '') + (el.textContent || '').trim().slice(0, 40);
  };
  const walker = document.createTreeWalker(
    document.querySelector('main') || document.body,
    NodeFilter.SHOW_TEXT,
  );
  const seen = new Set<string>();
  while (walker.nextNode()) {
    const t = walker.currentNode;
    const txt = t.textContent ?? '';
    if (!txt.trim()) continue;
    const el = t.parentElement;
    if (!el || el.closest('.sr-only,[aria-hidden=true] svg,table')) continue;
    const cs = getComputedStyle(el);
    if (cs.visibility === 'hidden' || cs.display === 'none') continue;
    // Boxes that scroll sideways on purpose (wide tables) are fine.
    if (el.closest('[class*=overflow-x-auto]')) continue;
    const r = document.createRange();
    r.selectNodeContents(t);
    const tr = r.getBoundingClientRect();
    if (!tr.width) continue;
    const box = el.closest(boxSel) ?? el;
    const br = box.getBoundingClientRect();
    if (tr.right > br.right + 1 || tr.left < br.left - 1) {
      const k = 'CLIP ' + label(box);
      if (!seen.has(k)) {
        seen.add(k);
        out.push(
          `${k} text[${Math.round(tr.left)}-${Math.round(tr.right)}] box[${Math.round(br.left)}-${Math.round(br.right)}]`,
        );
      }
    }
    if (tr.right > vw + 1) out.push(`OFFSCREEN ${label(el)}`);
    // A Latin word split over two lines (a break at a hyphen is fine).
    const re = /[A-Za-z][A-Za-z'’]{3,}/g;
    let m: RegExpExecArray | null;
    while ((m = re.exec(txt))) {
      const wr = document.createRange();
      wr.setStart(t, m.index);
      wr.setEnd(t, m.index + m[0].length);
      const rects = [...wr.getClientRects()].filter((x) => x.width > 0);
      const tops = new Set(rects.map((x) => Math.round(x.top)));
      if (tops.size > 1) out.push(`BREAK "${m[0]}" in ${label(el)}`);
    }
  }
  // Boxes wider than their parent (a grid/flex item pushed past its column).
  for (const el of document.querySelectorAll(
    'main li, main button, main label, main fieldset, main ul, main ol, main section, main article, main figure, main p, main h1, main h2, main h3',
  )) {
    if (el.closest('[class*=overflow-x-auto],.sr-only')) continue;
    const par = el.parentElement;
    if (!par) continue;
    const pcs = getComputedStyle(par);
    if (pcs.overflowX !== 'visible') continue;
    const r = el.getBoundingClientRect(),
      pr = par.getBoundingClientRect();
    if (!r.width) continue;
    if (r.right > pr.right + 1 || r.left < pr.left - 1) {
      const k = 'WIDE ' + el.tagName + ' ' + label(el);
      if (!seen.has(k)) {
        seen.add(k);
        out.push(k);
      }
    }
  }
  for (const img of document.querySelectorAll<HTMLImageElement>('main img')) {
    const ir = img.getBoundingClientRect();
    if (!ir.width) continue;
    if (img.closest('[class*=overflow-x-auto]')) {
      out.push(`SCROLLIMG ${img.alt.slice(0, 40)}`);
      continue;
    }
    const box = img.parentElement?.closest(boxSel) ?? img;
    const br = box.getBoundingClientRect();
    if (ir.right > br.right + 1 || ir.left < br.left - 1)
      out.push(
        `IMGCLIP ${img.alt.slice(0, 40)} img ${Math.round(ir.width)} box ${Math.round(br.width)}`,
      );
    if (ir.right > vw + 1) out.push(`IMGOFF ${img.alt.slice(0, 40)}`);
  }
  return out;
};

const browser = await chromium.launch();
const results: Record<string, string[]> = {};
for (const w of widths)
  for (const sc of scales) {
    const ctx = await browser.newContext({ viewport: { width: w, height: 900 }, locale: 'th-TH' });
    const page = await ctx.newPage();
    // tsx keeps function names with a __name() helper that the page does not have.
    await page.addInitScript('window.__name = (f) => f');
    for (const p of pages) {
      await page.goto(BASE + p.url);
      await page.waitForSelector(p.wait, { timeout: 30_000 });
      await page.evaluate((v) => document.documentElement.style.setProperty('--font-scale', v), sc);
      await page.evaluate(() =>
        Promise.all(
          [...document.images].map((i) => {
            i.loading = 'eager';
            return i.complete ? 0 : new Promise((r) => (i.onload = i.onerror = r));
          }),
        ),
      );
      await page.evaluate(() => document.fonts.ready);
      await page.waitForTimeout(150);
      for (const issue of await page.evaluate(check))
        (results[`${issue.replace(/\[.*$/, '')} @ ${p.url}`] ??= []).push(`${w}px/×${sc}`);
    }
    await ctx.close();
  }
await browser.close();

const keys = Object.keys(results).sort();
for (const k of keys) console.log(`✗ ${k} :: ${results[k]!.join(' ')}`);
console.log(
  keys.length
    ? `layout-audit: พบ ${keys.length} จุด`
    : `✓ layout-audit: ${pages.length} หน้า × ${widths.length} ความกว้าง × ${scales.length} ขนาดตัวอักษร ไม่พบปัญหา`,
);
process.exit(keys.length ? 1 : 0);
