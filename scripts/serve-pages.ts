/**
 * Serve dist-pages/ the way GitHub Pages does, for E2E (tests/e2e/pages.spec.ts):
 * - the site lives under /smart-kids-learning/
 * - no custom HTTP headers (the CSP comes from the <meta> tag)
 * - unknown paths get 404.html with status 404 (no SPA rewrite)
 */
import { createReadStream, existsSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { extname, join, normalize, resolve } from 'node:path';

const ROOT = resolve('dist-pages');
const BASE = '/smart-kids-learning/';
const PORT = Number(process.env.PORT ?? 4175);
const TYPES: Record<string, string> = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json',
  '.webmanifest': 'application/manifest+json',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.txt': 'text/plain; charset=utf-8',
};

function send(res: import('node:http').ServerResponse, file: string, status = 200) {
  res.writeHead(status, {
    'Content-Type': TYPES[extname(file)] ?? 'application/octet-stream',
    'Cache-Control': 'max-age=600',
  });
  createReadStream(file).pipe(res);
}

createServer((req, res) => {
  const path = decodeURIComponent(new URL(req.url ?? '/', 'http://x').pathname);
  if (path === '/' || path === BASE.slice(0, -1)) {
    res.writeHead(301, { Location: BASE }).end();
    return;
  }
  if (path.startsWith(BASE)) {
    let file = normalize(join(ROOT, path.slice(BASE.length)));
    if (file.startsWith(ROOT)) {
      if (existsSync(file) && statSync(file).isDirectory()) file = join(file, 'index.html');
      if (existsSync(file) && statSync(file).isFile()) return send(res, file);
    }
  }
  send(res, join(ROOT, '404.html'), 404);
}).listen(PORT, () => console.log(`GitHub Pages simulation on http://localhost:${PORT}${BASE}`));
