import type { ReactNode } from 'react';
import { Mascot } from '@/components/ui/Mascot';

interface Props {
  title: string;
  description?: string;
  action?: ReactNode;
  mood?: 'happy' | 'thinking';
  /** Use 1 when the empty state is the page's main heading (404, error). */
  level?: 1 | 2;
}

export function EmptyState({ title, description, action, mood = 'happy', level = 2 }: Props) {
  return (
    <div className="flex flex-col items-center gap-3 px-4 py-10 text-center">
      <Mascot mood={mood} className="size-28" />
      {level === 1 ? (
        <h1 className="font-display text-2xl font-bold">{title}</h1>
      ) : (
        <h2 className="text-xl font-semibold">{title}</h2>
      )}
      {description && <p className="max-w-md text-muted">{description}</p>}
      {action && <div className="mt-2">{action}</div>}
    </div>
  );
}
