import { ArrowDown, ArrowUp } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import type { OrderingQuestion } from '../types';
import { markClass, ordered } from './helpers';
import { ItemContent, MarkBadge, type RendererProps } from './shared';
import { cn } from '@/lib/cn';

/** Reorder with ↑ / ↓ buttons — accessible alternative to drag & drop, easy on touch. */
export function OrderingRenderer({
  question: q,
  response,
  onChange,
  locked,
  result,
  order,
}: RendererProps<OrderingQuestion, string[]>) {
  const current = response ?? order.items ?? q.items.map((i) => i.id);
  const listRef = useRef<HTMLOListElement>(null);
  const [focus, setFocus] = useState<{ id: string; dir: 'up' | 'down' } | null>(null);
  const [announce, setAnnounce] = useState('');

  useEffect(() => {
    if (!focus) return;
    const btn =
      listRef.current?.querySelector<HTMLButtonElement>(
        `[data-item="${focus.id}"][data-dir="${focus.dir}"]:not(:disabled)`,
      ) ??
      listRef.current?.querySelector<HTMLButtonElement>(`[data-item="${focus.id}"]:not(:disabled)`);
    btn?.focus();
  }, [focus, current]);

  const move = (idx: number, delta: -1 | 1) => {
    const next = [...current];
    const target = idx + delta;
    [next[idx], next[target]] = [next[target]!, next[idx]!];
    const id = current[idx]!;
    onChange(next);
    setFocus({ id, dir: delta < 0 ? 'up' : 'down' });
    setAnnounce(`ย้าย ${q.items.find((i) => i.id === id)?.text} ไปลำดับที่ ${target + 1}`);
  };

  return (
    <div className="@container">
      {!locked && <p className="mb-3 text-sm text-muted">กดลูกศรขึ้น/ลง เพื่อเรียงลำดับ</p>}
      <ol ref={listRef} className="grid gap-3">
        {ordered(q.items, current).map((item, idx) => {
          const mark = result ? (result.parts?.[q.answer[idx]!] ? 'correct' : 'wrong') : undefined;
          return (
            <li
              key={item.id}
              className={cn(
                'flex min-h-14 items-center gap-2 rounded-(--radius-control) border-2 py-2 pr-1 pl-2 @sm:gap-3 @sm:pr-2 @sm:pl-3',
                markClass(mark),
              )}
            >
              <span className="grid size-8 shrink-0 place-items-center rounded-full bg-(--subj-soft) font-bold text-(--subj-strong) @sm:size-9">
                {idx + 1}
              </span>
              <ItemContent item={item} className="flex-1" />
              <MarkBadge mark={mark} />
              {!locked && (
                <span className="flex shrink-0 flex-col @sm:flex-row @sm:gap-1">
                  <button
                    type="button"
                    data-item={item.id}
                    data-dir="up"
                    disabled={idx === 0}
                    onClick={() => move(idx, -1)}
                    aria-label={`เลื่อน ${item.text} ขึ้น`}
                    className="grid size-11 place-items-center rounded-xl hover:bg-(--subj-soft) disabled:opacity-30 @sm:size-12"
                  >
                    <ArrowUp aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    data-item={item.id}
                    data-dir="down"
                    disabled={idx === current.length - 1}
                    onClick={() => move(idx, 1)}
                    aria-label={`เลื่อน ${item.text} ลง`}
                    className="grid size-11 place-items-center rounded-xl hover:bg-(--subj-soft) disabled:opacity-30 @sm:size-12"
                  >
                    <ArrowDown aria-hidden="true" />
                  </button>
                </span>
              )}
            </li>
          );
        })}
      </ol>
      <p aria-live="polite" className="sr-only">
        {announce}
      </p>
    </div>
  );
}
