import { useParams } from 'react-router';
import { PageHeader } from '@/components/layout/PageHeader';
import { findTopic, getSubject } from '@/lib/catalog';
import { ComingSoon } from '@/pages/ComingSoon';
import { NotFoundPage } from '@/pages/NotFoundPage';

export function PracticePage() {
  const { subjectId, topicId } = useParams();
  const subject = getSubject(subjectId);
  const found = subject && topicId !== 'all' ? findTopic(subject, topicId) : undefined;
  if (!subject || (topicId !== 'all' && !found)) return <NotFoundPage />;
  return (
    <div data-subject={subject.id}>
      <PageHeader
        back={{ to: `/subjects/${subject.id}`, label: subject.title }}
        title={found ? found.topic.title : `แบบฝึกรวมวิชา${subject.title}`}
        subtitle="แบบฝึกหัด"
      />
      <ComingSoon
        what="แบบฝึกหัด"
        back={{ to: `/subjects/${subject.id}`, label: `กลับไปวิชา${subject.title}` }}
      />
    </div>
  );
}
