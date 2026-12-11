import { Timer as TimerIcon } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { formatClock } from './format';
import { cn } from '@/lib/cn';

/** Calm countdown: no flashing; one polite announcement at 5 minutes; calls onExpire once. */
export function Timer({ deadline, onExpire }: { deadline: number; onExpire: () => void }) {
  const [now, setNow] = useState(() => Date.now());
  const expired = useRef(false);
  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);
  const left = deadline - now;
  useEffect(() => {
    if (left <= 0 && !expired.current) {
      expired.current = true;
      onExpire();
    }
  }, [left, onExpire]);
  const warn = left <= 5 * 60_000;
  return (
    <div className="flex items-center gap-2">
      <span
        role="timer"
        aria-label={`เวลาที่เหลือ ${formatClock(left)} นาที`}
        className={cn(
          'inline-flex items-center gap-1 rounded-full px-3 py-1 font-display font-semibold tabular-nums',
          warn ? 'bg-warn-soft text-warn' : 'bg-surface text-ink',
        )}
      >
        <TimerIcon className="size-5" aria-hidden="true" />
        {formatClock(left)}
      </span>
      <span aria-live="polite" className="sr-only">
        {warn && left > 0 ? 'เหลือเวลาน้อยกว่า 5 นาที' : ''}
      </span>
    </div>
  );
}
