import { Play } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { ChoiceChips } from '@/components/ui/ChoiceChips';
import { countChoices } from '@/features/content/select';

export function ExamSetup({
  total,
  onStart,
}: {
  total: number;
  onStart: (count: number, minutes: number | null) => void;
}) {
  const counts = countChoices(total, [10, 20]);
  const [count, setCount] = useState(counts[counts.length - 1]!);
  const [minutes, setMinutes] = useState<number>(0);
  return (
    <Card className="grid gap-6">
      <div className="grid gap-1">
        <p className="text-lg">ข้อสอบจำลองจะสุ่มข้อจากทุกหัวข้อของวิชานี้</p>
        <p className="text-muted">ระหว่างทำจะยังไม่เฉลย ส่งคำตอบแล้วจึงดูคะแนนและคำอธิบาย</p>
      </div>
      <ChoiceChips
        legend="จำนวนข้อ"
        name="exam-count"
        value={count}
        onChange={setCount}
        options={counts.map((n) => ({
          value: n,
          label: n === total ? `ทั้งหมด (${n} ข้อ)` : `${n} ข้อ`,
        }))}
      />
      <ChoiceChips
        legend="จับเวลา"
        name="exam-time"
        value={minutes}
        onChange={setMinutes}
        options={[
          { value: 0, label: 'ไม่จับเวลา' },
          { value: 15, label: '15 นาที' },
          { value: 30, label: '30 นาที' },
          { value: 45, label: '45 นาที' },
        ]}
      />
      <Button
        size="lg"
        className="w-fit"
        onClick={() => onStart(count, minutes || null)}
        icon={<Play aria-hidden="true" />}
      >
        เริ่มทำข้อสอบ
      </Button>
    </Card>
  );
}
