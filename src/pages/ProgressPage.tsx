import { BookOpenCheck, Star, Target, XCircle } from 'lucide-react';
import { Link } from 'react-router';
import { PageHeader } from '@/components/layout/PageHeader';
import { ButtonLink } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { EmptyState } from '@/components/ui/EmptyState';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { SubjectIcon } from '@/components/ui/SubjectIcon';
import { badges, pct, subjectStats, type SubjectStats } from '@/features/progress/stats';
import { useProfiles, useSession } from '@/features/session/context';
import { subjectCounts, subjects, thaiDigits, topicTitle } from '@/lib/catalog';
import { AVATAR_EMOJI } from '@/storage/db';

const dateFmt = new Intl.DateTimeFormat('th-TH', {
  day: 'numeric',
  month: 'short',
  hour: '2-digit',
  minute: '2-digit',
});

export function ProgressPage() {
  const { state } = useSession();
  const { active } = useProfiles();
  const stats = subjects.map((s) => ({ subject: s, st: subjectStats(state, s.id) }));
  const anything = state.attempts.length > 0 || Object.keys(state.lessons).length > 0;
  return (
    <div className="flex flex-col gap-6">
      <PageHeader title="ความก้าวหน้าของฉัน" subtitle="ข้อมูลถูกบันทึกไว้ในเบราว์เซอร์นี้เท่านั้น" />
      <Card className="flex flex-wrap items-center gap-4">
        <span className="text-5xl" aria-hidden="true">
          {AVATAR_EMOJI[active.avatar]}
        </span>
        <div className="flex-1">
          <p className="text-xl font-bold">{active.nickname}</p>
          <p className="flex items-center gap-1 font-semibold text-muted">
            <Star className="size-5 fill-star text-star" aria-hidden="true" />
            สะสมแล้ว {thaiDigits(state.stars)} ดาว
          </p>
        </div>
        <ButtonLink to="/settings" variant="secondary">
          เปลี่ยนผู้เรียน
        </ButtonLink>
      </Card>

      <section aria-labelledby="badges-heading">
        <h2 id="badges-heading" className="mb-3 text-xl font-semibold">
          เหรียญรางวัล
        </h2>
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {badges(state).map((b) => (
            <li
              key={b.id}
              className={`flex items-center gap-3 rounded-2xl bg-surface p-3 shadow-(--shadow-card) ${b.earned ? '' : 'border-2 border-dashed border-line shadow-none'}`}
            >
              <span
                className={`text-3xl ${b.earned ? '' : 'opacity-40 grayscale'}`}
                aria-hidden="true"
              >
                {b.emoji}
              </span>
              <span className="text-sm font-semibold">
                {b.title}
                <span className="block font-normal text-muted">
                  {b.earned ? 'ได้แล้ว' : 'ยังไม่ได้'}
                </span>
              </span>
            </li>
          ))}
        </ul>
      </section>

      {!anything ? (
        <EmptyState
          title="ยังไม่มีประวัติการเรียน"
          description="เมื่อเริ่มทำแบบฝึกหรือข้อสอบจำลอง คะแนนและความก้าวหน้าจะแสดงที่นี่"
          action={<ButtonLink to="/subjects">เลือกวิชา</ButtonLink>}
        />
      ) : (
        <section aria-labelledby="subjects-progress-heading" className="flex flex-col gap-4">
          <h2 id="subjects-progress-heading" className="text-xl font-semibold">
            รายวิชา
          </h2>
          {stats.map(({ subject, st }) => (
            <SubjectProgress key={subject.id} title={subject.title} st={st} />
          ))}
        </section>
      )}
    </div>
  );
}

