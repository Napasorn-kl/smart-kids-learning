import {
  Apple,
  BookOpenText,
  FlaskConical,
  Globe,
  Landmark,
  Languages,
  PenTool,
  type LucideIcon,
} from 'lucide-react';
import type { SubjectId } from '@/schemas/content';

const icons: Record<SubjectId, LucideIcon> = {
  thai: BookOpenText,
  english: Languages,
  science: FlaskConical,
  social: Globe,
  history: Landmark,
  health: Apple,
  chinese: PenTool,
};

export function SubjectIcon({ id, className }: { id: SubjectId; className?: string }) {
  const Icon = icons[id];
  return <Icon className={className} aria-hidden="true" strokeWidth={2.2} />;
}
