import { FileText, RotateCcw } from 'lucide-react';
import { useState } from 'react';
import { useParams } from 'react-router';
import { PageHeader } from '@/components/layout/PageHeader';
import { Button, ButtonLink } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { EmptyState } from '@/components/ui/EmptyState';
import { BundleGate } from '@/features/content/BundleGate';
import { newSeed } from '@/features/content/select';
import { PracticeSession } from '@/features/practice/PracticeSession';
import type { Question } from '@/features/question-engine';
import { getSubject, subjectWorksheets } from '@/lib/catalog';
import { NotFoundPage } from '@/pages/NotFoundPage';
import type { Subject, Worksheet } from '@/schemas/content';

/**
 * "แบบฝึกตามใบงาน": one worksheet played exactly as on the sheet — same item numbers, wording,
 * order and question format, with the sheet's instruction shown above each item.
 */
export function WorksheetPage() {
  const { subjectId, worksheetId } = useParams();
  const subject = getSubject(subjectId);
  const summary = subject && subjectWorksheets(subject.id).find((w) => w.id === worksheetId);
  if (!subject || !summary) return <NotFoundPage />;
  return (
    <div data-subject={subject.id}>
      <PageHeader
        back={{ to: `/subjects/${subject.id}`, label: subject.title }}
        title={summary.title}
        subtitle={summary.subtitle ?? 'แบบฝึกตามใบงาน'}
      />
      <BundleGate subjectId={subject.id}>
        {(bundle) => {
          const ws = bundle.worksheets?.find((w) => w.id === summary.id);
          return ws ? (
            <WorksheetRun key={ws.id} subject={subject} worksheet={ws} />
          ) : (
            <EmptyState
              mood="thinking"
              title="ยังไม่มีใบงานนี้"
              description="ลองโหลดหน้าใหม่อีกครั้งนะ"
              action={
                <ButtonLink to={`/subjects/${subject.id}`} variant="secondary">
                  กลับไปวิชา{subject.title}
                </ButtonLink>
              }
            />
          );
        }}
      </BundleGate>
    </div>
  );
}

interface Flat {
  question: Question;
  label: string;
  section: string;
}

function flatten(ws: Worksheet): Flat[] {
  return ws.sections.flatMap((sec) =>
    sec.items.map((it) => ({ question: it.question, label: it.label, section: sec.title })),
  );
}

function WorksheetRun({ subject, worksheet }: { subject: Subject; worksheet: Worksheet }) {
  const items = flatten(worksheet);
  const [run, setRun] = useState(() => ({ seed: newSeed(), n: 1 }));
  return (
    <PracticeSession
      key={run.n}
      questions={items.map((x) => x.question)}
      seed={run.seed}
      resultTitle={`ผลการทำ${worksheet.title}`}
      itemLabel={(i) => `ข้อ ${items[i]!.label}`}
      itemContext={(i) => {
        const it = items[i]!;
        return (
          <Card className="flex items-start gap-3 border-2 border-(--subj-soft) bg-(--subj-soft)/40 py-3">
            <FileText className="mt-1 size-5 shrink-0 text-(--subj-strong)" aria-hidden="true" />
            <p className="whitespace-pre-line">
              <span className="font-semibold text-(--subj-strong)">คำสั่ง: </span>
              {it.section}
            </p>
          </Card>
        );
      }}
      resultActions={
        <>
          <Button
            onClick={() => setRun((r) => ({ seed: newSeed(), n: r.n + 1 }))}
            icon={<RotateCcw aria-hidden="true" />}
          >
            ทำใบงานนี้อีกครั้ง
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
