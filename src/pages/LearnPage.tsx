import { Target } from 'lucide-react';
import { useParams } from 'react-router';
import { PageHeader } from '@/components/layout/PageHeader';
import { ButtonLink } from '@/components/ui/Button';
import { BundleGate } from '@/features/content/BundleGate';
import { LessonBlocks } from '@/features/lessons/LessonBlocks';
import { getSubject } from '@/lib/catalog';
import { ComingSoon } from '@/pages/ComingSoon';
import { NotFoundPage } from '@/pages/NotFoundPage';

/** /learn/:subjectId/:lessonId — lessonId is a chapter id (all lessons of that chapter) or a lesson id. */
export function LearnPage() {
  const { subjectId, lessonId } = useParams();
  const subject = getSubject(subjectId);
  const chapter = subject?.chapters.find((c) => c.id === lessonId);
  if (!subject || !lessonId) return <NotFoundPage />;
  const back = { to: `/subjects/${subject.id}`, label: subject.title };
  return (
    <div data-subject={subject.id}>
      <BundleGate subjectId={subject.id}>
        {(bundle) => {
          const topicIds = new Set(chapter?.topics.map((t) => t.id));
          const lessons = chapter
            ? bundle.lessons.filter((l) => l.topicIds.some((t) => topicIds.has(t)))
            : bundle.lessons.filter((l) => l.id === lessonId);
          if (!chapter && lessons.length === 0) return <NotFoundPage />;
          return (
            <>
              <PageHeader
                back={back}
                title={chapter?.title ?? lessons[0]!.title}
                subtitle="สรุปบทเรียน"
              />
              {lessons.length === 0 ? (
                <ComingSoon
                  what="สรุปบทเรียน"
                  back={{ to: back.to, label: `กลับไปวิชา${subject.title}` }}
                />
              ) : (
                <div className="grid gap-10">
                  {lessons.map((l) => (
                    <LessonBlocks key={l.id} lesson={l} bundle={bundle} />
                  ))}
                  {chapter && (
                    <ButtonLink
                      to={`/practice/${subject.id}/all`}
                      size="lg"
                      className="w-fit"
                      icon={<Target aria-hidden="true" />}
                    >
                      ไปทำแบบฝึกวิชา{subject.title}
                    </ButtonLink>
                  )}
                </div>
              )}
            </>
          );
        }}
      </BundleGate>
    </div>
  );
}
