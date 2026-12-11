import { MixedText } from '@/components/ui/MixedText';
import { ArrowLeft } from 'lucide-react';
import type { ReactNode } from 'react';
import { Link } from 'react-router';

interface Props {
  title: string;
  subtitle?: string;
  back?: { to: string; label: string };
  actions?: ReactNode;
  icon?: ReactNode;
}

export function PageHeader({ title, subtitle, back, actions, icon }: Props) {
  return (
    <div className="mb-6 flex flex-col gap-3">
      {back && (
        <Link
          to={back.to}
          className="inline-flex min-h-12 w-fit items-center gap-2 rounded-xl pr-3 font-semibold text-muted hover:text-ink"
        >
          <ArrowLeft className="size-5" aria-hidden="true" />
          {back.label}
        </Link>
      )}
      <div className="flex flex-wrap items-center gap-4">
        {icon}
        <div className="min-w-0 flex-1">
          <h1 className="text-[1.75rem] font-bold sm:text-4xl">
            <MixedText text={title} />
          </h1>
          {subtitle && <p className="mt-1 text-muted">{subtitle}</p>}
        </div>
        {actions}
      </div>
    </div>
  );
}
