import { RotateCcw } from 'lucide-react';
import { useCallback, useEffect } from 'react';
import { useParams } from 'react-router';
import { PageHeader } from '@/components/layout/PageHeader';
import { Button, ButtonLink } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { EmptyState } from '@/components/ui/EmptyState';
import { BundleGate } from '@/features/content/BundleGate';
import { newSeed, selectQuestions } from '@/features/content/select';
import { createExam, examProgress, submitExam } from '@/features/exam/exam';
import { ExamSession } from '@/features/exam/ExamSession';
import { ExamSetup } from '@/features/exam/ExamSetup';
import type { Question } from '@/features/question-engine';
import { ResultsView } from '@/features/results/ResultsView';
import { summarize } from '@/features/results/summary';
import { useSession } from '@/features/session/context';
import type { ExamState } from '@/features/session/types';
import { getSubject } from '@/lib/catalog';
import { NotFoundPage } from '@/pages/NotFoundPage';
import type { Subject } from '@/schemas/content';

export function ExamPage() {
  const { subjectId } = useParams();
  const subject = getSubject(subjectId);
  if (!subject) return <NotFoundPage />;
  return (
    <div data-subject={subject.id}>
      <PageHeader
        back={{ to: `/subjects/${subject.id}`, label: subject.title }}
        title={`ข้อสอบจำลอง ${subject.title}`}
      />
      <BundleGate subjectId={subject.id}>
        {(bundle) => <Exam key={subject.id} subject={subject} questions={bundle.questions} />}
      </BundleGate>
    </div>
  );
}

const pauseTimers = new Map<string, number>();

function Exam({ subject, questions }: { subject: Subject; questions: Question[] }) {
  const { state, dispatch } = useSession();
  const exam = state.exams[subject.id];
  const save = useCallback((e: ExamState) => dispatch({ type: 'exam/save', exam: e }), [dispatch]);
  // Leaving the page keeps the exam; coming back asks whether to continue.
  // Deferred so React StrictMode's dev re-mount does not pause a running exam.
  useEffect(() => {
    clearTimeout(pauseTimers.get(subject.id));
    return () => {
      pauseTimers.set(
        subject.id,
        window.setTimeout(() => dispatch({ type: 'exam/pause', subjectId: subject.id })),
      );
    };
  }, [dispatch, subject.id]);

  const submit = useCallback(
    (reason: 'confirmed' | 'timeout') => {
      if (!exam || exam.submittedAt) return;
      const done = { ...submitExam(exam), timedOut: reason === 'timeout' };
      const at = done.submittedAt!;
      for (const it of done.items!)
        dispatch({ type: 'answered', question: it.question, result: it.result, at });
      const s = summarize(done.items!);
      dispatch({
        type: 'attempt',
        attempt: {
          kind: 'exam',
          subjectId: subject.id,
          score: s.score,
          maxScore: s.maxScore,
          total: s.total,
          finishedAt: at,
          byTopic: s.byTopic.map(({ topicId, score, maxScore }) => ({ topicId, score, maxScore })),
        },
      });
      save(done);
      window.scrollTo({ top: 0 });
    },
    [exam, dispatch, save, subject.id],
  );

  if (questions.length === 0)
    return (
      <EmptyState
        mood="thinking"
        title="ข้อสอบจำลองกำลังเตรียมอยู่"
        description="ฮูกกี้กำลังตรวจเนื้อหาให้ถูกต้องก่อนเปิดให้ทำข้อสอบ แวะกลับมาอีกครั้งนะ"
        action={
          <ButtonLink to={`/subjects/${subject.id}`} variant="secondary">
            กลับไปวิชา{subject.title}
          </ButtonLink>
        }
      />
    );

  const start = (count: number, minutes: number | null) => {
    const seed = newSeed();
    save(
      createExam(
        subject.id,
        selectQuestions(subject, questions, { topicId: 'all', count, seed }),
        seed,
        minutes,
      ),
    );
  };
  const restart = () => dispatch({ type: 'exam/clear', subjectId: subject.id });

  if (!exam) return <ExamSetup total={questions.length} onStart={start} />;

  if (exam.submittedAt && exam.items)
    return (
      <ResultsView
        title="ผลสอบ"
        items={exam.items}
        seed={exam.seed}
        durationMs={exam.submittedAt - exam.startedAt}
        note={
          (exam as ExamState & { timedOut?: boolean }).timedOut
            ? 'หมดเวลาแล้ว ระบบส่งคำตอบให้อัตโนมัติ'
            : undefined
        }
        actions={
          <>
            <Button onClick={restart} icon={<RotateCcw aria-hidden="true" />}>
              ทำข้อสอบชุดใหม่
            </Button>
            <ButtonLink to={`/review/${subject.id}`} variant="secondary">
              ทบทวนข้อผิด
            </ButtonLink>
          </>
        }
      />
    );

  return <ResumeOrRun exam={exam} onChange={save} onSubmit={submit} onRestart={restart} />;
}

/** Coming back to an unfinished exam: ask before continuing (state is kept). */
function ResumeOrRun({
  exam,
  onChange,
  onSubmit,
  onRestart,
}: {
  exam: ExamState;
  onChange: (e: ExamState) => void;
  onSubmit: (r: 'confirmed' | 'timeout') => void;
  onRestart: () => void;
}) {
  const p = examProgress(exam);
  if (exam.paused)
    return (
      <Card className="grid gap-4">
        <h2 className="text-xl font-semibold">มีข้อสอบที่ทำค้างไว้</h2>
        <p>
          ตอบแล้ว {p.answered}/{exam.questions.length} ข้อ
          {exam.deadline && ' · เวลายังเดินต่อระหว่างที่ออกไป'}
        </p>
        <div className="flex flex-wrap gap-3">
          <Button onClick={() => onChange({ ...exam, paused: false })}>ทำต่อ</Button>
          <Button variant="secondary" onClick={onRestart}>
            เริ่มชุดใหม่
          </Button>
        </div>
      </Card>
    );
  return <ExamSession exam={exam} onChange={onChange} onSubmit={onSubmit} />;
}
