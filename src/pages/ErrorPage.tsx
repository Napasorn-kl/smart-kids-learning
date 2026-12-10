import { ButtonLink } from '@/components/ui/Button';
import { EmptyState } from '@/components/ui/EmptyState';

export function ErrorPage() {
  return (
    <main className="mx-auto max-w-xl p-6">
      <EmptyState
        mood="thinking"
        level={1}
        title="อุ๊ย! มีบางอย่างผิดพลาด"
        description="ลองโหลดหน้าใหม่อีกครั้ง ข้อมูลความก้าวหน้าของหนูยังอยู่ครบ"
        action={<ButtonLink to="/">กลับหน้าแรก</ButtonLink>}
      />
    </main>
  );
}
