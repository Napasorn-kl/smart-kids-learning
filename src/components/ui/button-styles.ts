import { cn } from '@/lib/cn';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger';
export type ButtonSize = 'md' | 'lg';

const base =
  'inline-flex items-center justify-center gap-2 rounded-(--radius-control) font-display font-semibold ' +
  'transition-transform duration-150 ease-(--ease-playful) active:translate-y-0.5 select-none ' +
  'disabled:opacity-50 disabled:pointer-events-none';

const variants: Record<ButtonVariant, string> = {
  primary: 'bg-(--subj-strong) text-white shadow-(--shadow-pressable) hover:brightness-110',
  secondary:
    'bg-surface text-(--subj-strong) border-2 border-(--subj-strong)/30 hover:bg-(--subj-soft)',
  ghost: 'text-ink hover:bg-(--subj-soft)',
  danger: 'bg-danger text-white shadow-(--shadow-pressable) hover:brightness-110',
};

const sizes: Record<ButtonSize, string> = {
  md: 'min-h-12 px-5 text-base',
  lg: 'min-h-14 px-7 text-lg',
};

export function buttonClass(
  variant: ButtonVariant = 'primary',
  size: ButtonSize = 'md',
  extra?: string,
) {
  return cn(base, variants[variant], sizes[size], extra);
}
