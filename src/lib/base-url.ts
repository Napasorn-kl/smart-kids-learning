/**
 * The site can be served from a sub-path (GitHub Pages: `/smart-kids-learning/`).
 * Vite sets `import.meta.env.BASE_URL` from `base` (always ends with `/`).
 */
export const BASE_URL: string = import.meta.env.BASE_URL || '/';

/** Turn a root-relative path from content or code (`/illustrations/a.svg`) into a URL under the site base. */
export function withBase(path: string, base: string = BASE_URL): string {
  if (/^[a-z][a-z0-9+.-]*:/i.test(path)) return path;
  return base.replace(/\/+$/, '') + '/' + path.replace(/^\/+/, '');
}
