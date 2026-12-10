import { Check, CircleDashed, Clock, PencilLine, Star, X } from 'lucide-react';
import type { ReactNode } from 'react';
import { formatDuration, praise, summarize, weakTopics, type AnsweredItem } from './summary';
import { Card } from '@/components/ui/Card';
import { Mascot } from '@/components/ui/Mascot';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { FeedbackPanel, QuestionView } from '@/features/question-engine';
import { ButtonLink } from '@/components/ui/Button';
import { starsFor } from '@/features/session/reducer';
import { topicTitle } from '@/lib/catalog';
import { cn } from '@/lib/cn';

interface Props {
  title: string;
  items: AnsweredItem[];
  seed: string;
  durationMs?: number;
  /** Shown when time ran out (exam). */
  note?: string;
  actions: ReactNode;
}

const STATUS = {
  correct: { label: 'ถูก', icon: Check, cls: 'bg-success text-white' },
  partial: { label: 'ถูกบางส่วน', icon: Check, cls: 'bg-warn text-white' },
  incorrect: { label: 'ไม่ถูก', icon: X, cls: 'bg-danger text-white' },
  unanswered: { label: 'ไม่ได้ตอบ', icon: CircleDashed, cls: 'bg-line text-ink' },
  manual: { label: 'ตรวจเอง', icon: PencilLine, cls: 'bg-brand-soft text-brand' },
} as const;

export function ResultsView({ title, items, seed, durationMs, note, actions }: Props) {
  const s = summarize(items);
  const weak = weakTopics(s);
  const stats = [
    { label: 'ถูก', value: s.correct },
    ...(s.partial ? [{ label: 'ถูกบางส่วน', value: s.partial }] : []),
    { label: 'ไม่ถูก', value: s.incorrect },
    { label: 'ไม่ได้ตอบ', value: s.unanswered },
    ...(s.manual ? [{ label: 'ตรวจเอง (ไม่คิดคะแนน)', value: s.manual }] : []),
  ];

  return (
    <div className="grid gap-6">
      <Card className="grid gap-4 text-center sm:grid-cols-[auto_1fr] sm:text-left">
        <Mascot mood={s.percent >= 50 ? 'happy' : 'thinking'} className="mx-auto size-28" />
        <div className="grid gap-1">
          <h2 className="text-2xl font-bold">{title}</h2>
          {note && <p className="font-semibold text-warn">{note}</p>}
          <p className="font-display text-5xl font-bold text-(--subj-strong) tabular-nums">
            {s.score}
            <span className="text-2xl text-muted">/{s.maxScore} คะแนน</span>
          </p>
          <p className="text-xl font-semibold">
            {s.percent}% · {praise(s.percent)}
          </p>
          <EarnedStars n={starsFor(s)} />
          {durationMs !== undefined && (
            <p className="flex items-center justify-center gap-1 text-muted sm:justify-start">
              <Clock className="size-4" aria-hidden="true" /> ใช้เวลา {formatDuration(durationMs)}
            </p>
          )}
        </div>
      </Card>

      {/* Next step first, so the child does not have to scroll past the numbers. */}
      <div className="flex flex-wrap justify-center gap-3 sm:justify-start">{actions}</div>

      <dl className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {stats.map((st) => (
          <div
            key={st.label}
            className="rounded-(--radius-control) bg-surface p-4 text-center shadow-(--shadow-card)"
          >
            <dt className="text-sm text-muted">{st.label}</dt>
            <dd className="font-display text-3xl font-bold tabular-nums">{st.value}</dd>
          </div>
        ))}
      </dl>

      {s.byTopic.length > 1 && (
        <Card>
          <h3 className="mb-3 text-lg font-semibold">คะแนนรายหัวข้อ</h3>
          <ul className="grid gap-3">
            {s.byTopic.map((t) => {
              const subjectId = items.find((i) => i.question.topicId === t.topicId)!.question
                .subjectId;
              const name = topicTitle(subjectId, t.topicId);
              return (
                <li key={t.topicId} className="grid gap-1">
                  <span className="flex justify-between gap-2">
                    <span>{name}</span>
                    <span className="font-semibold tabular-nums">
                      {t.score}/{t.maxScore}
                    </span>
                  </span>
                  <ProgressBar value={t.score} max={t.maxScore} label={`คะแนนหัวข้อ ${name}`} />
                </li>
              );
            })}
          </ul>
        </Card>
      )}

      {weak.length > 0 && (
        <Card className="bg-(--subj-soft)">
          <h3 className="mb-2 text-lg font-semibold">หัวข้อที่ควรฝึกเพิ่ม</h3>
          <ul className="flex flex-wrap gap-2">
            {weak.map((t) => {
              const subjectId = items.find((i) => i.question.topicId === t.topicId)!.question
                .subjectId;
              return (
                <li key={t.topicId}>
                  <ButtonLink to={`/practice/${subjectId}/${t.topicId}`} variant="secondary">
                    {topicTitle(subjectId, t.topicId)}
                  </ButtonLink>
                </li>
              );
            })}
          </ul>
        </Card>
      )}

      <section aria-labelledby="answers-heading" className="grid gap-3">
        <h3 id="answers-heading" className="text-lg font-semibold">
          เฉลยรายข้อ
        </h3>
        {items.map(({ question, response, result }, i) => {
          const st = STATUS[result.status];
          return (
            <details
              key={question.id}
              data-subject={question.subjectId}
              className="rounded-(--radius-control) bg-surface shadow-(--shadow-card)"
            >
              <summary className="flex min-h-14 cursor-pointer items-center gap-3 px-4 py-2">
                <span className="font-semibold">ข้อ {i + 1}</span>
                <span className="line-clamp-1 flex-1 text-muted" lang={question.promptLang}>
                  {question.type === 'fill_blank' ? 'เติมคำในช่องว่าง' : question.prompt}
                </span>
                <span
                  className={cn(
                    'inline-flex shrink-0 items-center gap-1 rounded-full px-2 py-0.5 text-sm font-semibold',
                    st.cls,
                  )}
                >
                  <st.icon className="size-4" aria-hidden="true" />
                  {st.label}
                </span>
              </summary>
              <div className="grid gap-4 border-t border-line p-4">
                <QuestionView
                  question={question}
                  response={response}
                  onChange={() => {}}
                  seed={seed}
                  locked
                  result={result}
                  level={3}
                />
                {result.status !== 'unanswered' && (
                  <FeedbackPanel question={question} result={result} />
                )}
                {result.status === 'unanswered' && question.explanation && (
                  <p>{question.explanation}</p>
                )}
              </div>
            </details>
          );
        })}
      </section>
    </div>
  );
}

const DELAY: Record<number, string> = {
  1: '[animation-delay:150ms]',
  2: '[animation-delay:300ms]',
  3: '[animation-delay:450ms]',
};

/** 1–3 stars for this round (same rule as the saved stars: starsFor). */
function EarnedStars({ n }: { n: number }) {
  return (
    <p
      role="img"
      aria-label={`ได้ ${n} ดาว จาก 3 ดาว`}
      className="flex justify-center gap-1 sm:justify-start"
    >
      {[1, 2, 3].map((i) => (
        <Star
          key={i}
          aria-hidden="true"
          className={cn(
            'size-10',
            i <= n ? 'animate-[star-pop_0.5s_ease-out_both] fill-star text-star' : 'text-line',
            DELAY[i],
          )}
        />
      ))}
    </p>
  );
}
