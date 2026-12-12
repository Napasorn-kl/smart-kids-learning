import { cn } from '@/lib/cn';

export type Mark = 'correct' | 'wrong' | 'missed' | undefined;

/** Order `items` by a list of ids (falls back to source order). */
export function ordered<T extends { id: string }>(items: readonly T[], ids?: string[]): T[] {
  if (!ids) return [...items];
  const byId = new Map(items.map((i) => [i.id, i]));
  return ids.map((id) => byId.get(id)).filter((i): i is T => !!i);
}

/**
 * Border + background for a tile. Exactly one set is returned (cn() does not merge
 * conflicting utilities), so right/wrong colours always beat the default / selected look.
 */
export const markClass = (mark: Mark, fallback = 'border-line bg-surface') =>
  mark === 'correct' || mark === 'missed'
    ? 'border-success bg-success-soft'
    : mark === 'wrong'
      ? 'border-danger bg-danger-soft'
      : fallback;

/** Large selectable card wrapping a native radio/checkbox (keyboard + screen reader friendly). */
export const choiceClass = (locked: boolean, mark: Mark) =>
  cn(
    'flex min-h-14 w-full min-w-0 items-center gap-3 rounded-(--radius-control) border-2 px-3 py-3 text-left min-[400px]:px-4',
    'has-focus-visible:outline-3 has-focus-visible:outline-focus',
    !mark && 'has-checked:border-(--subj-strong) has-checked:bg-(--subj-soft)',
    !locked && 'cursor-pointer hover:border-(--subj-strong)/60 active:translate-y-0.5',
    locked && 'cursor-default',
    markClass(mark),
  );

export const inputClass = 'size-6 shrink-0 accent-(--subj-strong)';

/** Split "A {{1}} B {{2}}" → ['A ', {blank:'1'}, ' B ', {blank:'2'}]. */
export function splitBlanks(prompt: string): (string | { blank: string })[] {
  return prompt
    .split(/\{\{(\w+)\}\}/)
    .map((part, i) => (i % 2 === 1 ? { blank: part } : part))
    .filter((p) => p !== '');
}
