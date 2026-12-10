import type { ClassificationQuestion } from '../types';
import { markClass, ordered } from './helpers';
import { ItemContent, MarkBadge, type RendererProps } from './shared';
import { cn } from '@/lib/cn';

/** Each item gets a row of category buttons (radio group) — tap to sort. */
export function ClassificationRenderer({
  question: q,
  response,
  onChange,
  locked,
  result,
  order,
  uid,
}: RendererProps<ClassificationQuestion, Record<string, string>>) {
  const value = response ?? {};
  return (
    <div className="grid gap-3">
      {ordered(q.items, order.items).map((item) => {
        const mark = result ? (result.parts?.[item.id] ? 'correct' : 'wrong') : undefined;
        const correctLabel = q.categories.find((c) => c.id === q.answer[item.id])?.label;
        return (
          <fieldset
            key={item.id}
            className={cn('rounded-(--radius-control) border-2 p-3', markClass(mark))}
          >
            <legend className="sr-only">{item.text}</legend>
            <div className="mb-2 flex items-center gap-2 font-semibold" aria-hidden="true">
              <ItemContent item={item} />
              <MarkBadge mark={mark} />
            </div>
            <div className="flex flex-wrap gap-2">
              {q.categories.map((c) => (
                <label
                  key={c.id}
                  className={cn(
                    'flex min-h-12 items-center gap-2 rounded-full border-2 border-line px-4',
                    'has-checked:border-(--subj-strong) has-checked:bg-(--subj-soft) has-focus-visible:outline-3 has-focus-visible:outline-focus',
                    !locked && 'cursor-pointer hover:border-(--subj-strong)/60',
                  )}
                >
                  <input
                    type="radio"
                    name={`${uid}-cls-${item.id}`}
                    checked={value[item.id] === c.id}
                    disabled={locked}
                    onChange={() => onChange({ ...value, [item.id]: c.id })}
                    className="size-5 accent-(--subj-strong)"
                  />
                  {c.label}
                </label>
              ))}
            </div>
            {result && mark === 'wrong' && (
              <p className="mt-2 text-sm text-success">คำตอบที่ถูก: {correctLabel}</p>
            )}
          </fieldset>
        );
      })}
    </div>
  );
}
