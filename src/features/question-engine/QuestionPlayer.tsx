import { CheckCheck, Lightbulb } from 'lucide-react';
import { useId, useMemo, useState } from 'react';
import { FeedbackPanel } from './FeedbackPanel';
import { grade, isAnswered } from './grading/grade';
import { initialResponse } from './order';
import { QuestionView } from './QuestionView';
import type { AnyResponse, GradeResult, Question } from './types';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';

export interface CheckedAnswer {
  questionId: string;
  response: AnyResponse;
  result: GradeResult;
  hintUsed: boolean;
}

interface Props {
  question: Question;
  seed: string;
  label?: string;
  /** Called once, when the learner checks the answer (answer is then locked). */
  onChecked?: (a: CheckedAnswer) => void;
  /** Rendered after checking, e.g. a "ข้อต่อไป" button. */
  next?: React.ReactNode;
  /** Extra actions before checking, e.g. a "ข้าม" button. */
  secondary?: React.ReactNode;
}

/**
 * Practice flow for ONE question: answer → (hint) → check → feedback.
 * Checking locks the answer so it is scored only once (ARCHITECTURE §5).
 */
export function QuestionPlayer({ question: q, seed, label, onChecked, next, secondary }: Props) {
  const [response, setResponse] = useState<AnyResponse>(() => initialResponse(q, seed));
  const [result, setResult] = useState<GradeResult>();
  const [hintOpen, setHintOpen] = useState(false);
  const hintId = useId();
  const ready = useMemo(() => isAnswered(q, response), [q, response]);
  const manual = q.type === 'short_answer';

  const check = () => {
    if (result || !ready) return;
    const r = grade(q, response);
    setResult(r);
    onChecked?.({ questionId: q.id, response, result: r, hintUsed: hintOpen });
  };

  return (
    <Card className="grid gap-6" data-question-id={q.id} data-question-type={q.type}>
      <QuestionView
        question={q}
        seed={seed}
        label={label}
        response={response}
        onChange={setResponse}
        locked={!!result}
        result={result}
      />

      {q.hint && !result && hintOpen && (
        <p id={hintId} className="flex gap-2 rounded-(--radius-control) bg-warn-soft p-3">
          <Lightbulb className="mt-1 size-5 shrink-0 text-warn" aria-hidden="true" />
          <span>
            <span className="font-semibold">คำใบ้:</span> {q.hint}
          </span>
        </p>
      )}

      <div aria-live="polite">{result && <FeedbackPanel question={q} result={result} />}</div>

      <div className="flex flex-wrap items-center gap-3">
        {!result ? (
          <>
            <Button
              size="lg"
              className="w-full sm:w-auto sm:min-w-56"
              onClick={check}
              disabled={!ready}
              icon={<CheckCheck aria-hidden="true" />}
            >
              {manual ? 'ดูแนวคำตอบ' : 'ตรวจคำตอบ'}
            </Button>
            {q.hint && (
              <Button
                variant="ghost"
                onClick={() => setHintOpen((o) => !o)}
                aria-expanded={hintOpen}
                aria-controls={hintOpen ? hintId : undefined}
                icon={<Lightbulb aria-hidden="true" />}
              >
                {hintOpen ? 'ซ่อนคำใบ้' : 'ขอคำใบ้'}
              </Button>
            )}
            {secondary}
          </>
        ) : (
          next
        )}
      </div>
    </Card>
  );
}
