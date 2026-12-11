import type { ReactNode } from 'react';
import { useSubjectBundle } from './useSubjectBundle';
import type { SubjectBundle } from './bundle';
import { Button } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/EmptyState';
import type { SubjectId } from '@/schemas/content';

/** Loads a subject bundle and renders children with it (loading + error states included). */
export function BundleGate({
  subjectId,
  children,
}: {
  subjectId: SubjectId;
  children: (bundle: SubjectBundle) => ReactNode;
}) {
  const state = useSubjectBundle(subjectId);
  if (state.status === 'loading')
    return (
      <p role="status" className="py-10 text-center text-muted">
        กำลังโหลดเนื้อหา…
      </p>
    );
  if (state.status === 'error')
    return (
      <EmptyState
        mood="thinking"
        title="โหลดเนื้อหาไม่สำเร็จ"
        description="ตรวจสอบอินเทอร์เน็ตแล้วลองอีกครั้งนะ"
        action={<Button onClick={state.retry}>ลองอีกครั้ง</Button>}
      />
    );
  return <>{children(state.bundle)}</>;
}
