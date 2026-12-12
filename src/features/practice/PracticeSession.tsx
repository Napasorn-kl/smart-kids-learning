import { ArrowRight, SkipForward } from 'lucide-react';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Button } from '@/components/ui/Button';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { maxScore, QuestionPlayer, type Question } from '@/features/question-engine';
import { ResultsView } from '@/features/results/ResultsView';
import { summarize, type AnsweredItem } from '@/features/results/summary';
import { useSession } from '@/features/session/context';

interface Props {
  questions: Question[];
  seed: string;
  resultTitle?: string;
  /** Actions on the results screen (ฝึกอีกครั้ง, ทบทวนข้อผิด …). */
  resultActions: ReactNode;
  topicId?: string;
  /** Shown above each question (worksheet mode: the sheet's instruction for that part). */
  itemContext?: (index: number) => ReactNode;
  /** Question label (default "ข้อ n"); worksheet mode uses the sheet's own item number. */
  itemLabel?: (index: number) => string;
}

/** One practice set: one question at a time, check → feedback → next; results at the end. */
export function PracticeSession({
  questions,
  seed,
  resultTitle = 'ผลการฝึก',
  resultActions,
  topicId,
  itemContext,
  itemLabel = (i) => `ข้อ ${i + 1}`,
}: Props) {
  const { dispatch } = useSession();
  const [index, setIndex] = useState(0);
  const [items, setItems] = useState<AnsweredItem[]>([]);
  const [startedAt] = useState(() => Date.now());
  const [finishedAt, setFinishedAt] = useState<number>();
  const headRef = useRef<HTMLDivElement>(null);
  const first = useRef(true);

  const q = questions[index];
  const done = finishedAt !== undefined;
  const score = items.reduce((s, i) => s + i.result.score, 0);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    headRef.current?.focus();
    headRef.current?.scrollIntoView({ block: 'start' });
  }, [index, finishedAt]);

  if (done) {
    return (
      <div ref={headRef} tabIndex={-1} className="outline-none">
        <ResultsView
          title={resultTitle}
          items={items}
          seed={seed}
          durationMs={finishedAt - startedAt}
          actions={resultActions}
        />
      </div>
    );
  }
  if (!q) return null;

  const last = index === questions.length - 1;

  /** End of set: record the attempt once (event handler, not an effect). */
  const finish = (all: AnsweredItem[]) => {
    const at = Date.now();
    setFinishedAt(at);
    const sum = summarize(all);
    dispatch({
      type: 'attempt',
      attempt: {
        kind: 'practice',
        subjectId: questions[0]!.subjectId,
        topicId,
        score: sum.score,
        maxScore: sum.maxScore,
        total: questions.length,
        finishedAt: at,
        byTopic: sum.byTopic.map(({ topicId, score, maxScore }) => ({ topicId, score, maxScore })),
      },
    });
  };
  const advance = (all: AnsweredItem[]) => (last ? finish(all) : setIndex((i) => i + 1));
  const skip = () => {
    const all: AnsweredItem[] = [
      ...items,
      {
        question: q,
        response: undefined,
        result: { status: 'unanswered', score: 0, maxScore: maxScore(q) },
      },
    ];
    setItems(all);
    advance(all);
  };

  return (
    <div className="grid gap-4">
      <div ref={headRef} tabIndex={-1} className="grid scroll-mt-24 gap-2 outline-none">
        <div className="flex items-center justify-between font-display font-semibold">
          <span>
            ข้อ {index + 1}/{questions.length}
          </span>
          <span aria-live="polite">คะแนน {score}</span>
        </div>
        <ProgressBar value={index} max={questions.length} label="ความคืบหน้าของชุดฝึก" />
      </div>
      {itemContext?.(index)}
      <QuestionPlayer
        key={q.id}
        question={q}
        seed={seed}
        label={itemLabel(index)}
        onChecked={(a) => {
          dispatch({ type: 'answered', question: q, result: a.result, at: Date.now() });
          setItems((it) => [...it, { question: q, response: a.response, result: a.result }]);
        }}
        secondary={
          <Button variant="ghost" onClick={skip} icon={<SkipForward aria-hidden="true" />}>
            ข้าม
          </Button>
        }
        next={
          <Button
            size="lg"
            className="w-full sm:w-auto sm:min-w-56"
            onClick={() => advance(items)}
            icon={<ArrowRight aria-hidden="true" />}
          >
            {last ? 'ดูผลคะแนน' : 'ข้อต่อไป'}
          </Button>
        }
      />
    </div>
  );
}
