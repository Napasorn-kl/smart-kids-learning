import { Check, X } from 'lucide-react';
import type { DisplayOrder, GradeResult, Item } from '../types';
import type { Mark } from './helpers';
import { cn } from '@/lib/cn';
import { withBase } from '@/lib/base-url';

export interface RendererProps<Q, R> {
  question: Q;
  response: R | undefined;
  onChange: (next: R) => void;
  /** Inputs disabled (after checking in practice, or in review). */
  locked: boolean;
  /** When present, show right/wrong marks. Never passed during an exam. */
  result?: GradeResult;
  order: DisplayOrder;
  /** Unique prefix for input names/ids (several questions can share a page). */
  uid: string;
}

export function ItemContent({ item, className }: { item: Item; className?: string }) {
  return (
    <span className={cn('flex min-w-0 items-center gap-3', className)}>
      {item.media && (
        <img
          src={withBase(item.media.src)}
          alt={item.media.alt}
          className="size-16 shrink-0 rounded-xl object-contain"
          loading="lazy"
        />
      )}
      <span lang={item.lang} className={cn(item.lang === 'zh' && 'text-2xl')}>
        {item.text}
      </span>
    </span>
  );
}

/** Colour + icon + text (never colour alone) for a marked choice. */
export function MarkBadge({ mark }: { mark: Mark }) {
  if (!mark) return null;
  const label = mark === 'correct' ? 'ถูก' : mark === 'wrong' ? 'ไม่ถูก' : 'คำตอบที่ถูก';
  const Icon = mark === 'wrong' ? X : Check;
  return (
    <span
      className={cn(
        'ml-auto inline-flex shrink-0 items-center gap-1 rounded-full px-2 py-0.5 text-sm font-semibold',
        mark === 'wrong' ? 'bg-danger text-white' : 'bg-success text-white',
      )}
    >
      <Icon className="size-4" aria-hidden="true" />
      {label}
    </span>
  );
}
