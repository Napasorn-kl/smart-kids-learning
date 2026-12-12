import type { AnyResponse, DisplayOrder, Question, ResponseMap } from './types';

/** FNV-1a 32-bit — turns a string seed into a number. */
export function hashSeed(s: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 0x01000193);
  }
  return h >>> 0;
}

/** mulberry32 PRNG — deterministic, so a resumed attempt keeps the same order. */
export function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function seededShuffle<T>(arr: readonly T[], seed: string | number): T[] {
  const rand = mulberry32(typeof seed === 'number' ? seed : hashSeed(seed));
  const out = [...arr];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [out[i], out[j]] = [out[j]!, out[i]!];
  }
  return out;
}

/** Options that refer to other options ("ถูกทุกข้อ", "ข้อ ก และ ข") must keep their order. */
const REFERS_TO_OTHERS =
  /ถูกทุกข้อ|ผิดทุกข้อ|ทุกข้อที่กล่าว|ถูกทั้ง|ผิดทั้ง|ไม่มีข้อใด|ข้อ\s*[ก-ฮ0-9]\s*(และ|หรือ|,)|^\s*[ก-ฮ]\s*(และ|,)\s*[ก-ฮ]|all of the above|none of the above|both [a-d] and/i;

export function mustKeepOptionOrder(q: Question): boolean {
  if (q.tags?.includes('keep-order')) return true;
  if (q.type !== 'mcq' && q.type !== 'multi_select') return false;
  return q.options.some((o) => REFERS_TO_OTHERS.test(o.text));
}

const keep = (q: Question) => q.tags?.includes('keep-order') ?? false;

/** Decide the on-screen order of options / right column / items for one attempt. */
export function displayOrder(q: Question, seed: string): DisplayOrder {
  const s = `${seed}:${q.id}`;
  switch (q.type) {
    case 'mcq':
    case 'multi_select': {
      const ids = q.options.map((o) => o.id);
      return { options: mustKeepOptionOrder(q) ? ids : seededShuffle(ids, s) };
    }
    // `keep-order` (worksheet mode): show the right column / items exactly as on the sheet.
    case 'matching':
    case 'picture_matching': {
      const ids = q.right.map((i) => i.id);
      return { right: keep(q) ? ids : seededShuffle(ids, s) };
    }
    case 'classification': {
      const ids = q.items.map((i) => i.id);
      return { items: keep(q) ? ids : seededShuffle(ids, s) };
    }
    case 'ordering': {
      const ids = q.items.map((i) => i.id);
      const shuffled = keep(q) ? ids : seededShuffle(ids, s);
      // Never start in the correct order — rotate by one if the shuffle produced it.
      if (shuffled.every((id, i) => id === q.answer[i])) shuffled.push(shuffled.shift()!);
      return { items: shuffled };
    }
    default:
      return {};
  }
}

/**
 * Starting response for a question. Only ordering has one (the shuffled order is
 * itself a complete answer); reading collects its sub-questions' starting responses.
 */
export function initialResponse(q: Question, seed: string): AnyResponse {
  if (q.type === 'ordering') return displayOrder(q, seed).items;
  if (q.type === 'reading') {
    const entries = q.questions
      .filter((sq) => sq.type === 'ordering')
      .map((sq) => [sq.id, displayOrder(sq, seed).items] as const);
    return entries.length ? (Object.fromEntries(entries) as ResponseMap['reading']) : undefined;
  }
  return undefined;
}
