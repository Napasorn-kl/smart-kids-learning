import { ButtonLink } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/EmptyState';

/** Placeholder used by routes whose features arrive in later phases. */
export function ComingSoon({ what, back }: { what: string; back: { to: string; label: string } }) {
  return (
    <EmptyState
      mood="thinking"
      title={`${what}กำลังเตรียมอยู่`}
      description="ฮูกกี้กำลังจัดเตรียมเนื้อหาส่วนนี้ให้ถูกต้องก่อนเปิดให้ใช้งาน แวะกลับมาอีกครั้งนะ"
      action={
        <ButtonLink to={back.to} variant="secondary">
          {back.label}
        </ButtonLink>
      }
    />
  );
}
