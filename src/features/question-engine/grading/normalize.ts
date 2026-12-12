const THAI_DIGITS = /[๐-๙]/g;
const ZERO_WIDTH = /[\u200b-\u200d\u2060\ufeff]/g;
const FULL_WIDTH = /[！-～]/g;
const EDGE_PUNCT = /^[\s"'“”‘’「」『』([]+|[\s.,!?;:。，！？；：、"'“”‘’「」『』)\]]+$/gu;
/** Spaces between Thai / CJK characters carry no meaning for a typed answer. */
const SCRIPT_GAP = /(?<=[฀-๿㐀-鿿])\s+(?=[฀-๿㐀-鿿])/gu;

/** A plain number (after normalising): "1,054" / "1054", "244.50" / "244.5". */
const NUMBER = /^\d+(?:\.\d+)?$/;

/** Thousands separators and trailing decimal zeros carry no meaning in a typed number. */
function canonicalNumber(s: string): string {
  const n = s.replace(/(?<=\d),(?=\d{3}(?!\d))/g, '');
  if (!NUMBER.test(n)) return s;
  return n.includes('.') ? n.replace(/0+$/, '').replace(/\.$/, '') : n;
}

/** True when every accepted answer is a number, so the blank can show a number keypad. */
export const isNumericAnswer = (answers: readonly string[]) =>
  answers.length > 0 && answers.every((a) => NUMBER.test(canonicalNumber(normalizeAnswer(a))));

/**
 * Normalise a typed answer before comparing (docs/ARCHITECTURE.md §5):
 * NFC, zero-width chars, Thai digits, full-width ASCII, "ํ + า" → "ำ", case,
 * repeated whitespace, leading/trailing punctuation, spaces inside Thai/Chinese text,
 * and for a plain number its thousands separators and trailing decimal zeros.
 */
export function normalizeAnswer(input: string): string {
  return canonicalNumber(normalizeText(input));
}

function normalizeText(input: string): string {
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
