import { Sparkles } from 'lucide-react';
import { SubjectCard } from '@/components/SubjectCard';
import { ButtonLink } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Mascot } from '@/components/ui/Mascot';
import { subjectStats } from '@/features/progress/stats';
import { useSession } from '@/features/session/context';
import { defaultCurriculum, getSubject, subjects, thaiDigits, topicTitle } from '@/lib/catalog';

export function HomePage() {
  return (
    <div className="flex flex-col gap-8">
      <Card className="flex flex-col items-start gap-4 bg-linear-to-br from-brand-soft to-surface sm:flex-row sm:items-center">
        <Mascot className="size-24 shrink-0" />
        <div className="flex-1">
          <h1 className="text-[1.75rem] font-bold sm:text-4xl">สวัสดี! วันนี้อยากทบทวนวิชาไหน</h1>
          <p className="mt-1 text-muted">
            {defaultCurriculum.title} · {defaultCurriculum.examLabel} · ทั้งหมด {subjects.length} วิชา
          </p>
        </div>
        <ButtonLink
          to="/subjects"
          size="lg"
          icon={<Sparkles className="size-5" aria-hidden="true" />}
        >
          เริ่มเรียนกันเลย
        </ButtonLink>
      </Card>

      <section aria-labelledby="continue-heading">
        <h2 id="continue-heading" className="mb-3 text-xl font-semibold">
          เรียนต่อจากครั้งก่อน
        </h2>
        <ContinueCard />
      </section>

      <section aria-labelledby="subjects-heading">
        <h2 id="subjects-heading" className="mb-3 text-xl font-semibold">
          วิชาทั้งหมด
        </h2>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {subjects.map((s) => (
            <li key={s.id} className="grid">
              <SubjectCard subject={s} />
            </li>
          ))}
        </ul>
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
    return <Card className="text-muted">ยังไม่มีบทเรียนที่เปิดค้างไว้ เลือกวิชาด้านล่างเพื่อเริ่มได้เลย</Card>;
  const next = subjectStats(state, subject.id).recommended[0];
  return (
    <Card data-subject={subject.id} className="flex flex-wrap items-center justify-between gap-3">
      <div>
        <p>
          ครั้งก่อนฝึกวิชา{subject.title} · สะสมแล้ว {thaiDigits(state.stars)} ดาว
        </p>
        {next && <p className="text-muted">แนะนำให้ฝึก: {topicTitle(subject.id, next.topicId)}</p>}
      </div>
      <ButtonLink to={next ? `/practice/${subject.id}/${next.topicId}` : `/subjects/${subject.id}`}>
        {next ? 'ฝึกหัวข้อนี้' : `ไปวิชา${subject.title}`}
      </ButtonLink>
    </Card>
  );
}
