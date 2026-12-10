import { describe, expect, it } from 'vitest';
import { withBase } from '@/lib/base-url';
import { buildShareUrl } from '@/lib/share';

describe('withBase', () => {
  it('keeps root-relative paths at the root by default', () => {
    expect(withBase('/illustrations/a.svg', '/')).toBe('/illustrations/a.svg');
  });
  it('prefixes the GitHub Pages sub-path', () => {
    const b = '/smart-kids-learning/';
    expect(withBase('/illustrations/a.svg', b)).toBe('/smart-kids-learning/illustrations/a.svg');
    expect(withBase('sw.js', b)).toBe('/smart-kids-learning/sw.js');
    expect(withBase('/', b)).toBe('/smart-kids-learning/');
  });
  it('leaves absolute URLs and data URIs alone', () => {
    expect(withBase('data:image/png;base64,AA', '/x/')).toBe('data:image/png;base64,AA');
    expect(withBase('https://example.org/a', '/x/')).toBe('https://example.org/a');
  });
  it('share URLs include the sub-path but no query or hash', () => {
    expect(
      buildShareUrl('/subjects/science?score=9#x', 'https://a.github.io', '/smart-kids-learning/'),
    ).toBe('https://a.github.io/smart-kids-learning/subjects/science');
  });
});
