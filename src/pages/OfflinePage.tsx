import { WifiOff } from 'lucide-react';
import { PageHeader } from '@/components/layout/PageHeader';
import { ButtonLink } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { useOnline } from '@/features/pwa/sw';

/** /offline — what still works without internet. */
export function OfflinePage() {
  const online = useOnline();
  return (
    <div className="flex flex-col gap-4">
      <PageHeader title="ใช้งานแบบออฟไลน์" />
      <Card className="flex flex-col gap-3">
        <p className="flex items-center gap-2 text-lg font-semibold">
          <WifiOff className="size-6" aria-hidden="true" />
          {online ? 'ตอนนี้เชื่อมต่ออินเทอร์เน็ตอยู่' : 'ตอนนี้ไม่มีอินเทอร์เน็ต'}
        </p>
        <p>
          ถ้าเคยเปิดเว็บนี้มาก่อนแล้ว บทเรียน แบบฝึก และข้อสอบจำลองทุกวิชาใช้ได้แม้ไม่มีอินเทอร์เน็ต
          ความก้าวหน้าบันทึกไว้ในเครื่องนี้ตามปกติ
        </p>
        <p className="text-muted">
          ตัวอักษรภาษาจีนบางตัวอาจแสดงเป็นฟอนต์ของเครื่อง ถ้ายังไม่เคยเปิดบทเรียนภาษาจีนตอนมีอินเทอร์เน็ต
        </p>
        <ButtonLink to="/subjects" className="w-fit">
          ไปเลือกวิชา
        </ButtonLink>
      </Card>
    </div>
  );
}
