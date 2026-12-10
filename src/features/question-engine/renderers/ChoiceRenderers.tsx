import type { McqQuestion, MultiSelectQuestion, TrueFalseQuestion } from '../types';
import { choiceClass, inputClass, ordered, type Mark } from './helpers';
import { ItemContent, MarkBadge, type RendererProps } from './shared';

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
      {ordered(q.options, order.options).map((o) => {
        const mark = optionMark(response === o.id, q.answer === o.id, !!result);
        return (
          <label key={o.id} className={choiceClass(locked, mark)}>
            <input
              type="radio"
              name={`${uid}-mcq`}
              value={o.id}
              checked={response === o.id}
              disabled={locked}
              onChange={() => onChange(o.id)}
              className={inputClass}
            />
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
          <label key={c.label} className={choiceClass(locked, mark) + ' justify-center text-xl'}>
            <input
              type="radio"
              name={`${uid}-tf`}
              checked={response === c.value}
              disabled={locked}
              onChange={() => onChange(c.value)}
              className={inputClass}
            />
            <span aria-hidden="true">{c.emoji}</span>
            <span className="font-display font-semibold">{c.label}</span>
            <MarkBadge mark={mark} />
          </label>
        );
      })}
    </div>
  );
}
