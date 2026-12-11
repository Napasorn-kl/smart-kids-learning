import { PageHeader } from '@/components/layout/PageHeader';
import { SubjectCard } from '@/components/SubjectCard';
import { defaultCurriculum, subjects } from '@/lib/catalog';

export function SubjectsPage() {
  return (
    <>
      <PageHeader
        title="เลือกวิชา"
        subtitle={`${defaultCurriculum.title} · ${defaultCurriculum.examLabel}`}
      />
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {subjects.map((s) => (
          <li key={s.id} className="grid">
            <SubjectCard subject={s} />
          </li>
        ))}
      </ul>
    </>
  );
}
