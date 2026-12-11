import { ArrowDown, ArrowRight } from 'lucide-react';
import { MixedText } from '@/components/ui/MixedText';
import type { Lesson } from '@/schemas/content';

type Block = Lesson['blocks'][number];
type CardsBlock = Extract<Block, { type: 'cards' }>;
type StepsBlock = Extract<Block, { type: 'steps' }>;

/** Soft, friendly tones cycled per card so a grid reads like a poster, not a table. */
const TONES = [
  'bg-amber-50 border-amber-300 [--badge:var(--color-amber-700)]',
  'bg-sky-50 border-sky-300 [--badge:var(--color-sky-700)]',
  'bg-emerald-50 border-emerald-300 [--badge:var(--color-emerald-700)]',
  'bg-rose-50 border-rose-300 [--badge:var(--color-rose-700)]',
  'bg-violet-50 border-violet-300 [--badge:var(--color-violet-700)]',
  'bg-orange-50 border-orange-300 [--badge:var(--color-orange-700)]',
] as const;

function Badge({ emoji, n }: { emoji?: string; n: number }) {
  return emoji ? (
    <span
      className="grid size-14 shrink-0 place-items-center rounded-2xl bg-surface text-4xl shadow-(--shadow-card)"
      aria-hidden="true"
    >
      {emoji}
    </span>
  ) : (
    <span
      className="grid size-11 shrink-0 place-items-center rounded-full bg-(--badge) font-display text-xl font-bold text-white"
      aria-hidden="true"
    >
      {n}
    </span>
  );
}

/** Infographic grid: one colourful card per idea, big picture/number, short text. */
export function InfoCards({ block }: { block: CardsBlock }) {
  const cols =
    block.items.length === 2 || block.items.length === 4
      ? 'sm:grid-cols-2'
      : 'sm:grid-cols-2 lg:grid-cols-3';
  return (
    <section className="grid gap-3" aria-label={block.title}>
      {block.title && (
        <h4 className="font-display text-lg font-semibold">
          <MixedText text={block.title} />
        </h4>
      )}
      <ul className={`grid gap-3 ${cols}`}>
        {block.items.map((it, i) => (
          <li
            key={it.title}
            className={`flex gap-3 rounded-(--radius-card) border-2 p-4 ${TONES[i % TONES.length]}`}
          >
            <Badge emoji={it.emoji} n={i + 1} />
            <div className="min-w-0">
              <p className="font-display text-lg leading-snug font-semibold">
                <MixedText text={it.title} />
              </p>
              {it.text && (
                <p className="mt-1 text-lg">
                  <MixedText text={it.text} />
                </p>
              )}
              {it.points && (
                <ul className="mt-1 list-disc space-y-0.5 pl-5 text-lg">
                  {it.points.map((p) => (
                    <li key={p}>
                      <MixedText text={p} />
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** Numbered steps with arrows: down on phones, across (wrapping) on wider screens. */
export function InfoSteps({ block }: { block: StepsBlock }) {
  return (
    <section className="grid gap-3" aria-label={block.title}>
      {block.title && (
        <h4 className="font-display text-lg font-semibold">
          <MixedText text={block.title} />
        </h4>
      )}
      <ol className="flex flex-col items-stretch gap-1 md:flex-row md:flex-wrap md:items-stretch">
        {block.items.map((it, i) => (
          <li key={it.title} className="flex flex-col items-center gap-1 md:flex-row md:flex-1">
            <div
              className={`flex w-full flex-1 items-start gap-3 rounded-(--radius-card) border-2 p-4 md:flex-col md:items-center md:text-center ${TONES[i % TONES.length]}`}
            >
              <span className="grid size-11 shrink-0 place-items-center rounded-full bg-(--badge) font-display text-xl font-bold text-white">
                <span className="sr-only">ขั้นที่ </span>
                {i + 1}
              </span>
              <div className="min-w-0">
                <p className="font-display text-lg leading-snug font-semibold">
                  {it.emoji && (
                    <span className="mr-1" aria-hidden="true">
                      {it.emoji}
                    </span>
                  )}
                  <MixedText text={it.title} />
                </p>
                {it.text && (
                  <p className="mt-1">
                    <MixedText text={it.text} />
                  </p>
                )}
              </div>
            </div>
            {i < block.items.length - 1 && (
              <>
                <ArrowDown className="size-6 shrink-0 text-muted md:hidden" aria-hidden="true" />
                <ArrowRight
                  className="hidden size-6 shrink-0 text-muted md:block"
                  aria-hidden="true"
                />
              </>
            )}
          </li>
        ))}
      </ol>
    </section>
  );
}
