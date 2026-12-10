import { Star } from 'lucide-react';
import { Link } from 'react-router';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { SubjectIcon } from '@/components/ui/SubjectIcon';
import { subjectStats } from '@/features/progress/stats';
import { useSession } from '@/features/session/context';
import { subjectCounts, thaiDigits, topicCount } from '@/lib/catalog';
import type { Subject } from '@/schemas/content';

/** Progress = topics practised + lessons finished, out of all topics + lessons (from local storage). */
export function SubjectCard({ subject }: { subject: Subject }) {
  const counts = subjectCounts(subject.id);
  const topics = topicCount(subject);
  const st = subjectStats(useSession().state, subject.id);
  const progress = {
    completed: st.topics.length + st.lessonsDone,
    total: topics + counts.lessons,
    stars: st.stars,
  };
  return (
    <Link
      to={`/subjects/${subject.id}`}
      data-subject={subject.id}
      className="group flex flex-col gap-4 rounded-(--radius-card) bg-surface p-5 shadow-(--shadow-card) transition-transform duration-200 ease-(--ease-playful) hover:-translate-y-1 focus-visible:-translate-y-1"
    >
      <div className="flex items-start gap-4">
        <span className="grid size-16 shrink-0 place-items-center rounded-2xl bg-(--subj-soft) text-(--subj-strong)">
          <SubjectIcon id={subject.id} className="size-9" />
        </span>
        <div className="min-w-0">
          <h2 className="text-xl font-bold">{subject.title}</h2>
          <p className="text-sm text-muted">{thaiDigits(topics)} หัวข้อ</p>
          <p className="text-sm text-muted">
            {counts.questions > 0 ? `${thaiDigits(counts.questions)} ข้อฝึก` : 'กำลังเตรียมแบบฝึก'}
          </p>
        </div>
      </div>
      <div className="mt-auto flex flex-col gap-2">
        <ProgressBar
          value={progress?.completed ?? 0}
          max={progress?.total || 1}
          label={`ความคืบหน้าวิชา${subject.title}`}
        />
        <p className="flex items-center gap-1 text-sm font-semibold text-muted">
          <Star className="size-4 fill-star text-star" aria-hidden="true" />
          {thaiDigits(progress?.stars ?? 0)} ดาว
        </p>
      </div>
    </Link>
  );
}
