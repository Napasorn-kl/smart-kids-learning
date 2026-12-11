import type { HTMLAttributes } from 'react';
import { cn } from '@/lib/cn';

export function Card({ className, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn(
        'min-w-0 rounded-(--radius-card) bg-surface p-4 shadow-(--shadow-card) min-[400px]:p-5 sm:p-6',
        className,
      )}
      {...rest}
    />
  );
}
