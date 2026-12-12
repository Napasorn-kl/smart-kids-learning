import { Fragment } from 'react';
import type { FillBlankQuestion } from '../types';
import { markClass, splitBlanks } from './helpers';
import { MarkBadge, type RendererProps } from './shared';
import { isNumericAnswer } from '../grading/normalize';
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
  const bank = q.blanks.filter((b) => b.wordBank).map((b) => blanks.get(b.id)!);
  const many = q.blanks.length > 1;
  return (
    <div className="grid gap-5">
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
          const box = cn(
            'mx-1 inline-block min-h-12 min-w-28 rounded-xl border-2 px-3 align-middle font-sans text-lg font-normal',
            markClass(mark, 'border-(--subj-strong)/40 bg-surface'),
          );
          return (
            <span key={i} className="inline-flex items-center gap-1 align-middle">
              {b.wordBank ? (
                // Shows the word picked from the chips below (the chips are the real control).
                <span
                  className={cn(
                    box,
                    'inline-flex items-center gap-1 border-dashed',
                    value[b.id] && 'border-solid',
                  )}
                >
                  {many && (
                    <span className="grid size-6 place-items-center rounded-full bg-(--subj-soft) text-sm font-bold text-(--subj-strong)">
                      {b.n}
                    </span>
                  )}
                  <span className={cn(!value[b.id] && 'text-muted')}>
                    {value[b.id] || '\u00a0?\u00a0'}
                  </span>
                </span>
              ) : (
                <input
                  id={`${uid}-blank-${b.id}`}
                  aria-label={`ช่องว่างที่ ${b.n}`}
                  disabled={locked}
                  className={cn(box, 'focus-visible:border-(--subj-strong)')}
                  type="text"
                  inputMode={
                    isNumericAnswer([b.answer, ...(b.acceptedAnswers ?? [])]) ? 'decimal' : 'text'
                  }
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
      {bank.map((b) => (
        <div
          key={b.id}
          role="radiogroup"
          aria-label={`ช่องว่างที่ ${b.n}`}
          className="flex flex-wrap items-center gap-2"
        >
          <span aria-hidden="true" className="text-sm font-semibold text-muted">
            {many ? `แตะคำสำหรับช่อง ${b.n}:` : 'แตะคำที่ถูก:'}
          </span>
          {b.wordBank!.map((w) => (
            <label
              key={w}
              lang={q.promptLang}
              className={cn(
                'flex min-h-12 min-w-16 items-center justify-center rounded-full border-2 border-line bg-surface px-5 text-lg font-semibold',
                'has-checked:border-(--subj-strong) has-checked:bg-(--subj-strong) has-checked:text-white',
                'has-focus-visible:outline-3 has-focus-visible:outline-focus',
                locked
                  ? 'cursor-default opacity-80'
                  : 'cursor-pointer hover:border-(--subj-strong) active:translate-y-0.5',
              )}
            >
              <input
                type="radio"
                className="sr-only"
                name={`${uid}-bank-${b.id}`}
                value={w}
                checked={value[b.id] === w}
                disabled={locked}
                onChange={() => set(b.id, w)}
              />
              {w}
            </label>
          ))}
        </div>
      ))}
    </div>
  );
}
