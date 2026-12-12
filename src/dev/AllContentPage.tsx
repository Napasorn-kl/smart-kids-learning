import { useParams } from 'react-router';
import { PageHeader } from '@/components/layout/PageHeader';
import { useSubjectBundle } from '@/features/content/useSubjectBundle';
import { QuestionPlayer } from '@/features/question-engine';
import type { SubjectId } from '@/schemas/content';

/**
 * Layout check page — every published question of one subject on a single page, so the
 * layout can be checked at every screen width (docs/TEST_PLAN.md). `npm run dev` only:
 * never part of the production site.
 */
export function AllContentPage() {
  const { subjectId } = useParams();
  const state = useSubjectBundle(subjectId as SubjectId);
  if (state.status !== 'ready') return <p>กำลังโหลด…</p>;
  return (
    <div className="grid min-w-0 grid-cols-1 gap-8" data-subject={subjectId}>
      <PageHeader title={`ทุกคำถาม: ${subjectId}`} subtitle="สำหรับตรวจ layout เท่านั้น" />
      {state.bundle.questions.map((q, i) => (
        <div key={q.id} data-question={q.id} className="min-w-0">
          <QuestionPlayer question={q} seed="layout" label={`ข้อ ${i + 1}`} />
        </div>
      ))}
      <p data-testid="all-loaded">{state.bundle.questions.length}</p>
    </div>
  );
}
