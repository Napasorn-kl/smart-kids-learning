import { useState } from 'react';
import type { MatchingQuestion } from '../types';
import { markClass, ordered } from './helpers';
import { ItemContent, MarkBadge, type RendererProps } from './shared';
import { cn } from '@/lib/cn';

const PAIR_COLOURS = ['#4338ca', '#b45309', '#047857', '#be185d', '#1d4ed8', '#6d28d9', '#92400e'];

/**
 * Tap-to-pair: tap a left item, then tap its partner on the right.
 * Plain buttons → works with touch, mouse, keyboard and screen readers.
 */
export function MatchingRenderer({
  question: q,
  response,
  onChange,
  locked,
  result,
  order,
}: RendererProps<MatchingQuestion, Record<string, string>>) {
  const pairs = response ?? {};
  const [active, setActive] = useState<string | null>(null);
  const [announce, setAnnounce] = useState('');
  const right = ordered(q.right, order.right);
  const leftIndex = new Map(q.left.map((l, i) => [l.id, i]));
  const ownerOf = (rightId: string) => Object.keys(pairs).find((l) => pairs[l] === rightId);
  const textOf = (items: typeof q.left, id: string) => items.find((i) => i.id === id)?.text ?? '';

  const pickRight = (rightId: string) => {
    if (!active) return;
    const next = { ...pairs };
    if (next[active] === rightId) {
      delete next[active];
      setAnnounce(`ยกเลิกคู่ของ ${textOf(q.left, active)}`);
    } else {
      const prev = ownerOf(rightId);
      if (prev) delete next[prev];
      next[active] = rightId;
      setAnnounce(`จับคู่ ${textOf(q.left, active)} กับ ${textOf(q.right, rightId)} แล้ว`);
    }
    onChange(next);
    setActive(null);
  };

  const badge = (i: number | undefined) =>
    i === undefined ? null : (
      <span
        aria-hidden="true"
        className="grid size-8 shrink-0 place-items-center rounded-full text-sm font-bold text-white"
        style={{ backgroundColor: PAIR_COLOURS[i % PAIR_COLOURS.length] }}
      >
        {i + 1}
      </span>
    );

  const tile =
    'flex min-h-14 w-full items-center gap-3 rounded-(--radius-control) border-2 px-3 py-2 text-left';

  return (
    <div>
      {!locked && <p className="mb-3 text-sm text-muted">แตะคำทางซ้าย แล้วแตะคำที่เป็นคู่กันทางขวา</p>}
      <div className="grid grid-cols-2 gap-3 sm:gap-6">
        <ul className="grid content-start gap-3" aria-label="ด้านซ้าย">
          {q.left.map((l, i) => {
            const paired = pairs[l.id];
            const mark = result ? (result.parts?.[l.id] ? 'correct' : 'wrong') : undefined;
            return (
              <li key={l.id}>
                <button
                  type="button"
                  disabled={locked}
                  aria-pressed={active === l.id}
                  aria-label={`${l.text}${paired ? ` (คู่กับ ${textOf(q.right, paired)})` : ''}`}
                  onClick={() => setActive(active === l.id ? null : l.id)}
                  className={cn(
                    tile,
                    active === l.id && 'ring-2 ring-(--subj-strong)',
                    !locked && 'hover:border-(--subj-strong)/60',
                    markClass(
                      mark,
                      active === l.id
                        ? 'border-(--subj-strong) bg-(--subj-soft)'
                        : 'border-line bg-surface',
                    ),
                  )}
                >
                  {paired ? (
                    badge(i)
                  ) : (
                    <span className="size-8 shrink-0 rounded-full border-2 border-dashed border-line" />
                  )}
                  <ItemContent item={l} />
                  <MarkBadge mark={mark} />
                </button>
              </li>
            );
          })}
        </ul>
        <ul className="grid content-start gap-3" aria-label="ด้านขวา">
          {right.map((r) => {
            const owner = ownerOf(r.id);
            return (
              <li key={r.id}>
                <button
                  type="button"
                  disabled={locked || !active}
                  aria-label={`${r.text}${owner ? ` (คู่กับ ${textOf(q.left, owner)})` : ''}`}
                  onClick={() => pickRight(r.id)}
                  className={cn(
                    tile,
                    active && !locked
                      ? 'border-(--subj-strong)/50 bg-surface hover:bg-(--subj-soft)'
                      : 'border-line bg-surface',
                    'disabled:cursor-default',
                  )}
                >
                  {owner ? badge(leftIndex.get(owner)) : <span className="size-8 shrink-0" />}
                  <ItemContent item={r} />
                </button>
              </li>
            );
          })}
        </ul>
      </div>
      <p aria-live="polite" className="sr-only">
        {announce}
      </p>
    </div>
  );
}
