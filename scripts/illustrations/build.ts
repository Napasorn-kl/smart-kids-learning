/**
 * Build every illustration from code: `npm run illustrations:build`.
 *   public/illustrations/icons/<name>.svg   — answer-choice icons (64)
 *   public/illustrations/<subject>/<n>.svg  — lesson infographics (18)
 * File names never change (content JSON points at them). The build fails if an icon
 * that content uses has no drawing, so nothing goes missing.
 */
import { readdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import * as food from './icons-food';
import * as world from './icons-world';
import { iconFile, type Draw } from './lib';
import { lessonPictures } from './lessons';

const OUT = path.resolve(import.meta.dirname, '../../public/illustrations');
const kebab = (s: string) => s.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`);

const icons = Object.entries({ ...food, ...world }).filter(
  (e): e is [string, Draw] => typeof e[1] === 'function' && e[0] !== 'person',
);
const names = new Set(icons.map(([k]) => kebab(k)));
const existing = readdirSync(path.join(OUT, 'icons')).map((f) => f.replace(/\.svg$/, ''));
const missing = existing.filter((f) => !names.has(f));
const extra = [...names].filter((f) => !existing.includes(f));
if (missing.length || extra.length) {
  console.error('✗ icons ไม่ตรงกับไฟล์เดิม', { missing, extra });
  process.exit(1);
}

for (const [k, draw] of icons)
  writeFileSync(path.join(OUT, 'icons', `${kebab(k)}.svg`), iconFile(draw, kebab(k)));
for (const [file, make] of Object.entries(lessonPictures))
  writeFileSync(path.join(OUT, file), make());
console.log(
  `✓ illustrations: icons ${icons.length} ภาพ · บทเรียน ${Object.keys(lessonPictures).length} ภาพ`,
);
