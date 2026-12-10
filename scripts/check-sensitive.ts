/**
 * npm run check:sensitive — blocks private source documents, personal data
 * and secrets from tracked files and the production build (docs/SECURITY.md §3).
 */
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { listJson, ROOT } from './lib/content-files';

const problems: string[] = [];

// 1. Files git would track (tracked + untracked-not-ignored), plus dist/ if present
const gitFiles = execFileSync('git', ['ls-files', '--cached', '--others', '--exclude-standard'], {
  cwd: ROOT,
  encoding: 'utf8',
})
  .split('\n')
  .filter(Boolean)
  .filter((f) => existsSync(join(ROOT, f)));

const walk = (dir: string): string[] => {
  if (!existsSync(dir)) return [];
  const out: string[] = [];
  const stack = [dir];
  while (stack.length) {
    const d = stack.pop()!;
    for (const name of execFileSync('ls', ['-A', d], { encoding: 'utf8' })
      .split('\n')
      .filter(Boolean)) {
      const p = join(d, name);
      if (statSync(p).isDirectory()) stack.push(p);
      else out.push(p.slice(ROOT.length));
    }
  }
  return out;
};
const distFiles = walk(join(ROOT, 'dist'));

const FORBIDDEN_FILE =
  /\.(pdf|docx?|xlsx?|pptx?|heic|key|pem|p12|pfx)$|(^|\/)\.env(\.|$)(?!example)/i;
for (const f of [...gitFiles, ...distFiles])
  if (FORBIDDEN_FILE.test(f)) problems.push(`ไฟล์ต้องห้าม: ${f}`);

// 2. Secrets & contact data in text files
const TEXT = /\.(ts|tsx|js|mjs|cjs|json|md|html|css|ya?ml|txt|webmanifest|svg)$/i;
const SECRET_PATTERNS: [string, RegExp][] = [
  ['private key', /-----BEGIN [A-Z ]*PRIVATE KEY-----/],
  ['AWS key', /AKIA[0-9A-Z]{16}/],
  ['GitHub token', /gh[pousr]_[A-Za-z0-9]{36,}/],
  ['API key assignment', /(api[_-]?key|secret|token)\s*[:=]\s*['"][A-Za-z0-9_-]{20,}['"]/i],
];
const CONTACT_PATTERNS: [string, RegExp][] = [
  ['อีเมล', /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/],
  ['เบอร์โทรศัพท์', /(?<!\d)0[689]\d[- ]?\d{3}[- ]?\d{4}(?!\d)/],
];
const contentFiles = listJson(join(ROOT, 'content')).map((p) => p.slice(ROOT.length));

// 3. Hashed forbidden names (school / student / teacher from the source documents)
const hashes: { len: number; sha256: string }[] = JSON.parse(
  readFileSync(join(ROOT, 'scripts/sensitive-hashes.json'), 'utf8'),
).terms;
const lengths = [...new Set(hashes.map((h) => h.len))];
const hashSet = new Set(hashes.map((h) => h.sha256));
const normalize = (s: string) =>
  s
    .normalize('NFC')
    .toLowerCase()
    .replace(/[\s\p{P}\p{S}]+/gu, '');
const sha = (s: string) => createHash('sha256').update(s).digest('hex');
const containsForbiddenName = (text: string) => {
  const chars = [...normalize(text)];
  for (const len of lengths)
    for (let i = 0; i + len <= chars.length; i++)
      if (hashSet.has(sha(chars.slice(i, i + len).join('')))) return true;
  return false;
};

const scanTargets = [...new Set([...gitFiles, ...distFiles])].filter(
  (f) =>
    TEXT.test(f) &&
    f !== 'package-lock.json' &&
    f !== 'scripts/sensitive-hashes.json' &&
    statSync(join(ROOT, f)).size < 5_000_000,
);
for (const f of scanTargets) {
  const text = readFileSync(join(ROOT, f), 'utf8');
  for (const [name, re] of SECRET_PATTERNS) if (re.test(text)) problems.push(`${name} ใน ${f}`);
  // Licence notices keep the package authors' public copyright lines (emails) verbatim, as licences require.
  const isNotices = f === 'dist/third-party-notices.txt';
  const isContent =
    !isNotices && (contentFiles.includes(f) || f.startsWith('dist/') || f.startsWith('src/'));
  if (isContent) {
    for (const [name, re] of CONTACT_PATTERNS) if (re.test(text)) problems.push(`${name} ใน ${f}`);
  }
  if (containsForbiddenName(text)) problems.push(`พบชื่อบุคคล/โรงเรียนจากต้นฉบับใน ${f}`);
}

if (problems.length) {
  console.error(`✗ check:sensitive พบปัญหา ${problems.length} รายการ`);
  for (const p of problems) console.error(`  - ${p}`);
  process.exit(1);
}
console.log(
  `✓ check:sensitive ผ่าน (ตรวจ ${scanTargets.length} ไฟล์${distFiles.length ? ' รวม dist/' : ''})`,
);
