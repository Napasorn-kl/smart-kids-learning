import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { describe, expect, it } from 'vitest';

/** Lesson illustrations are hand-made SVGs served as <img>: keep them static, small and referenced. */
const ROOT = join(__dirname, '../../public/illustrations');
const LESSONS = join(__dirname, '../../content/lessons');

const walk = (dir: string): string[] =>
  readdirSync(dir).flatMap((n) => {
    const p = join(dir, n);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });

const svgs = walk(ROOT).filter((f) => f.endsWith('.svg'));
const lessonText = walk(LESSONS)
  .filter((f) => f.endsWith('.json'))
  .map((f) => readFileSync(f, 'utf8'))
  .join('\n');

describe('illustrations', () => {
  it('exist', () => {
    expect(svgs.length).toBeGreaterThanOrEqual(18);
  });

  it.each(svgs.map((f) => [relative(ROOT, f), f]))(
    '%s is static, self-contained and used by a lesson',
    (name, file) => {
      const svg = readFileSync(file, 'utf8');
      expect(svg.startsWith('<svg xmlns="http://www.w3.org/2000/svg"')).toBe(true);
      expect(svg).toMatch(/viewBox="0 0 \d+ \d+"/);
      // no scripts, event handlers, inline <style> (CSP), external links or embedded rasters
      expect(svg).not.toMatch(
        /<script|\son[a-z]+=|<style|<foreignObject|xlink:href|href="http|<image/i,
      );
      expect(statSync(file).size).toBeLessThan(40_000);
      expect(lessonText).toContain(`/illustrations/${name}`);
    },
  );
});