function SubjectProgress({ title, st }: { title: string; st: SubjectStats }) {
  const lessons = subjectCounts(st.subjectId).lessons;
  const touched = st.attempts.length > 0 || st.lessonsDone > 0;
  return (
    <Card data-subject={st.subjectId} className="flex flex-col gap-4">
      <h3 className="flex items-center gap-3 text-lg font-bold">
        <span className="grid size-11 place-items-center rounded-xl bg-(--subj-soft) text-(--subj-strong)">
          <SubjectIcon id={st.subjectId} className="size-6" />
        </span>
        <Link to={`/subjects/${st.subjectId}`} className="underline-offset-4 hover:underline">
          {title}
        </Link>
      </h3>
      {!touched ? (
        <p className="text-muted">ยังไม่ได้เริ่มวิชานี้</p>
      ) : (
        <>
          <dl className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <Stat
              label="ครั้งล่าสุด"
              value={
                st.latest && st.latest.maxScore > 0
                  ? `${pct(st.latest.score, st.latest.maxScore)}%`
                  : '–'
              }
            />
            <Stat label="ดีที่สุด" value={st.best !== undefined ? `${st.best}%` : '–'} />
            <Stat label="ทำไปแล้ว" value={`${thaiDigits(st.attempts.length)} ชุด`} />
            <Stat label="ดาว" value={thaiDigits(st.stars)} />
          </dl>
          <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
            <span className="flex items-center gap-1">
              <BookOpenCheck className="size-4" aria-hidden="true" />
              อ่านบทเรียนจบ {thaiDigits(st.lessonsDone)}/{thaiDigits(lessons)} บท
            </span>
            <span className="flex items-center gap-1">
              <XCircle className="size-4" aria-hidden="true" />
              ข้อที่ยังผิด {thaiDigits(st.wrong)} ข้อ
            </span>
          </div>
          {st.topics.length > 0 && (
            <div>
              <h4 className="mb-2 font-semibold">ความแม่นยำรายหัวข้อ</h4>
              <ul className="flex flex-col gap-2">
                {st.topics.map((t) => {
                  const name = topicTitle(st.subjectId, t.topicId);
                  return (
                    <li key={t.topicId}>
                      <span className="text-sm">{name}</span>
                      <ProgressBar value={t.score} max={t.maxScore} label={`ความแม่นยำ ${name}`} />
                    </li>
                  );
                })}
              </ul>
            </div>
          )}
          {st.recommended.length > 0 && (
            <div>
              <h4 className="mb-2 font-semibold">แนะนำให้ฝึกเพิ่ม</h4>
              <ul className="flex flex-wrap gap-2">
                {st.recommended.map((t) => (
                  <li key={t.topicId}>
                    <ButtonLink
                      to={`/practice/${st.subjectId}/${t.topicId}`}
                      variant="secondary"

                      icon={<Target className="size-4" aria-hidden="true" />}
                    >
                      {topicTitle(st.subjectId, t.topicId)}
                    </ButtonLink>
                  </li>
                ))}
              </ul>
            </div>
          )}
          {st.wrong > 0 && (
            <ButtonLink to={`/review/${st.subjectId}`} variant="secondary" className="w-fit">
              ทบทวนข้อที่ผิด
            </ButtonLink>
          )}
          <details>
            <summary className="cursor-pointer font-semibold">ประวัติ 10 ครั้งล่าสุด</summary>
            <ol className="mt-2 flex flex-col gap-1 text-sm">
              {st.history.map((a) => (
                <li
                  key={a.finishedAt}
                  className="flex justify-between gap-3 border-b border-line py-1"
                >
                  <span>
                    {a.kind === 'exam'
                      ? 'ข้อสอบจำลอง'
                      : a.topicId && a.topicId !== 'all'
                        ? topicTitle(st.subjectId, a.topicId)
                        : 'แบบฝึกรวม'}
                    <span className="block text-muted">{dateFmt.format(a.finishedAt)}</span>
                  </span>
                  <span className="font-semibold tabular-nums">
                    {thaiDigits(a.score)}/{thaiDigits(a.maxScore)}
                  </span>
                </li>
              ))}
            </ol>
          </details>
        </>
      )}
    </Card>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl bg-bg p-3 text-center">
      <dt className="text-sm text-muted">{label}</dt>
      <dd className="text-xl font-bold tabular-nums">{value}</dd>
    </div>
  );
}
