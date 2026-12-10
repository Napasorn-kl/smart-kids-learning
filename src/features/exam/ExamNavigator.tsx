import { Check, Flag } from 'lucide-react';
import { cn } from '@/lib/cn';

interface Props {
  total: number;
  current: number;
  answered: (i: number) => boolean;
  flagged: (i: number) => boolean;
  onJump: (i: number) => void;
}

/** Grid of question numbers: answered (✓, filled) / not answered (empty) / flagged (🚩) — colour + symbol. */
export function ExamNavigator({ total, current, answered, flagged, onJump }: Props) {
  return (
    <nav aria-label="ภาพรวมข้อสอบ">
      <ul className="grid grid-cols-5 gap-2 sm:grid-cols-8">
        {Array.from({ length: total }, (_, i) => {
          const a = answered(i);
          const f = flagged(i);
          const state = [a ? 'ตอบแล้ว' : 'ยังไม่ตอบ', f ? 'ทำเครื่องหมาย' : '']
            .filter(Boolean)
            .join(', ');
          return (
            <li key={i}>
              <button
                type="button"
                onClick={() => onJump(i)}
                aria-current={i === current ? 'step' : undefined}
                aria-label={`ข้อ ${i + 1}: ${state}`}
                className={cn(
                  'relative grid h-12 w-full place-items-center rounded-xl border-2 font-display font-semibold tabular-nums',
                  a
                    ? 'border-(--subj-strong) bg-(--subj-soft) text-(--subj-strong)'
                    : 'border-line bg-surface',
                  i === current && 'ring-3 ring-focus ring-offset-2',
                )}
              >
                {i + 1}
                {a && <Check className="absolute top-0.5 right-0.5 size-3.5" aria-hidden="true" />}
                {f && (
                  <Flag
                    className="absolute top-0.5 left-0.5 size-3.5 fill-warn text-warn"
                    aria-hidden="true"
                  />
                )}
              </button>
            </li>
          );
        })}
      </ul>
      <p className="mt-2 flex flex-wrap gap-4 text-sm text-muted" aria-hidden="true">
        <span className="inline-flex items-center gap-1">
          <Check className="size-4" /> ตอบแล้ว
        </span>
        <span className="inline-flex items-center gap-1">
          <Flag className="size-4 fill-warn text-warn" /> ทำเครื่องหมาย
        </span>
      </p>
    </nav>
  );
}
