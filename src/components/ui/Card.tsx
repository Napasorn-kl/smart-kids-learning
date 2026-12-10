import type { HTMLAttributes } from 'react';
import { cn } from '@/lib/cn';

export function Card({ className, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        'rounded-(--radius-card) bg-surface p-5 shadow-(--shadow-card) sm:p-6',
        className,
      )}
      {...rest}
    />
  );
}
