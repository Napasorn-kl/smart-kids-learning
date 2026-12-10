import { useParams } from 'react-router';
import { PageHeader } from '@/components/layout/PageHeader';
import { getSubject } from '@/lib/catalog';
import { ComingSoon } from '@/pages/ComingSoon';
import { NotFoundPage } from '@/pages/NotFoundPage';

export function LearnPage() {
  const { subjectId, lessonId } = useParams();
  const subject = getSubject(subjectId);
  const chapter = subject?.chapters.find((c) => c.id === lessonId);
  if (!subject || !chapter) return <NotFoundPage />;
  return (
    <div data-subject={subject.id}>
      <PageHeader
        back={{ to: `/subjects/${subject.id}`, label: subject.title }}
        title={chapter.title}
        subtitle="สรุปบทเรียน"
      />
      <ComingSoon
        what="สรุปบทเรียน"
        back={{ to: `/subjects/${subject.id}`, label: `กลับไปวิชา${subject.title}` }}
      />
    </div>
  );
}
