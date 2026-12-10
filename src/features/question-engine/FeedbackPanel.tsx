import { correctAnswerText } from './grading/answer-text';
import type { GradeResult, Question } from './types';
import { Mascot } from '@/components/ui/Mascot';
import { cn } from '@/lib/cn';

const TITLES: Record<GradeResult['status'], string> = {
  correct: 'เก่งมาก! ตอบถูก',
  partial: 'เกือบแล้ว!',
  incorrect: 'ยังไม่ถูก ไม่เป็นไรนะ',
  manual: 'ลองเทียบกับแนวคำตอบดูนะ',
  unanswered: 'ยังไม่ได้ตอบ',
};

export function FeedbackPanel({
  question: q,
  result,
}: {
  question: Question;
  result: GradeResult;
}) {
  const good = result.status === 'correct';
  const answer =
    result.status === 'incorrect' && q.type !== 'short_answer' ? correctAnswerText(q) : null;
  const sub = result.sub ? Object.values(result.sub).filter((g) => g.status !== 'manual') : [];
  return (
    <div
      className={cn(
        'flex gap-4 rounded-(--radius-card) border-2 p-4 sm:p-5',
        good ? 'border-success bg-success-soft' : 'border-warn/40 bg-warn-soft',
      )}
    >
      <Mascot mood={good ? 'happy' : 'thinking'} className="size-16 shrink-0" />
      <div className="grid min-w-0 gap-1">
        <p className="font-display text-xl font-bold">{TITLES[result.status]}</p>
        {sub.length > 0 && (
          <p>
            ตอบถูก {sub.filter((g) => g.status === 'correct').length} จาก {sub.length} ข้อ
          </p>
        )}
        {answer && (
          <p>
            <span className="font-semibold">คำตอบที่ถูก:</span> {answer}
          </p>
        )}
        {q.explanation && <p>{q.explanation}</p>}
      </div>
    </div>
  );
}
