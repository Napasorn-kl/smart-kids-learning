import { ShieldCheck } from 'lucide-react';
import { PageHeader } from '@/components/layout/PageHeader';
import { Card } from '@/components/ui/Card';
import { ShareButton } from '@/components/ui/ShareButton';

export function SettingsPage() {
  return (
    <div className="flex flex-col gap-4">
      <PageHeader title="ตั้งค่า" />
      <Card>
        <h2 className="mb-2 flex items-center gap-2 text-lg font-semibold">
          <ShieldCheck className="size-5 text-success" aria-hidden="true" />
          ข้อมูลของฉันอยู่ที่ไหน
        </h2>
        <p>
          ความก้าวหน้าถูกบันทึกไว้ในเบราว์เซอร์ของอุปกรณ์นี้เท่านั้น ไม่มีการส่งข้อมูลออกไปภายนอก
          ถ้าเปลี่ยนเครื่องหรือเปลี่ยนเบราว์เซอร์ ให้ใช้ปุ่ม &ldquo;สำรองข้อมูล&rdquo; (จะเปิดให้ใช้เร็ว ๆ นี้)
        </p>
      </Card>
      <Card>
        <h2 className="mb-3 text-lg font-semibold">แชร์เว็บไซต์นี้</h2>
        <ShareButton path="/" title="Smart Kids Learning" text="เว็บทบทวนบทเรียน ป.3 ฟรี ไม่ต้องสมัคร" />
      </Card>
    </div>
  );
}
