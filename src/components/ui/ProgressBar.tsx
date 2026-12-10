import { cn } from '@/lib/cn';

interface Props {
  value: number;
  max: number;
  label: string;
  className?: string;
}

/** Accessible progress bar; always shows the numeric value as text too. */
export function ProgressBar({ value, max, label, className }: Props) {
  const pct = max > 0 ? Math.round((Math.min(value, max) / max) * 100) : 0;
  return (
    <div className={cn('flex items-center gap-3', className)}>
      <div
        role="progressbar"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={max}
        aria-valuenow={Math.min(value, max)}
        className="h-3 flex-1 overflow-hidden rounded-full bg-line"
      >
        <div
          className="h-full rounded-full bg-(--subj) transition-[width] duration-300"
          style={{ width: `${pct}%` }}
        />
      </div>
      <span className="min-w-12 text-right text-sm font-semibold text-muted tabular-nums">
        {pct}%
      </span>
    </div>
  );
}
