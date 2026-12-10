import { useParams } from 'react-router';
import { ButtonLink } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/EmptyState';
import { PageHeader } from '@/components/layout/PageHeader';
import { getSubject } from '@/lib/catalog';
import { NotFoundPage } from '@/pages/NotFoundPage';

export function ReviewPage() {
  const { subjectId } = useParams();
  const subject = subjectId === 'all' ? undefined : getSubject(subjectId);
  if (subjectId !== 'all' && !subject) return <NotFoundPage />;
  const back = subject
    ? { to: `/subjects/${subject.id}`, label: subject.title }
    : { to: '/', label: 'หน้าแรก' };
  return (
    <div data-subject={subject?.id}>
      <PageHeader back={back} title={subject ? `ทบทวนข้อผิด ${subject.title}` : 'ทบทวนข้อผิดทุกวิชา'} />
      <EmptyState
        title="ยังไม่มีข้อที่ตอบผิดเลย เก่งจัง!"
        description="เมื่อทำแบบฝึกหรือข้อสอบจำลองแล้วตอบผิด ข้อนั้นจะมาอยู่ที่นี่ให้ฝึกซ้ำ"
        action={
          <ButtonLink to={back.to} variant="secondary">
            ไปทำแบบฝึก
          </ButtonLink>
        }
      />
    </div>
  );
}
