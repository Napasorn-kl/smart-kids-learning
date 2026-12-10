import { RotateCcw } from 'lucide-react';
import { useState } from 'react';
import { useParams } from 'react-router';
import { PageHeader } from '@/components/layout/PageHeader';
import { Button, ButtonLink } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { EmptyState } from '@/components/ui/EmptyState';
import { newSeed } from '@/features/content/select';
import { PracticeSession } from '@/features/practice/PracticeSession';
import { seededShuffle, type Question } from '@/features/question-engine';
import { useSession } from '@/features/session/context';
import { getSubject, topicTitle } from '@/lib/catalog';
import { NotFoundPage } from '@/pages/NotFoundPage';

export function ReviewPage() {
  const { subjectId } = useParams();
  const subject = subjectId === 'all' ? undefined : getSubject(subjectId);
  const { state } = useSession();
  const [run, setRun] = useState<{ seed: string; questions: Question[]; n: number } | null>(null);
  if (subjectId !== 'all' && !subject) return <NotFoundPage />;

  const back = subject
    ? { to: `/subjects/${subject.id}`, label: subject.title }
    : { to: '/', label: 'หน้าแรก' };
  const entries = Object.values(state.wrong)
    .filter((w) => !subject || w.subjectId === subject.id)
    .sort((a, b) => b.lastWrongAt - a.lastWrongAt);

  const start = () => {
    const seed = newSeed();
    setRun((r) => ({
      seed,
      n: (r?.n ?? 0) + 1,
      questions: seededShuffle(
        entries.map((e) => e.question),
        seed,
      ),
    }));
  };

  return (
    <div data-subject={subject?.id}>
      <PageHeader back={back} title={subject ? `ทบทวนข้อผิด ${subject.title}` : 'ทบทวนข้อผิดทุกวิชา'} />
      {run ? (
        <PracticeSession
          key={run.n}
          questions={run.questions}
          seed={run.seed}
          resultTitle="ผลการทบทวน"
          resultActions={
            <>
              <Button onClick={() => setRun(null)} icon={<RotateCcw aria-hidden="true" />}>
                กลับไปรายการข้อผิด
              </Button>
              <ButtonLink to={back.to} variant="ghost">
                {subject ? `กลับไปวิชา${subject.title}` : 'กลับหน้าแรก'}
              </ButtonLink>
            </>
          }
        />
      ) : entries.length === 0 ? (
        <EmptyState
          title="ยังไม่มีข้อที่ตอบผิดเลย เก่งจัง!"
          description="เมื่อทำแบบฝึกหรือข้อสอบจำลองแล้วตอบผิด ข้อนั้นจะมาอยู่ที่นี่ให้ฝึกซ้ำ ตอบถูกแล้วข้อนั้นจะหายไปจากรายการ"
          action={
            <ButtonLink to={back.to} variant="secondary">
              ไปทำแบบฝึก
            </ButtonLink>
          }
        />
      ) : (
        <div className="grid gap-4">
          <Card className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-lg">
              มีข้อที่ควรฝึกซ้ำ <strong>{entries.length}</strong> ข้อ
            </p>
            <Button size="lg" onClick={start} icon={<RotateCcw aria-hidden="true" />}>
              ฝึกข้อที่ผิดอีกครั้ง
            </Button>
          </Card>
          <ul className="grid gap-2">
            {entries.map((e) => (
              <li
                key={e.question.id}
                data-subject={e.subjectId}
                className="flex min-h-14 flex-wrap items-center gap-x-3 rounded-(--radius-control) bg-surface px-4 py-2 shadow-(--shadow-card)"
              >
                <span className="flex-1" lang={e.question.promptLang}>
                  {e.question.type === 'fill_blank' ? 'เติมคำในช่องว่าง' : e.question.prompt}
                </span>
                <span className="text-sm text-muted">
                  {!subject && `${getSubject(e.subjectId)?.shortTitle} · `}
                  {topicTitle(e.subjectId, e.question.topicId)} · ผิด {e.count} ครั้ง
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
