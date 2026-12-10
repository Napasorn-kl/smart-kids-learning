import { PageHeader } from '@/components/layout/PageHeader';
import { ButtonLink } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/EmptyState';

export function ProgressPage() {
  return (
    <>
      <PageHeader title="ความก้าวหน้าของฉัน" subtitle="ข้อมูลถูกบันทึกไว้ในเบราว์เซอร์นี้เท่านั้น" />
      <EmptyState
        title="ยังไม่มีประวัติการเรียน"
        description="เมื่อเริ่มทำแบบฝึกหรือข้อสอบจำลอง คะแนนและความก้าวหน้าจะแสดงที่นี่"
        action={<ButtonLink to="/subjects">เลือกวิชา</ButtonLink>}
      />
    </>
  );
}
