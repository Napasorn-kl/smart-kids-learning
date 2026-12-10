import { ButtonLink } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/EmptyState';

export function NotFoundPage() {
  return (
    <EmptyState
      mood="thinking"
      level={1}
      title="ไม่พบหน้าที่ต้องการ"
      description="ลิงก์อาจไม่ถูกต้อง หรือหน้านี้ถูกย้ายไปแล้ว"
      action={<ButtonLink to="/">กลับหน้าแรก</ButtonLink>}
    />
  );
}
