import { useParams } from 'react-router';
import { PageHeader } from '@/components/layout/PageHeader';
import { getSubject } from '@/lib/catalog';
import { ComingSoon } from '@/pages/ComingSoon';
import { NotFoundPage } from '@/pages/NotFoundPage';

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
      <ComingSoon
        what="ข้อสอบจำลอง"
        back={{ to: `/subjects/${subject.id}`, label: `กลับไปวิชา${subject.title}` }}
      />
    </div>
  );
}
