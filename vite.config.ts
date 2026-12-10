import { copyFileSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath, URL } from 'node:url';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig, type Plugin } from 'vite';
import { VitePWA } from 'vite-plugin-pwa';

/** Apply the global headers from public/_headers to `vite preview` so E2E tests run under the production CSP. */
function productionHeaders(): Record<string, string> {
  const text = readFileSync(new URL('./public/_headers', import.meta.url), 'utf8');
  const block = text.split(/\n(?=\S)/).find((b) => b.startsWith('/*\n')) ?? '';
  return Object.fromEntries(
    block
      .split('\n')
      .slice(1)
      .map((l) => l.trim())
      .filter(Boolean)
      .map((l) => [l.slice(0, l.indexOf(':')), l.slice(l.indexOf(':') + 1).trim()]),
  );
}

/**
 * GitHub Pages cannot send HTTP headers, so the build also carries the CSP as a <meta> tag
 * (docs/SECURITY.md). `frame-ancestors` is ignored in <meta>, so it is dropped there; the
 * header copy in public/_headers still applies on hosts that support it.
 */
function cspMeta(): Plugin {
  const csp = productionHeaders()['Content-Security-Policy'] ?? '';
  const content = csp
    .split(';')
    .map((d) => d.trim())
    .filter((d) => d && !d.startsWith('frame-ancestors'))
    .join('; ');
  return {
    name: 'skl-csp-meta',
    apply: 'build',
    transformIndexHtml: () => [
      {
        tag: 'meta',
        attrs: { 'http-equiv': 'Content-Security-Policy', content },
        injectTo: 'head-prepend',
      },
    ],
  };
}

/**
 * Site base path. `/` for local, preview and E2E; GitHub Pages builds set
 * BASE_PATH=/smart-kids-learning/ (docs/DEPLOYMENT.md).
 */
const base = (() => {
  const b = process.env.BASE_PATH?.trim() || '/';
  if (!/^\/([a-z0-9-]+\/)*$/i.test(b))
    throw new Error(`BASE_PATH must look like /name/ (got ${b})`);
  return b;
})();
/**
 * GitHub Pages has no SPA rewrite: unknown paths get 404.html. Serving the app shell there
 * makes deep links and refresh work (the service worker takes over after the first visit).
 */
function spa404(): Plugin {
  let outDir = 'dist';
  return {
    name: 'skl-spa-404',
    apply: 'build',
    configResolved: (c) => {
      outDir = c.build.outDir;
    },
    closeBundle: () => {
      if (base !== '/') copyFileSync(join(outDir, 'index.html'), join(outDir, '404.html'));
    },
  };
}

const escapeRe = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

export default defineConfig(({ mode }) => ({
  base,
  plugins: [
    react(),
    cspMeta(),
    spa404(),
    tailwindcss(),
    // docs/ARCHITECTURE.md §9 — generateSW, update only when the child agrees (never during an exam).
    VitePWA({
      // The engine playground is a test build; it never gets a service worker.
      disable: mode === 'playground',
      registerType: 'prompt',
      injectRegister: false,
      includeAssets: ['icons/favicon.svg', 'icons/apple-touch-icon.png'],
      manifest: {
        name: 'Smart Kids Learning · ทบทวนบทเรียน ป.3',
        short_name: 'Smart Kids',
        description: 'ทบทวนบทเรียนและฝึกทำข้อสอบ ป.3 ฟรี ไม่ต้องสมัคร',
        lang: 'th',
        dir: 'ltr',
        id: base,
        start_url: base,
        scope: base,
        display: 'standalone',
        orientation: 'any',
        background_color: '#f8fafc',
        theme_color: '#f8fafc',
        icons: [
          { src: `${base}icons/icon-192.png`, sizes: '192x192', type: 'image/png' },
          { src: `${base}icons/icon-512.png`, sizes: '512x512', type: 'image/png' },
          {
            src: `${base}icons/icon-maskable-512.png`,
            sizes: '512x512',
            type: 'image/png',
            purpose: 'maskable',
          },
        ],
      },
      workbox: {
        // App shell, every subject's content bundle, icons, Thai/Latin fonts and the Chinese subset font.
        globPatterns: [
          '**/*.{js,css,html,svg,png,webmanifest}',
          'assets/{prompt,sarabun,nunito}-{thai,latin,latin-ext}-*.woff2',
          'assets/noto-sans-sc-subset-*.woff2',
        ],
        maximumFileSizeToCacheInBytes: 3 * 1024 * 1024,
        navigateFallback: `${base}index.html`,
        // Files (e.g. /third-party-notices.txt) are not app routes.
        navigateFallbackDenylist: [new RegExp(`^${escapeRe(base)}dev/`), /\.[a-z0-9]+$/i],
        cleanupOutdatedCaches: true,
        clientsClaim: false,
        skipWaiting: false,
      },
    }),
  ],
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
  build: {
    target: 'es2022',
    sourcemap: false,
    // Never inline fonts as data: URIs — the production CSP only allows font-src 'self'.
    assetsInlineLimit: (file) => (/\.(woff2?|ttf|otf)$/.test(file) ? false : undefined),
  },
  server: { host: true },
  preview: { port: 4173, strictPort: true, headers: productionHeaders() },
}));
