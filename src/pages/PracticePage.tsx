import { RotateCcw } from 'lucide-react';
import { useState } from 'react';
import { useParams } from 'react-router';
import { PageHeader } from '@/components/layout/PageHeader';
import { Button, ButtonLink } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/EmptyState';
import { BundleGate } from '@/features/content/BundleGate';
import { filterQuestions, newSeed, selectQuestions } from '@/features/content/select';
import { PracticeSession } from '@/features/practice/PracticeSession';
import { PracticeSetup, type PracticeOptions } from '@/features/practice/PracticeSetup';
import type { Question } from '@/features/question-engine';
import { findTopic, getSubject } from '@/lib/catalog';
import { NotFoundPage } from '@/pages/NotFoundPage';
import type { Subject } from '@/schemas/content';

export function PracticePage() {
  const { subjectId, topicId = 'all' } = useParams();
  const subject = getSubject(subjectId);
  const found = subject && topicId !== 'all' ? findTopic(subject, topicId) : undefined;
  if (!subject || (topicId !== 'all' && !found)) return <NotFoundPage />;
  return (
    <div data-subject={subject.id}>
      <PageHeader
        back={{ to: `/subjects/${subject.id}`, label: subject.title }}
        title={found ? found.topic.title : `แบบฝึกรวมวิชา${subject.title}`}
        subtitle={found ? `แบบฝึกหัด · ${found.chapter.title}` : 'แบบฝึกหัด'}
      />
      <BundleGate subjectId={subject.id}>
        {(bundle) => (
          <Practice
            key={`${subject.id}/${topicId}`}
            subject={subject}
            topicId={topicId}
            questions={bundle.questions}
          />
        )}
      </BundleGate>
    </div>
  );
}

function Practice({
  subject,
  topicId,
  questions,
}: {
  subject: Subject;
  topicId: string;
  questions: Question[];
}) {
  const pool = filterQuestions(questions, { topicId });
  const [run, setRun] = useState<{ seed: string; questions: Question[]; n: number } | null>(null);

  if (pool.length === 0)
    return (
      <EmptyState
        mood="thinking"
        title="ยังไม่มีแบบฝึกในหัวข้อนี้"
        description="ฮูกกี้กำลังตรวจเนื้อหาให้ถูกต้องก่อนเปิดให้ฝึก แวะกลับมาอีกครั้งนะ"
        action={
          <ButtonLink to={`/subjects/${subject.id}`} variant="secondary">
            กลับไปวิชา{subject.title}
          </ButtonLink>
        }
      />
    );

  const start = (o: PracticeOptions) => {
    const seed = newSeed();
    setRun((r) => ({
      seed,
      n: (r?.n ?? 0) + 1,
      questions: selectQuestions(subject, pool, {
        topicId,
        difficulty: o.difficulty,
        count: o.count,
        seed,
      }),
    }));
  };

  if (!run) return <PracticeSetup pool={pool} onStart={start} />;

  return (
    <PracticeSession
      key={run.n}
      questions={run.questions}
      seed={run.seed}
      topicId={topicId}
      resultActions={
        <>
          <Button onClick={() => setRun(null)} icon={<RotateCcw aria-hidden="true" />}>
            ฝึกอีกครั้ง
          </Button>
          <ButtonLink to={`/review/${subject.id}`} variant="secondary">
            ทบทวนข้อผิด
          </ButtonLink>
          <ButtonLink to={`/subjects/${subject.id}`} variant="ghost">
            กลับไปวิชา{subject.title}
          </ButtonLink>
        </>
      }
    />
  );
}
