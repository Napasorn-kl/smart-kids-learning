import { Play } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { ChoiceChips } from '@/components/ui/ChoiceChips';
import { countChoices, type Difficulty } from '@/features/content/select';
import type { Question } from '@/features/question-engine';

const DIFFICULTY: Record<Difficulty, string> = {
  easy: 'ง่าย',
  medium: 'ปานกลาง',
  challenging: 'ท้าทาย',
};

export interface PracticeOptions {
  count: number;
  difficulty: Difficulty | 'any';
}

export function PracticeSetup({
  pool,
  onStart,
}: {
  pool: Question[];
  onStart: (o: PracticeOptions) => void;
}) {
  const levels = (Object.keys(DIFFICULTY) as Difficulty[]).filter((d) =>
    pool.some((q) => q.difficulty === d),
  );
  const [difficulty, setDifficulty] = useState<Difficulty | 'any'>('any');
  const available =
    difficulty === 'any' ? pool.length : pool.filter((q) => q.difficulty === difficulty).length;
  const counts = countChoices(available);
  const [count, setCount] = useState(counts[0]!);
  const safeCount = counts.includes(count) ? count : counts[counts.length - 1]!;

  return (
    <Card className="grid gap-6">
      <p className="text-lg">
        มีแบบฝึกทั้งหมด <strong>{pool.length}</strong> ข้อ เลือกแล้วกด “เริ่มฝึก” ได้เลย
      </p>
      {levels.length > 1 && (
        <ChoiceChips
          legend="ระดับความยาก"
          name="difficulty"
          value={difficulty}
          onChange={setDifficulty}
          options={[
            { value: 'any', label: 'ทุกระดับ' },
            ...levels.map((l) => ({ value: l, label: DIFFICULTY[l] })),
          ]}
        />
      )}
      <ChoiceChips
        legend="จำนวนข้อ"
        name="count"
        value={safeCount}
        onChange={setCount}
        options={counts.map((n) => ({
          value: n,
          label: n === available ? `ทั้งหมด (${n} ข้อ)` : `${n} ข้อ`,
        }))}
      />
      <Button
        size="lg"
        className="w-fit"
        onClick={() => onStart({ count: safeCount, difficulty })}
        icon={<Play aria-hidden="true" />}
      >
        เริ่มฝึก
      </Button>
    </Card>
  );
}
