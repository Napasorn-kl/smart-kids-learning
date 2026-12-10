import { BookOpen, ClipboardList, Layers, RotateCcw, Target, Timer } from 'lucide-react';
import { Link, useParams } from 'react-router';
import { PageHeader } from '@/components/layout/PageHeader';
import { ButtonLink } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { ShareButton } from '@/components/ui/ShareButton';
import { SubjectIcon } from '@/components/ui/SubjectIcon';
import { getSubject, subjectCounts, thaiDigits } from '@/lib/catalog';
import { NotFoundPage } from '@/pages/NotFoundPage';

export function SubjectPage() {
  const { subjectId } = useParams();
  const subject = getSubject(subjectId);
  if (!subject) return <NotFoundPage />;
  const counts = subjectCounts(subject.id);

  const modes = [
    { to: `/practice/${subject.id}/all`, label: 'แบบฝึกรวมวิชา', icon: Target },
    { to: `/exam/${subject.id}`, label: 'ข้อสอบจำลอง', icon: Timer },
    { to: `/review/${subject.id}`, label: 'ทบทวนข้อผิด', icon: RotateCcw },
  ];

  return (
    <div data-subject={subject.id} className="flex flex-col gap-6">
      <PageHeader
        back={{ to: '/subjects', label: 'วิชาทั้งหมด' }}
        title={subject.title}
        subtitle={`${thaiDigits(subject.chapters.length)} บท · ${
          counts.questions > 0 ? `${thaiDigits(counts.questions)} ข้อฝึก` : 'กำลังเตรียมแบบฝึก'
        }`}
        icon={
          <span className="grid size-16 place-items-center rounded-2xl bg-(--subj-soft) text-(--subj-strong)">
            <SubjectIcon id={subject.id} className="size-9" />
          </span>
        }
      />

      <Card className="bg-(--subj-soft)">
        <h2 className="mb-2 flex items-center gap-2 text-lg font-semibold">
          <ClipboardList className="size-5 text-(--subj-strong)" aria-hidden="true" />
          ขอบเขตเนื้อหาที่สอบ
        </h2>
        <ul className="list-disc space-y-1 pl-6">
          {subject.scope.map((s) => (
            <li key={s} lang={subject.lang === 'zh' && /[一-鿿]/.test(s) ? 'zh' : undefined}>
              {s}
            </li>
          ))}
        </ul>
      </Card>

      <nav aria-label={`โหมดฝึกวิชา${subject.title}`} className="grid gap-3 sm:grid-cols-3">
        {modes.map(({ to, label, icon: Icon }) => (
          <ButtonLink
            key={to}
            to={to}
            variant="secondary"
            size="lg"
            icon={<Icon className="size-6" aria-hidden="true" />}
          >
            {label}
          </ButtonLink>
        ))}
      </nav>

      <section aria-labelledby="chapters-heading" className="flex flex-col gap-4">
        <h2 id="chapters-heading" className="text-xl font-semibold">
          บทเรียนและหัวข้อย่อย
        </h2>
        {subject.chapters.map((chapter, i) => (
          <Card key={chapter.id}>
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <h3
                className="text-lg font-semibold"
                lang={/[一-鿿]/.test(chapter.title) ? 'zh' : undefined}
              >
                <span className="mr-2 text-(--subj-strong)">บทที่ {thaiDigits(i + 1)}</span>
                {chapter.title}
              </h3>
              <ButtonLink
                to={`/learn/${subject.id}/${chapter.id}`}
                variant="ghost"
                icon={<BookOpen className="size-5" aria-hidden="true" />}
              >
                สรุปบทเรียน
              </ButtonLink>
            </div>
            <ul className="grid gap-2 sm:grid-cols-2">
              {chapter.topics.map((t) => (
                <li key={t.id}>
                  <Link
                    to={`/practice/${subject.id}/${t.id}`}
                    className="flex min-h-12 items-center gap-2 rounded-xl border border-line px-4 py-2 hover:bg-(--subj-soft)"
                  >
                    <Layers className="size-4 shrink-0 text-(--subj-strong)" aria-hidden="true" />
                    <span>{t.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </Card>
        ))}
      </section>

      <ShareButton
        path={`/subjects/${subject.id}`}
        title={`ทบทวนวิชา${subject.title}`}
        text={`มาทบทวนวิชา${subject.title}กันเถอะ`}
      />
    </div>
  );
}
