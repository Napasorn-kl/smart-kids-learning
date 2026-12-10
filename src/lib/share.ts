import { BASE_URL, withBase } from '@/lib/base-url';

/** Share helpers — URLs never contain scores, answers or profile data. */
export type ShareResult = 'shared' | 'copied' | 'cancelled' | 'failed';

export function buildShareUrl(path: string, origin = window.location.origin, base = BASE_URL) {
  const url = new URL(withBase(path, base), origin);
  url.search = '';
  url.hash = '';
  return url.toString();
}

export function lineShareUrl(text: string, url: string) {
  return `https://line.me/R/share?text=${encodeURIComponent(`${text} ${url}`)}`;
}

export async function shareOrCopy(title: string, text: string, url: string): Promise<ShareResult> {
  if (typeof navigator.share === 'function') {
    try {
      await navigator.share({ title, text, url });
      return 'shared';
    } catch (e) {
      if ((e as DOMException).name === 'AbortError') return 'cancelled';
    }
  }
  return copyText(url);
}

export async function copyText(text: string): Promise<ShareResult> {
  try {
    await navigator.clipboard.writeText(text);
    return 'copied';
  } catch {
    return 'failed';
  }
}
