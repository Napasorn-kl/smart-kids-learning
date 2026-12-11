import { useState } from 'react';
import { fixtureQuestions } from './fixtures';
import { PageHeader } from '@/components/layout/PageHeader';
import { QuestionPlayer, type CheckedAnswer } from '@/features/question-engine';

/**
 * Engine playground — exists only in `vite build --mode playground` (E2E tests).
 * Shows every question type with SAMPLE data; never part of the production site.
 */
export function PlaygroundPage() {
  const [log, setLog] = useState<CheckedAnswer[]>([]);
  return (
    <div className="grid gap-8">
      <PageHeader title="ทดสอบชนิดคำถาม" subtitle="ข้อมูลตัวอย่างสำหรับทดสอบเท่านั้น" />
      {fixtureQuestions.map((q, i) => (
        <div key={q.id} data-subject={q.subjectId}>
          <QuestionPlayer
            question={q}
            seed="playground"
            label={`ข้อ ${i + 1}`}
            onChecked={(a) => setLog((l) => [...l, a])}
          />
        </div>
      ))}
      <output data-testid="check-log" className="sr-only">
        {JSON.stringify(log.map((a) => [a.questionId, a.result.status, a.result.score]))}
      </output>
    </div>
  );
}
