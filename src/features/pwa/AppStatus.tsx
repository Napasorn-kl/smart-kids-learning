import { RefreshCw, WifiOff } from 'lucide-react';
import { Link, useLocation } from 'react-router';
import { Button } from '@/components/ui/Button';
import { applyUpdate, useOnline, useUpdateWaiting } from './sw';

/** Offline notice + "new version" banner. The update banner never appears during an exam. */
export function AppStatus() {
  const waiting = useUpdateWaiting();
  const online = useOnline();
  const { pathname } = useLocation();
  const inExam = pathname.startsWith('/exam/');
  return (
    <>
      {!online && (
        <p
          role="status"
          className="mb-4 flex flex-wrap items-center gap-2 rounded-xl bg-warn-soft p-3 font-semibold text-warn"
        >
          <WifiOff className="size-5" aria-hidden="true" />
          ตอนนี้ไม่มีอินเทอร์เน็ต ยังเรียนต่อได้ตามปกติ
          <Link to="/offline" className="underline underline-offset-4">
            ดูรายละเอียด
          </Link>
        </p>
      )}
      {waiting && !inExam && (
        <div
          role="status"
          className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-brand-soft p-3"
        >
          <p className="font-semibold">มีเว็บเวอร์ชันใหม่ กดอัปเดตเมื่อพร้อม (ข้อมูลไม่หาย)</p>
          <Button icon={<RefreshCw className="size-5" aria-hidden="true" />} onClick={applyUpdate}>
            อัปเดต
          </Button>
        </div>
      )}
    </>
  );
}
