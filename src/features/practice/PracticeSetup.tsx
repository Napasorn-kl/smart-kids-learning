import { ChevronDown, Play } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { ChoiceChips } from '@/components/ui/ChoiceChips';
import { countChoices, type Difficulty } from '@/features/content/select';
import type { Question } from '@/features/question-engine';
import { thaiDigits } from '@/lib/catalog';
import { cn } from '@/lib/cn';

const DIFFICULTY: Record<Difficulty, string> = {
  easy: 'ง่าย',
  medium: 'ปานกลาง',
  challenging: 'ท้าทาย',
};

export interface PracticeOptions {
  count: number;
  difficulty: Difficulty | 'any';
  /** Wrong-before first, then easy → hard (see smartSelect). */
  smart?: boolean;
}

interface Preset {
  id: string;
  emoji: string;
  title: string;
  detail: string;
  options: PracticeOptions;
  recommended?: boolean;
}

/** Big one-tap presets for children; the detailed controls are folded away for parents. */
export function PracticeSetup({
  pool,
  wrongCount = 0,
  onStart,
}: {
  pool: Question[];
  /** Questions in this pool the child answered wrong before. */
  wrongCount?: number;
  onStart: (o: PracticeOptions) => void;
}) {
  const n = (d: Difficulty) => pool.filter((q) => q.difficulty === d).length;
  const ten = Math.min(10, pool.length);
  const presets: Preset[] = [
    {
      id: 'smart',
      emoji: '🦉',
      title: 'ทบทวนวันนี้',
      detail:
        wrongCount > 0
          ? `${thaiDigits(ten)} ข้อ · มีข้อที่เคยผิด ${thaiDigits(wrongCount)} ข้อ มาฝึกอีกรอบ เริ่มจากง่ายไปยาก`
          : `${thaiDigits(ten)} ข้อ · เริ่มจากง่ายไปยาก`,
      options: { count: ten, difficulty: 'any', smart: true },
      recommended: true,
    },
  ];
  if (n('easy') >= 3)
    presets.push({
      id: 'warmup',
      emoji: '🌱',
      title: 'อุ่นเครื่อง',
      detail: `${thaiDigits(Math.min(5, n('easy')))} ข้อ ระดับง่าย`,
      options: { count: Math.min(5, n('easy')), difficulty: 'easy' },
    });
  presets.push({
    id: 'normal',
    emoji: '✏️',
    title: 'ฝึกปกติ',
    detail: `${thaiDigits(ten)} ข้อ คละทุกระดับ`,
    options: { count: ten, difficulty: 'any' },
  });
  if (n('challenging') >= 3)
    presets.push({
      id: 'challenge',
      emoji: '🚀',
      title: 'ท้าทาย',
      detail: `${thaiDigits(Math.min(10, n('challenging')))} ข้อ ระดับยาก`,
      options: { count: Math.min(10, n('challenging')), difficulty: 'challenging' },
    });

  return (
    <div className="grid gap-6">
      <p className="text-lg">
        เลือกแบบที่อยากฝึกได้เลย{' '}
        <span className="text-muted">(มีแบบฝึก {thaiDigits(pool.length)} ข้อ)</span>
      </p>
      <ul className="grid gap-4 sm:grid-cols-2" aria-label="แบบฝึกที่แนะนำ">
        {presets.map((p) => (
          <li key={p.id}>
            <button
              type="button"
              data-preset={p.id}
              onClick={() => onStart(p.options)}
              className={cn(
                'flex h-full min-h-28 w-full items-center gap-4 rounded-(--radius-card) border-2 bg-surface p-5 text-left shadow-(--shadow-card)',
                'transition-transform duration-200 ease-(--ease-playful) hover:-translate-y-1 active:translate-y-0.5',
                'focus-visible:outline-3 focus-visible:outline-focus',
                p.recommended ? 'border-(--subj-strong) bg-(--subj-soft)' : 'border-line',
              )}
            >
              <span aria-hidden="true" className="text-5xl leading-none">
                {p.emoji}
              </span>
              <span className="grid min-w-0 gap-1">
                <span className="flex flex-wrap items-center gap-2 font-display text-2xl font-bold">
                  {p.title}
                  {p.recommended && (
                    <span className="rounded-full bg-(--subj-strong) px-2 py-0.5 text-sm text-white">
                      แนะนำ
                    </span>
                  )}
                </span>
                <span className="text-muted">{p.detail}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>
      <CustomSetup pool={pool} onStart={onStart} />
    </div>
  );
}

/** Original detailed controls (difficulty + count), folded under "เลือกเอง". */
function CustomSetup({
  pool,
  onStart,
}: {
  pool: Question[];
  onStart: (o: PracticeOptions) => void;
}) {
  const levels = (Object.keys(DIFFICULTY) as Difficulty[]).filter((d) =>
    pool.some((q) => q.difficulty === d),
  );
  const [difficulty, setDifficulty] = useState<Difficulty | 'any'>('any');
  const available =
    difficulty === 'any' ? pool.length : pool.filter((q) => q.difficulty === difficulty).length;
  const counts = countChoices(available);
  const [count, setCount] = useState(counts[0]!);
  const safeCount = counts.includes(count) ? count : counts[counts.length - 1]!;

  return (
    <details className="group">
      <summary className="flex min-h-12 w-fit cursor-pointer list-none items-center gap-2 rounded-full px-3 font-semibold text-muted hover:text-ink focus-visible:outline-3 focus-visible:outline-focus [&::-webkit-details-marker]:hidden">
        <ChevronDown
          className="size-5 transition-transform group-open:rotate-180"
          aria-hidden="true"
        />
        เลือกเอง (ระดับความยาก / จำนวนข้อ)
      </summary>
      <Card className="mt-3 grid gap-6">
        {levels.length > 1 && (
          <ChoiceChips
            legend="ระดับความยาก"
            name="difficulty"
            value={difficulty}
            onChange={setDifficulty}
            options={[
              { value: 'any', label: 'ทุกระดับ' },
              ...levels.map((l) => ({ value: l, label: DIFFICULTY[l] })),
            ]}
          />
        )}
        <ChoiceChips
          legend="จำนวนข้อ"
          name="count"
          value={safeCount}
          onChange={setCount}
          options={counts.map((c) => ({
            value: c,
            label: c === available ? `ทั้งหมด (${c} ข้อ)` : `${c} ข้อ`,
          }))}
        />
        <Button
          size="lg"
          className="w-fit"
          onClick={() => onStart({ count: safeCount, difficulty })}
          icon={<Play aria-hidden="true" />}
        >
          เริ่มฝึก
        </Button>
      </Card>
    </details>
  );
}
