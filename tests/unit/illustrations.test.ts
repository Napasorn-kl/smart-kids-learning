import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { describe, expect, it } from 'vitest';

/**
 * Illustrations are hand-made SVGs served as <img>: keep them static, small and referenced
 * by a lesson (image block) or a question (media on the question or an answer item).
 */
const ROOT = join(__dirname, '../../public/illustrations');
const CONTENT = ['lessons', 'questions'].map((d) => join(__dirname, '../../content', d));

const walk = (dir: string): string[] =>
  readdirSync(dir).flatMap((n) => {
    const p = join(dir, n);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });

const svgs = walk(ROOT).filter((f) => f.endsWith('.svg'));
const contentText = CONTENT.flatMap(walk)
  .filter((f) => f.endsWith('.json'))
  .map((f) => readFileSync(f, 'utf8'))
  .join('\n');

describe('illustrations', () => {
  it('exist', () => {
    expect(svgs.length).toBeGreaterThanOrEqual(80);
  });

  it.each(svgs.map((f) => [relative(ROOT, f), f]))(
    '%s is static, self-contained and used by the content',
    (name, file) => {
      const svg = readFileSync(file, 'utf8');
      expect(svg.startsWith('<svg xmlns="http://www.w3.org/2000/svg"')).toBe(true);
      expect(svg).toMatch(/viewBox="0 0 \d+ \d+"/);
      // no scripts, event handlers, inline <style> (CSP), external links or embedded rasters
      expect(svg).not.toMatch(
        /<script|\son[a-z]+=|<style|<foreignObject|xlink:href|href="http|<image/i,
      );
      expect(statSync(file).size).toBeLessThan(40_000);
      expect(contentText).toContain(`/illustrations/${name}`);
    },
  );

  it('every referenced illustration exists', () => {
    const refs = new Set(contentText.match(/\/illustrations\/[a-z0-9/_.-]+\.svg/g) ?? []);
    const files = new Set(svgs.map((f) => `/illustrations/${relative(ROOT, f)}`));
    expect([...refs].filter((r) => !files.has(r))).toEqual([]);
  });
});
