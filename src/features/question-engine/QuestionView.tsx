import { useMemo } from 'react';
import { displayOrder } from './order';
import { ClassificationRenderer } from './renderers/ClassificationRenderer';
import { McqRenderer, MultiSelectRenderer, TrueFalseRenderer } from './renderers/ChoiceRenderers';
import { FillBlankRenderer } from './renderers/FillBlankRenderer';
import { MatchingRenderer } from './renderers/MatchingRenderer';
import { OrderingRenderer } from './renderers/OrderingRenderer';
import { ShortAnswerRenderer } from './renderers/ShortAnswerRenderer';
import type { AnyResponse, GradeResult, Question, ResponseMap, SingleQuestion } from './types';
import { cn } from '@/lib/cn';
import { withBase } from '@/lib/base-url';

export interface QuestionViewProps {
  question: Question;
  response: AnyResponse;
  onChange: (next: AnyResponse) => void;
  /** Seed for option order (same seed → same order, e.g. when resuming). */
  seed: string;
  locked?: boolean;
  /** Pass only when answers may be revealed (never during an exam). */
  result?: GradeResult;
  /** Heading level for the prompt (reading sub-questions use a lower level). */
  level?: 2 | 3;
  /** Prefix shown before the prompt, e.g. "ข้อ 1". */
  label?: string;
}

function SingleBody({
  q,
  ...p
}: { q: SingleQuestion } & Omit<QuestionViewProps, 'question' | 'level' | 'label'> & {
    uid: string;
  }) {
  const order = useMemo(() => displayOrder(q, p.seed), [q, p.seed]);
  const common = { locked: !!p.locked, result: p.result, order, uid: p.uid };
  const on = p.onChange as (v: unknown) => void;
  switch (q.type) {
    case 'mcq':
      return <McqRenderer question={q} response={p.response as string} onChange={on} {...common} />;
    case 'multi_select':
      return (
        <MultiSelectRenderer
          question={q}
          response={p.response as string[]}
          onChange={on}
          {...common}
        />
      );
    case 'true_false':
      return (
        <TrueFalseRenderer
          question={q}
          response={p.response as boolean}
          onChange={on}
          {...common}
        />
      );
    case 'fill_blank':
      return (
        <FillBlankRenderer
          question={q}
          response={p.response as ResponseMap['fill_blank']}
          onChange={on}
          {...common}
        />
      );
    case 'matching':
    case 'picture_matching':
      return (
        <MatchingRenderer
          question={q}
          response={p.response as ResponseMap['matching']}
          onChange={on}
          {...common}
        />
      );
    case 'ordering':
      return (
        <OrderingRenderer
          question={q}
          response={p.response as string[]}
          onChange={on}
          {...common}
        />
      );
    case 'classification':
      return (
        <ClassificationRenderer
          question={q}
          response={p.response as ResponseMap['classification']}
          onChange={on}
          {...common}
        />
      );
    case 'short_answer':
      return (
        <ShortAnswerRenderer
          question={q}
          response={p.response as ResponseMap['short_answer']}
          onChange={on}
          {...common}
        />
      );
  }
}

/** Renders any question type. Stateless: the parent owns `response` and `result`. */
export function QuestionView(props: QuestionViewProps) {
  const { question: q, level = 2, label } = props;
  const uid = `q-${q.id}`;
  const Heading = level === 2 ? 'h2' : 'h3';
  const promptClass = cn(
    'font-display font-semibold',
    level === 2 ? 'text-xl sm:text-2xl' : 'text-lg sm:text-xl',
    q.promptLang === 'zh' && 'font-zh',
  );

  const prompt = (
    <Heading id={`${uid}-prompt`} className={promptClass}>
      {label && <span className="mr-2 text-(--subj-strong)">{label}</span>}
      {q.type === 'fill_blank' ? (
        <span>เติมคำในช่องว่าง</span>
      ) : (
        <span lang={q.promptLang} className="whitespace-pre-line">
          {q.prompt}
        </span>
      )}
    </Heading>
  );

  const media = q.media && (
    <img
      src={withBase(q.media.src)}
      alt={q.media.alt}
      className="mx-auto max-h-64 rounded-(--radius-card) object-contain"
    />
  );

  if (q.type === 'reading') {
    const value = (props.response ?? {}) as ResponseMap['reading'];
    return (
      <section aria-labelledby={`${uid}-prompt`} className="grid gap-5">
        {prompt}
        {media}
        <article
          lang={q.passage.lang}
          className="rounded-(--radius-card) border-2 border-(--subj-soft) bg-surface p-5 text-lg leading-relaxed"
        >
          <h3 className="mb-2 font-display text-xl font-semibold">{q.passage.title}</h3>
          <p className="whitespace-pre-line">{q.passage.text}</p>
        </article>
        <ol className="grid gap-6">
          {q.questions.map((sq, i) => (
            <li key={sq.id}>
              <QuestionView
                question={sq}
                level={3}
                label={`${i + 1}.`}
                seed={props.seed}
                locked={props.locked}
                result={props.result?.sub?.[sq.id]}
                response={value[sq.id]}
                onChange={(v) => props.onChange({ ...value, [sq.id]: v } as AnyResponse)}
              />
            </li>
          ))}
        </ol>
      </section>
    );
  }

  return (
    <section aria-labelledby={`${uid}-prompt`} className="grid gap-5">
      {prompt}
      {media}
      <SingleBody q={q} {...props} uid={uid} />
    </section>
  );
}
