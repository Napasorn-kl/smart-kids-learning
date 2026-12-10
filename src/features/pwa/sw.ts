import { useSyncExternalStore } from 'react';
import type { Workbox } from 'workbox-window';
import { BASE_URL, withBase } from '@/lib/base-url';

/**
 * Service-worker registration (docs/ARCHITECTURE.md §9).
 * A new version waits until the child presses "อัปเดต"; nothing ever reloads by itself.
 */
let wb: Workbox | undefined;
let waiting = false;
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());

export async function registerServiceWorker() {
  if (!import.meta.env.PROD || import.meta.env.MODE === 'playground') return;
  if (!('serviceWorker' in navigator)) return;
  const { Workbox } = await import('workbox-window');
  wb = new Workbox(withBase('/sw.js'), { scope: BASE_URL });
  wb.addEventListener('waiting', () => {
    waiting = true;
    emit();
  });
  await wb.register().catch(() => undefined);
}

/** Called only from the update banner's button — the child chose to update. */
export function applyUpdate() {
  if (!wb) return;
  wb.addEventListener('controlling', () => window.location.reload());
  wb.messageSkipWaiting();
}

export function useUpdateWaiting(): boolean {
  return useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
    () => waiting,
    () => false,
  );
}

export function useOnline(): boolean {
  return useSyncExternalStore(
    (l) => {
      window.addEventListener('online', l);
      window.addEventListener('offline', l);
      return () => {
        window.removeEventListener('online', l);
        window.removeEventListener('offline', l);
      };
    },
    () => navigator.onLine,
    () => true,
  );
}
