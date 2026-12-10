import { describe, expect, it } from 'vitest';
import { buildShareUrl, lineShareUrl } from '@/lib/share';

describe('share helpers', () => {
  it('strips query string and hash so no state leaks into shared URLs', () => {
    expect(buildShareUrl('/subjects/science?score=9#x', 'https://example.org')).toBe(
      'https://example.org/subjects/science',
    );
  });
  it('builds a LINE share link with encoded text', () => {
    expect(lineShareUrl('ทบทวน', 'https://a.b/c')).toBe(
      'https://line.me/R/share?text=' + encodeURIComponent('ทบทวน https://a.b/c'),
    );
  });
});
