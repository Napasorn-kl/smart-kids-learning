import { Fragment } from 'react';
import type { FillBlankQuestion } from '../types';
import { markClass, splitBlanks } from './helpers';
import { MarkBadge, type RendererProps } from './shared';
import { cn } from '@/lib/cn';

export function FillBlankRenderer({
  question: q,
  response,
  onChange,
  locked,
  result,
  uid,
}: RendererProps<FillBlankQuestion, Record<string, string>>) {
  const value = response ?? {};
  const set = (id: string, v: string) => onChange({ ...value, [id]: v });
  const blanks = new Map(q.blanks.map((b, i) => [b.id, { ...b, n: i + 1 }]));
  return (
    <p
      id={`${uid}-sentence`}
      lang={q.promptLang}
      className="font-display text-xl leading-[2.6] font-semibold whitespace-pre-line sm:text-2xl"
    >
      {splitBlanks(q.prompt).map((part, i) => {
        if (typeof part === 'string') return <Fragment key={i}>{part}</Fragment>;
        const b = blanks.get(part.blank);
        if (!b) return <Fragment key={i}>____</Fragment>;
        const ok = result?.parts?.[b.id];
        const mark = result ? (ok ? 'correct' : 'wrong') : undefined;
        const common = {
          id: `${uid}-blank-${b.id}`,
          'aria-label': `ช่องว่างที่ ${b.n}`,
          disabled: locked,
          className: cn(
            'mx-1 inline-block min-h-12 min-w-28 rounded-xl border-2 px-3 align-middle font-sans text-lg font-normal',
            'focus-visible:border-(--subj-strong)',
            markClass(mark, 'border-(--subj-strong)/40 bg-surface'),
          ),
        };
        return (
          <span key={i} className="inline-flex items-center gap-1 align-middle">
            {b.wordBank ? (
              <select
                {...common}
                value={value[b.id] ?? ''}
                onChange={(e) => set(b.id, e.target.value)}
              >
                <option value="">เลือก…</option>
                {b.wordBank.map((w) => (
                  <option key={w} value={w}>
                    {w}
                  </option>
                ))}
              </select>
            ) : (
              <input
                {...common}
                type="text"
                inputMode="text"
                autoComplete="off"
                autoCapitalize="off"
                spellCheck={false}
                size={Math.max(6, b.answer.length + 2)}
                value={value[b.id] ?? ''}
                onChange={(e) => set(b.id, e.target.value)}
              />
            )}
            {result && <MarkBadge mark={mark} />}
            {result && !ok && (
              <span className="text-base font-normal text-success">({b.answer})</span>
            )}
          </span>
        );
      })}
    </p>
  );
}
