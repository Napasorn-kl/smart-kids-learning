import type { McqQuestion, MultiSelectQuestion, TrueFalseQuestion } from '../types';
import { choiceClass, inputClass, ordered, type Mark } from './helpers';
import { ItemContent, MarkBadge, type RendererProps } from './shared';
import { cn } from '@/lib/cn';

/** Thai exam-style option letters (ก ข ค ง …). */
const LETTERS = ['ก', 'ข', 'ค', 'ง', 'จ', 'ฉ', 'ช', 'ซ'];

function optionMark(selected: boolean, isAnswer: boolean, show: boolean): Mark {
  if (!show) return undefined;
  if (selected) return isAnswer ? 'correct' : 'wrong';
  return isAnswer ? 'missed' : undefined;
}

export function McqRenderer({
  question: q,
  response,
  onChange,
  locked,
  result,
  order,
  uid,
}: RendererProps<McqQuestion, string>) {
  return (
    <div role="radiogroup" aria-labelledby={`${uid}-prompt`} className="grid gap-3">
      {ordered(q.options, order.options).map((o, i) => {
        const mark = optionMark(response === o.id, q.answer === o.id, !!result);
        return (
          <label key={o.id} className={cn(choiceClass(locked, mark), 'group')}>
            {/* Native radio kept for keyboard + screen readers; the ก ข ค ง badge shows the state. */}
            <input
              type="radio"
              name={`${uid}-mcq`}
              value={o.id}
              checked={response === o.id}
              disabled={locked}
              onChange={() => onChange(o.id)}
              className="sr-only"
            />
            <span
              aria-hidden="true"
              className="grid size-9 shrink-0 place-items-center rounded-full border-2 border-(--subj-strong)/40 min-[400px]:size-10 font-display text-lg font-bold text-(--subj-strong) group-has-checked:border-(--subj-strong) group-has-checked:bg-(--subj-strong) group-has-checked:text-white"
            >
              {LETTERS[i] ?? i + 1}
            </span>
            <ItemContent item={o} />
            <MarkBadge mark={mark} />
          </label>
        );
      })}
    </div>
  );
}

export function MultiSelectRenderer({
  question: q,
  response,
  onChange,
  locked,
  result,
  order,
  uid,
}: RendererProps<MultiSelectQuestion, string[]>) {
  const chosen = response ?? [];
  const toggle = (id: string) =>
    onChange(chosen.includes(id) ? chosen.filter((c) => c !== id) : [...chosen, id]);
  return (
    <fieldset className="grid gap-3">
      <legend className="mb-2 text-sm font-semibold text-muted">เลือกได้มากกว่า 1 ข้อ</legend>
      {ordered(q.options, order.options).map((o) => {
        const mark = optionMark(chosen.includes(o.id), q.answer.includes(o.id), !!result);
        return (
          <label key={o.id} className={choiceClass(locked, mark)}>
            <input
              type="checkbox"
              name={`${uid}-multi`}
              value={o.id}
              checked={chosen.includes(o.id)}
              disabled={locked}
              onChange={() => toggle(o.id)}
              className={inputClass}
            />
            <ItemContent item={o} />
            <MarkBadge mark={mark} />
          </label>
        );
      })}
    </fieldset>
  );
}

export function TrueFalseRenderer({
  question: q,
  response,
  onChange,
  locked,
  result,
  uid,
}: RendererProps<TrueFalseQuestion, boolean>) {
  const choices = [
    { value: true, label: 'ถูก', emoji: '⭕' },
    { value: false, label: 'ผิด', emoji: '❌' },
  ];
  return (
    <div role="radiogroup" aria-labelledby={`${uid}-prompt`} className="grid grid-cols-2 gap-3">
      {choices.map((c) => {
        const mark = optionMark(response === c.value, q.answer === c.value, !!result);
        return (
          <label
            key={c.label}
            className={cn(
              choiceClass(locked, mark),
              'min-h-20 flex-wrap justify-center gap-x-2 text-xl min-[400px]:text-2xl',
            )}
          >
            <input
              type="radio"
              name={`${uid}-tf`}
              checked={response === c.value}
              disabled={locked}
              onChange={() => onChange(c.value)}
              className={inputClass}
            />
            <span aria-hidden="true" className="text-2xl min-[400px]:text-3xl">
              {c.emoji}
            </span>
            <span className="font-display font-semibold">{c.label}</span>
            <MarkBadge mark={mark} />
          </label>
        );
      })}
    </div>
  );
}
