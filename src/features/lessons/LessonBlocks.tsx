import { MixedText } from '@/components/ui/MixedText';
import { Sparkles } from 'lucide-react';
import type { ComponentType } from 'react';
import { Card } from '@/components/ui/Card';
import type { SubjectBundle } from '@/features/content/bundle';
import { QuestionPlayer } from '@/features/question-engine';
import { useSession } from '@/features/session/context';
import type { Lesson } from '@/schemas/content';
import { InfoCards, InfoSteps } from './Infographics';
import { lessonWidgets } from './widgets';
import { withBase } from '@/lib/base-url';

type Block = Lesson['blocks'][number];

function MiniQuiz({
  ids,
  bundle,
  lessonId,
}: {
  ids: string[];
  bundle: SubjectBundle;
  lessonId: string;
}) {
  const { dispatch } = useSession();
  const questions = ids
    .map((id) => bundle.questions.find((q) => q.id === id))
    .filter((q) => q !== undefined);
  if (questions.length === 0) return null;
  return (
    <section aria-label="ลองตอบดู" className="grid gap-4">
      <h3 className="flex items-center gap-2 text-lg font-semibold">
        <Sparkles className="size-5 text-(--subj-strong)" aria-hidden="true" /> ลองตอบดู
      </h3>
      {questions.map((q, i) => (
        <QuestionPlayer
          key={q.id}
          question={q}
          seed={lessonId}
          label={`${i + 1}.`}
          onChecked={(a) =>
            dispatch({ type: 'answered', question: q, result: a.result, at: Date.now() })
          }
        />
      ))}
    </section>
  );
}

/** Renders a lesson's blocks. Plain text only (no HTML injection). */
export function LessonBlocks({ lesson, bundle }: { lesson: Lesson; bundle: SubjectBundle }) {
  const render = (b: Block, i: number) => {
    switch (b.type) {
      case 'heading':
        return (
          <h3 key={i} className="text-xl font-semibold">
            <MixedText text={b.text} />
          </h3>
        );
      case 'paragraph':
        return (
          <p key={i} lang={b.lang} className="text-lg whitespace-pre-line">
            {b.lang ? b.text : <MixedText text={b.text} />}
          </p>
        );
      case 'keyPoints':
        return (
          <Card key={i} className="bg-(--subj-soft)">
            <h4 className="mb-2 font-display font-semibold">ประเด็นสำคัญ</h4>
            <ul className="list-disc space-y-1 pl-6 text-lg">
              {b.items.map((t) => (
                <li key={t}>
                  <MixedText text={t} />
                </li>
              ))}
            </ul>
          </Card>
        );
      case 'conceptCard':
        return (
          <Card key={i} className="flex gap-4 border-2 border-(--subj-soft)">
            {b.emoji && (
              <span className="text-4xl" aria-hidden="true">
                {b.emoji}
              </span>
            )}
            <div>
              <h4 className="font-display text-lg font-semibold">
                <MixedText text={b.title} />
              </h4>
              <p>
                <MixedText text={b.body} />
              </p>
            </div>
          </Card>
        );
      case 'table':
        return (
          <div
            key={i}
            className="overflow-x-auto rounded-(--radius-control) bg-surface shadow-(--shadow-card)"
          >
            <table className="w-full text-left">
              <thead className="bg-(--subj-soft)">
                <tr>
                  {b.columns.map((c) => (
                    <th key={c} scope="col" className="px-4 py-3 font-display font-semibold">
                      <MixedText text={c} />
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {b.rows.map((row, r) => (
                  <tr key={r} className="border-t border-line">
                    {row.map((cell, c) => (
                      <td key={c} className="px-4 py-3">
                        <MixedText text={cell} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
      case 'image':
        // On narrow phones the picture keeps a readable size and scrolls sideways.
        return (
          <figure key={i} className="mx-auto w-full max-w-3xl min-w-0">
            <div
              className="overflow-x-auto rounded-(--radius-card)"
              // A scrollable region must be keyboard-focusable (axe: scrollable-region-focusable).
              // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex
              tabIndex={0}
              role="group"
              aria-label="ภาพประกอบ (เลื่อนซ้าย-ขวาได้)"
            >
              <img
                src={withBase(b.src)}
                alt={b.alt}
                className="h-auto w-full min-w-[600px] sm:min-w-0"
                loading="lazy"
                decoding="async"
              />
            </div>
            <figcaption className="mt-1 text-center text-sm text-muted sm:hidden">
              ↔ ปัดซ้าย-ขวาเพื่อดูภาพเต็ม
            </figcaption>
          </figure>
        );
      case 'cards':
        return <InfoCards key={i} block={b} />;
      case 'steps':
        return <InfoSteps key={i} block={b} />;
      case 'interactive': {
        const Widget = (lessonWidgets as Record<string, ComponentType | undefined>)[b.component];
        return Widget ? <Widget key={i} /> : null;
      }
      case 'miniQuiz':
        return <MiniQuiz key={i} ids={b.questionIds} bundle={bundle} lessonId={lesson.id} />;
    }
  };
  return (
    <article aria-labelledby={`lesson-${lesson.id}`} className="grid gap-5">
      <h2 id={`lesson-${lesson.id}`} className="text-2xl font-bold">
        <MixedText text={lesson.title} />
      </h2>
      {lesson.blocks.map(render)}
    </article>
  );
}
