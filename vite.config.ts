import { readFileSync } from 'node:fs';
import { fileURLToPath, URL } from 'node:url';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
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

export default defineConfig(({ mode }) => ({
  plugins: [
    react(),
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
        start_url: '/',
        scope: '/',
        display: 'standalone',
        orientation: 'any',
        background_color: '#f8fafc',
        theme_color: '#f8fafc',
        icons: [
          { src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png' },
          {
            src: '/icons/icon-maskable-512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'maskable',
          },
        ],
      },
      workbox: {
        // App shell, every subject's content bundle, icons, and the Thai/Latin fonts.
        globPatterns: [
          '**/*.{js,css,html,svg,png,webmanifest}',
          'assets/{prompt,sarabun,nunito}-{thai,latin,latin-ext}-*.woff2',
        ],
        // Chinese glyph files are many and large: cached the first time they are needed instead.
        runtimeCaching: [
          {
            urlPattern: /\/assets\/noto-sans-sc-.*\.woff2$/,
            handler: 'CacheFirst',
            options: {
              cacheName: 'fonts-zh',
              expiration: { maxEntries: 120 },
            },
          },
        ],
        maximumFileSizeToCacheInBytes: 3 * 1024 * 1024,
        navigateFallback: '/index.html',
        navigateFallbackDenylist: [/^\/dev\//],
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
