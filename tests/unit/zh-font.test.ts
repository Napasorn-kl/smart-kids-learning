import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

const CJK = new RegExp('[\\u3000-\\u303f\\u4e00-\\u9fff\\uf900-\\ufaff\\uff00-\\uffef]', 'gu');
const files = (dir: string): string[] =>
  readdirSync(dir).flatMap((n) => {
    const p = join(dir, n);
    return statSync(p).isDirectory() ? files(p) : p.endsWith('.json') ? [p] : [];
  });

describe('Chinese font subset', () => {
  it('covers every Chinese character in content (else run scripts/subset-zh-font.py)', () => {
    const covered = new Set(readFileSync('src/assets/fonts/noto-sans-sc-subset.chars.txt', 'utf8'));
    const missing = new Set<string>();
    for (const f of files('content'))
      for (const c of readFileSync(f, 'utf8').match(CJK) ?? []) if (!covered.has(c)) missing.add(c);
    expect([...missing].join('')).toBe('');
  });
});
