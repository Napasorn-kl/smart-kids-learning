const THAI_DIGITS = /[๐-๙]/g;
const ZERO_WIDTH = /[\u200b-\u200d\u2060\ufeff]/g;
const FULL_WIDTH = /[！-～]/g;
const EDGE_PUNCT = /^[\s"'“”‘’「」『』([]+|[\s.,!?;:。，！？；：、"'“”‘’「」『』)\]]+$/gu;
/** Spaces between Thai / CJK characters carry no meaning for a typed answer. */
const SCRIPT_GAP = /(?<=[฀-๿㐀-鿿])\s+(?=[฀-๿㐀-鿿])/gu;

/**
 * Normalise a typed answer before comparing (docs/ARCHITECTURE.md §5):
 * NFC, zero-width chars, Thai digits, full-width ASCII, "ํ + า" → "ำ", case,
 * repeated whitespace, leading/trailing punctuation, spaces inside Thai/Chinese text.
 */
export function normalizeAnswer(input: string): string {
  return input
    .normalize('NFC')
    .replace(ZERO_WIDTH, '')
    .replace(/ํา/g, 'ำ')
    .replace(THAI_DIGITS, (d) => String(d.charCodeAt(0) - 0x0e50))
    .replace(FULL_WIDTH, (c) => String.fromCharCode(c.charCodeAt(0) - 0xfee0))
    .replace(/\u3000/g, ' ')
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .replace(EDGE_PUNCT, '')
    .replace(SCRIPT_GAP, '')
    .trim();
}

export function matchesAny(input: string, accepted: readonly string[]): boolean {
  const n = normalizeAnswer(input);
  return n.length > 0 && accepted.some((a) => normalizeAnswer(a) === n);
}
