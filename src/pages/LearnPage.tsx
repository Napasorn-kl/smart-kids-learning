import { CheckCircle2, Target } from 'lucide-react';
import { useParams } from 'react-router';
import { PageHeader } from '@/components/layout/PageHeader';
import { Button, ButtonLink } from '@/components/ui/Button';
import { BundleGate } from '@/features/content/BundleGate';
import { LessonBlocks } from '@/features/lessons/LessonBlocks';
import { useSession } from '@/features/session/context';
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
                  <FinishLessons ids={lessons.map((l) => l.id)} />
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

/** "เรียนจบแล้ว" — marks the lessons on this page as finished (+1 star each, once). */
function FinishLessons({ ids }: { ids: string[] }) {
  const { state, dispatch } = useSession();
  const done = ids.every((id) => state.lessons[id]);
  if (done)
    return (
      <p role="status" className="flex items-center gap-2 font-semibold text-success">
        <CheckCircle2 className="size-6" aria-hidden="true" />
        อ่านบทเรียนนี้จบแล้ว เก่งมาก!
      </p>
    );
  return (
    <Button
      variant="secondary"
      size="lg"
      className="w-fit"
      icon={<CheckCircle2 aria-hidden="true" />}
      onClick={() => {
        const at = Date.now();
        for (const lessonId of ids) dispatch({ type: 'lesson/complete', lessonId, at });
      }}
    >
      เรียนจบแล้ว
    </Button>
  );
}
