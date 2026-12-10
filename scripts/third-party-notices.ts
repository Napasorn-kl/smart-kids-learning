/**
 * Writes public/third-party-notices.txt: license text of every package shipped to the browser
 * (npm production dependencies) plus the Chinese subset font. Runs before every build.
 */
import { execFileSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const ROOT = join(import.meta.dirname, '..');
const paths = execFileSync('npm', ['ls', '--omit=dev', '--all', '--parseable'], {
  cwd: ROOT,
  encoding: 'utf8',
})
  .split('\n')
  .filter((p) => p.includes('node_modules') && !p.includes('@types/') && !p.endsWith('/csstype'));
// Shipped but built from dev dependencies: the Chinese subset font (scripts/subset-zh-font.py) and the
// Workbox runtime inside the generated service worker.
for (const p of [
  '@fontsource/noto-sans-sc',
  'workbox-core',
  'workbox-precaching',
  'workbox-routing',
  'workbox-strategies',
])
  paths.push(join(ROOT, 'node_modules', p));

const sections = [...new Set(paths)].sort().map((dir) => {
  const pkg = JSON.parse(readFileSync(join(dir, 'package.json'), 'utf8')) as {
    name: string;
    version: string;
    license?: string;
  };
  const file = readdirSync(dir).find((f) => /^licen[cs]e/i.test(f));
  const text =
    file && existsSync(join(dir, file))
      ? readFileSync(join(dir, file), 'utf8').trim()
      : `License: ${pkg.license}`;
  return `${'='.repeat(72)}\n${pkg.name}@${pkg.version} — ${pkg.license ?? 'see text'}\n${'='.repeat(72)}\n\n${text}\n`;
});

writeFileSync(
  join(ROOT, 'public/third-party-notices.txt'),
  `Smart Kids Learning — third-party software and fonts\n\n${sections.join('\n')}`,
);
console.log(`third-party-notices: ${sections.length} packages`);
