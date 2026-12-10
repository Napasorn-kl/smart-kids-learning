import { Star } from 'lucide-react';
import { Link } from 'react-router';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { SubjectIcon } from '@/components/ui/SubjectIcon';
import { subjectStats } from '@/features/progress/stats';
import { useSession } from '@/features/session/context';
import { subjectCounts, thaiDigits, topicCount } from '@/lib/catalog';
import type { Subject } from '@/schemas/content';

/**
 * Big, colourful tile a child can tap. Shows only what a child cares about: the subject,
 * a progress bar and stars (topics practised + lessons finished, from local storage).
 */
export function SubjectCard({ subject }: { subject: Subject }) {
  const counts = subjectCounts(subject.id);
  const st = subjectStats(useSession().state, subject.id);
  const completed = st.topics.length + st.lessonsDone;
  const total = topicCount(subject) + counts.lessons;
  return (
    <Link
      to={`/subjects/${subject.id}`}
      data-subject={subject.id}
      className="group flex flex-col items-center gap-3 rounded-(--radius-card) border-b-4 border-(--subj-strong)/40 bg-surface p-4 text-center shadow-(--shadow-card) transition-transform duration-200 ease-(--ease-playful) hover:-translate-y-1 focus-visible:-translate-y-1 active:translate-y-0.5 sm:p-5"
    >
      <span className="grid size-20 shrink-0 place-items-center rounded-3xl bg-(--subj-soft) text-(--subj-strong) transition-transform duration-200 ease-(--ease-playful) group-hover:scale-110 sm:size-24">
        <SubjectIcon id={subject.id} className="size-11 sm:size-12" />
      </span>
      <h2 className="text-xl font-bold sm:text-2xl">{subject.title}</h2>
      <div className="mt-auto flex w-full flex-col gap-2">
        <ProgressBar value={completed} max={total || 1} label={`ความคืบหน้าวิชา${subject.title}`} />
        <p className="flex items-center justify-center gap-1 font-semibold text-muted">
          <Star className="size-5 fill-star text-star" aria-hidden="true" />
          {thaiDigits(st.stars)} ดาว
        </p>
      </div>
    </Link>
  );
}
