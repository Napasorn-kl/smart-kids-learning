import {
  BookOpen,
  ChevronDown,
  ClipboardList,
  FileText,
  Pencil,
  RotateCcw,
  Sparkles,
  Timer,
} from 'lucide-react';
import type { ReactNode } from 'react';
import { Link, useParams } from 'react-router';
import { PageHeader } from '@/components/layout/PageHeader';
import { Card } from '@/components/ui/Card';
import { ShareButton } from '@/components/ui/ShareButton';
import { SubjectIcon } from '@/components/ui/SubjectIcon';
import { subjectStats } from '@/features/progress/stats';
import { useSession } from '@/features/session/context';
import { getSubject, subjectCounts, subjectWorksheets, thaiDigits } from '@/lib/catalog';
import { cn } from '@/lib/cn';
import { NotFoundPage } from '@/pages/NotFoundPage';

const zh = (s: string) => (/[一-鿿]/.test(s) ? 'zh' : undefined);

/**
 * Subject home for a child: one big "ทบทวนวันนี้" button, then a clear path
 * ① read the summary → ② practise → ③ try the mock exam. Parent-facing details
 * (exam scope, sharing) are folded away at the bottom.
 */
export function SubjectPage() {
  const { subjectId } = useParams();
  const subject = getSubject(subjectId);
  const { state } = useSession();
  if (!subject) return <NotFoundPage />;
  const counts = subjectCounts(subject.id);
  const st = subjectStats(state, subject.id);
  const hasQuestions = counts.questions > 0;
  const first = subject.chapters[0];
  const worksheets = subjectWorksheets(subject.id);

  return (
    <div data-subject={subject.id} className="flex flex-col gap-6">
      <PageHeader
        back={{ to: '/subjects', label: 'วิชาทั้งหมด' }}
        title={subject.title}
        subtitle={`${thaiDigits(subject.chapters.length)} บทเรียน · สะสม ${thaiDigits(st.stars)} ดาว ⭐`}
        icon={
          <span className="grid size-16 place-items-center rounded-2xl bg-(--subj-soft) text-(--subj-strong)">
            <SubjectIcon id={subject.id} className="size-9" />
          </span>
        }
      />

      {hasQuestions && (
        <Link
          to={`/practice/${subject.id}/all?start=smart`}
          className="flex items-center gap-4 rounded-(--radius-card) bg-(--subj-strong) p-5 text-white shadow-(--shadow-card) transition-transform duration-200 ease-(--ease-playful) hover:-translate-y-1 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-focus active:translate-y-0.5"
        >
          <Sparkles className="size-10 shrink-0" aria-hidden="true" />
          <span className="grid gap-1">
            <span className="font-display text-2xl font-bold">ทบทวนวันนี้</span>
            <span className="text-white/90">
              {st.wrong > 0
                ? `ฝึก ${thaiDigits(Math.min(10, counts.questions))} ข้อ รวมข้อที่เคยผิดด้วย`
                : `ฝึก ${thaiDigits(Math.min(10, counts.questions))} ข้อ เริ่มจากง่ายไปยาก`}
            </span>
          </span>
        </Link>
      )}

      <nav aria-label={`ขั้นตอนเรียนวิชา${subject.title}`}>
        <ol className="grid gap-3 sm:grid-cols-3">
          {first && (
            <Step
              n={1}
              to={`/learn/${subject.id}/${first.id}`}
              icon={<BookOpen className="size-7" aria-hidden="true" />}
              title="อ่านสรุป"
              detail="เริ่มจากบทแรก"
            />
          )}
          {hasQuestions && (
            <Step
              n={2}
              to={`/practice/${subject.id}/all`}
              icon={<Pencil className="size-7" aria-hidden="true" />}
              title="แบบฝึกรวมวิชา"
              detail="เลือกแบบที่อยากฝึก"
            />
          )}
          {hasQuestions && (
            <Step
              n={3}
              to={`/exam/${subject.id}`}
              icon={<Timer className="size-7" aria-hidden="true" />}
              title="ข้อสอบจำลอง"
              detail="ลองทำเหมือนสอบจริง"
            />
          )}
        </ol>
      </nav>

      {st.wrong > 0 && (
        <Link
          to={`/review/${subject.id}`}
          className="flex min-h-14 items-center gap-3 rounded-(--radius-card) border-2 border-warn/40 bg-warn-soft px-5 py-3 font-semibold hover:-translate-y-0.5 focus-visible:outline-3 focus-visible:outline-focus"
        >
          <RotateCcw className="size-6 shrink-0 text-warn" aria-hidden="true" />
          <span>
            ทบทวนข้อผิด{' '}
            <span className="font-normal text-muted">({thaiDigits(st.wrong)} ข้อรอให้ลองใหม่)</span>
          </span>
        </Link>
      )}

      {worksheets.length > 0 && (
        <section aria-labelledby="worksheets-heading" className="flex flex-col gap-3">
          <h2 id="worksheets-heading" className="text-xl font-semibold">
            แบบฝึกตามใบงาน
          </h2>
          <p className="-mt-2 text-muted">ข้อ คำสั่ง และลำดับเหมือนใบงานที่ได้รับจากโรงเรียน</p>
          <ul className="grid gap-3 sm:grid-cols-2">
            {worksheets.map((w) => (
              <li key={w.id} className="grid">
                <Link
                  to={`/worksheet/${subject.id}/${w.id}`}
                  className="flex min-h-16 items-center gap-3 rounded-(--radius-card) border-2 border-line bg-surface p-4 shadow-(--shadow-card) transition-transform duration-200 ease-(--ease-playful) hover:-translate-y-0.5 hover:border-(--subj-strong) focus-visible:outline-3 focus-visible:outline-focus"
                >
                  <FileText className="size-7 shrink-0 text-(--subj-strong)" aria-hidden="true" />
                  <span className="grid">
                    <span className="font-semibold" lang={zh(w.title)}>
                      {w.title}
                    </span>
                    <span className="text-sm text-muted">
                      {w.subtitle ? `${w.subtitle} · ` : ''}
                      {thaiDigits(w.items)} ข้อ
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section aria-labelledby="chapters-heading" className="flex flex-col gap-4">
        <h2 id="chapters-heading" className="text-xl font-semibold">
          เลือกบทเรียน
        </h2>
        <ul className="grid gap-4 lg:grid-cols-2">
          {subject.chapters.map((chapter, i) => (
            <li key={chapter.id} className="grid">
              <Card className="flex flex-col gap-3">
                <h3 className="flex items-start gap-3 text-lg font-semibold">
                  <span className="grid size-10 shrink-0 place-items-center rounded-full bg-(--subj-soft) font-display text-lg font-bold text-(--subj-strong)">
                    {thaiDigits(i + 1)}
                  </span>
                  <span className="pt-1.5" lang={zh(chapter.title)}>
                    {chapter.title}
                  </span>
                </h3>
                <Link
                  to={`/learn/${subject.id}/${chapter.id}`}
                  className="flex min-h-12 items-center gap-2 rounded-xl bg-(--subj-soft) px-4 py-2 font-semibold text-(--subj-strong) hover:brightness-95 focus-visible:outline-3 focus-visible:outline-focus"
                >
                  <BookOpen className="size-5 shrink-0" aria-hidden="true" />
                  สรุปบทเรียน
                </Link>
                {hasQuestions && (
                  <ul className="flex flex-wrap gap-2" aria-label={`ฝึกทีละหัวข้อ บทที่ ${i + 1}`}>
                    {chapter.topics.map((t) => (
                      <li key={t.id}>
                        <Link
                          to={`/practice/${subject.id}/${t.id}`}
                          className="flex min-h-11 items-center gap-1.5 rounded-full border-2 border-line px-3 py-1 text-sm hover:border-(--subj-strong) focus-visible:outline-3 focus-visible:outline-focus"
                        >
                          <Pencil
                            className="size-4 shrink-0 text-(--subj-strong)"
                            aria-hidden="true"
                          />
                          <span lang={zh(t.title)}>{t.title}</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </Card>
            </li>
          ))}
        </ul>
      </section>

      <details className="group rounded-(--radius-card) border-2 border-dashed border-line p-4">
        <summary className="flex min-h-12 cursor-pointer list-none items-center gap-2 font-semibold text-muted focus-visible:outline-3 focus-visible:outline-focus [&::-webkit-details-marker]:hidden">
          <ChevronDown
            className="size-5 transition-transform group-open:rotate-180"
            aria-hidden="true"
          />
          สำหรับผู้ปกครอง: ขอบเขตที่สอบ และแชร์ลิงก์
        </summary>
        <div className="mt-3 flex flex-col gap-4">
          <div>
            <h2 className="mb-2 flex items-center gap-2 text-lg font-semibold">
              <ClipboardList className="size-5 text-(--subj-strong)" aria-hidden="true" />
              ขอบเขตเนื้อหาที่สอบ
            </h2>
            <ul className="list-disc space-y-1 pl-6">
              {subject.scope.map((s) => (
                <li key={s} lang={subject.lang === 'zh' ? zh(s) : undefined}>
                  {s}
                </li>
              ))}
            </ul>
            <p className="mt-2 text-sm text-muted">
              มีแบบฝึก {thaiDigits(counts.questions)} ข้อ ที่ตรวจแล้ว
            </p>
          </div>
          <ShareButton
            path={`/subjects/${subject.id}`}
            title={`ทบทวนวิชา${subject.title}`}
            text={`มาทบทวนวิชา${subject.title}กันเถอะ`}
          />
        </div>
      </details>
    </div>
  );
}

function Step({
  n,
  to,
  icon,
  title,
  detail,
}: {
  n: number;
  to: string;
  icon: ReactNode;
  title: string;
  detail: string;
}) {
  return (
    <li className="grid">
      <Link
        to={to}
        className={cn(
          'relative flex min-h-24 items-center gap-3 rounded-(--radius-card) border-2 border-line bg-surface p-4 shadow-(--shadow-card)',
          'transition-transform duration-200 ease-(--ease-playful) hover:-translate-y-1 hover:border-(--subj-strong) focus-visible:outline-3 focus-visible:outline-focus',
        )}
      >
        <span
          aria-hidden="true"
          className="grid size-12 shrink-0 place-items-center rounded-full bg-(--subj-soft) text-(--subj-strong)"
        >
          {icon}
        </span>
        <span className="grid">
          <span className="text-sm font-semibold text-(--subj-strong)">ขั้นที่ {thaiDigits(n)}</span>
          <span className="font-display text-xl font-bold">{title}</span>
          <span className="text-sm text-muted">{detail}</span>
        </span>
      </Link>
    </li>
  );
}
