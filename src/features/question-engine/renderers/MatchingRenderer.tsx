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
  // Narrow screens: each word tile is as wide as its word (flex-basis = content) and
  // tiles flow onto the next row when there is no room — words never break inside.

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
        className={cn(corner, 'grid place-items-center text-sm font-bold text-white')}
        style={{ backgroundColor: PAIR_COLOURS[i % PAIR_COLOURS.length] }}
      >
        {i + 1}
      </span>
    );

  // The pair circle sits in the tile's corner, so the words get the whole tile width.
  const corner = 'absolute top-1.5 left-1.5 size-7 rounded-full';
  const tile =
    'relative flex min-h-14 w-full min-w-0 flex-wrap items-center gap-y-1 rounded-(--radius-control) border-2 py-2 pr-3 pl-10 text-left leading-snug';
  // Picture tiles in the narrow grid: circle in the corner, picture and word centred.
  const wordTile = 'justify-center px-2 pt-8 @xl:justify-start @xl:pt-2 @xl:pr-3 @xl:pl-10';

  // Layout follows the space the question really has (container query, in rem so the
  // "large text" setting counts too): narrow → words in a grid on top, meanings below
  // at full width; wide → the classic two columns side by side. Nothing overflows.
  return (
    <div className="@container">
      {!locked && (
        <p className="mb-3 text-sm text-muted">
          <span className="@xl:hidden">แตะคำด้านบน แล้วแตะความหมายที่เป็นคู่กันด้านล่าง</span>
          <span className="hidden @xl:inline">แตะคำทางซ้าย แล้วแตะคำที่เป็นคู่กันทางขวา</span>
        </p>
      )}
      <div className="grid gap-4 @xl:grid-cols-2 @xl:gap-6">
        <ul className="flex flex-wrap content-start gap-2 @xl:grid @xl:gap-3" aria-label="คำ">
          {q.left.map((l, i) => {
            const paired = pairs[l.id];
            const mark = result ? (result.parts?.[l.id] ? 'correct' : 'wrong') : undefined;
            return (
              <li key={l.id} className="flex max-w-full min-w-28 flex-[1_1_auto] @xl:min-w-0">
                <button
                  type="button"
                  disabled={locked}
                  aria-pressed={active === l.id}
                  aria-label={`${l.text}${paired ? ` (คู่กับ ${textOf(q.right, paired)})` : ''}`}
                  onClick={() => setActive(active === l.id ? null : l.id)}
                  className={cn(
                    tile,
                    l.media && wordTile,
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
                    <span className={cn(corner, 'border-2 border-dashed border-line')} />
                  )}
                  <ItemContent item={l} stack className="w-full" />
                  <MarkBadge mark={mark} />
                </button>
              </li>
            );
          })}
        </ul>
        <ul className="grid content-start gap-2 @xl:gap-3" aria-label="ความหมาย">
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
                  {owner && badge(leftIndex.get(owner))}
                  <ItemContent item={r} className="w-full" />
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
