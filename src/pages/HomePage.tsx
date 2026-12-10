import { Sparkles, Star } from 'lucide-react';
import { Link } from 'react-router';
import { SubjectCard } from '@/components/SubjectCard';
import { ButtonLink } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Mascot } from '@/components/ui/Mascot';
import { subjectStats } from '@/features/progress/stats';
import { useSession } from '@/features/session/context';
import { defaultCurriculum, getSubject, subjects, thaiDigits, topicTitle } from '@/lib/catalog';

export function HomePage() {
  const { state } = useSession();
  return (
    <div className="flex flex-col gap-8">
      <Card className="flex flex-col items-start gap-4 bg-linear-to-br from-brand-soft to-surface sm:flex-row sm:items-center">
        <Mascot className="size-24 shrink-0" />
        <div className="flex-1">
          <h1 className="text-[1.75rem] font-bold sm:text-4xl">สวัสดี! วันนี้เรียนวิชาไหนดี</h1>
          <p className="mt-1 text-muted">
            {defaultCurriculum.title} · {defaultCurriculum.examLabel}
          </p>
        </div>
        <Link
          to="/progress"
          className="flex min-h-12 items-center gap-2 rounded-full bg-surface px-4 py-2 font-display text-xl font-bold shadow-(--shadow-card) focus-visible:outline-3 focus-visible:outline-focus"
          aria-label={`ดาวของฉัน ${thaiDigits(state.stars)} ดวง`}
        >
          <Star className="size-7 fill-star text-star" aria-hidden="true" />
          {thaiDigits(state.stars)}
        </Link>
      </Card>

      <section aria-labelledby="continue-heading">
        <h2 id="continue-heading" className="mb-3 text-xl font-semibold">
          เรียนต่อจากครั้งก่อน
        </h2>
        <ContinueCard />
      </section>

      <section aria-labelledby="subjects-heading">
        <h2 id="subjects-heading" className="mb-3 text-xl font-semibold">
          แตะวิชาที่อยากเรียน
        </h2>
        <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {subjects.map((s) => (
            <li key={s.id} className="grid">
              <SubjectCard subject={s} />
            </li>
          ))}
        </ul>
        <p className="mt-3 text-center">
          <ButtonLink to="/subjects" variant="ghost">
            ดูรายละเอียดทุกวิชา
          </ButtonLink>
        </p>
      </section>
    </div>
  );
}

function ContinueCard() {
  const { state } = useSession();
  const exam = Object.values(state.exams).find((e) => e && !e.submittedAt);
  if (exam) {
    const subject = getSubject(exam.subjectId);
    return (
      <Card
        data-subject={exam.subjectId}
        className="flex flex-wrap items-center justify-between gap-3"
      >
        <p>มีข้อสอบจำลองวิชา{subject?.title} ที่ยังทำไม่เสร็จ</p>
        <ButtonLink to={`/exam/${exam.subjectId}`}>ทำข้อสอบต่อ</ButtonLink>
      </Card>
    );
  }
  const last = state.attempts.at(-1);
  const subject = last && getSubject(last.subjectId);
  if (!last || !subject)
    return (
      <Card className="flex items-center gap-3 text-muted">
        <Sparkles className="size-6 shrink-0 text-brand" aria-hidden="true" />
        ยังไม่ได้เริ่มเลย แตะวิชาด้านล่าง แล้วกด “ทบทวนวันนี้” ได้เลย
      </Card>
    );
  const next = subjectStats(state, subject.id).recommended[0];
  return (
    <Card data-subject={subject.id} className="flex flex-wrap items-center justify-between gap-3">
      <div>
        <p>
          ครั้งก่อนฝึกวิชา{subject.title} · สะสมแล้ว {thaiDigits(state.stars)} ดาว
        </p>
        {next && <p className="text-muted">แนะนำให้ฝึก: {topicTitle(subject.id, next.topicId)}</p>}
      </div>
      <ButtonLink
        size="lg"
        to={
          next
            ? `/practice/${subject.id}/${next.topicId}`
            : `/practice/${subject.id}/all?start=smart`
        }
      >
        {next ? 'ฝึกหัวข้อนี้' : `ทบทวนวิชา${subject.title}ต่อ`}
      </ButtonLink>
    </Card>
  );
}
