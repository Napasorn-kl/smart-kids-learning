import { ArrowLeft, ArrowRight, Flag, LayoutGrid, Send } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { ExamNavigator } from './ExamNavigator';
import { examProgress } from './exam';
import { Timer } from './Timer';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { ConfirmDialog } from '@/components/ui/ConfirmDialog';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { isAnswered, QuestionView } from '@/features/question-engine';
import type { ExamState } from '@/features/session/types';

interface Props {
  exam: ExamState;
  onChange: (exam: ExamState) => void;
  onSubmit: (reason: 'confirmed' | 'timeout') => void;
}

/** Mock exam in progress: no feedback until submit; every change is saved so it can be resumed. */
export function ExamSession({ exam, onChange, onSubmit }: Props) {
  const [showGrid, setShowGrid] = useState(false);
  const [confirming, setConfirming] = useState(false);
  const headRef = useRef<HTMLDivElement>(null);
  const q = exam.questions[exam.index]!;
  const n = exam.questions.length;
  const progress = examProgress(exam);
  const flagged = exam.flagged.includes(q.id);

  // Warn before closing/reloading the tab during an exam (answers are kept in memory only).
  useEffect(() => {
    const warn = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener('beforeunload', warn);
    return () => window.removeEventListener('beforeunload', warn);
  }, []);

  const go = (index: number) => {
    onChange({ ...exam, index });
    requestAnimationFrame(() => headRef.current?.focus());
  };
  const expire = useCallback(() => onSubmit('timeout'), [onSubmit]);

  return (
    <div className="grid gap-4">
      <div ref={headRef} tabIndex={-1} className="grid scroll-mt-24 gap-2 outline-none">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="font-display font-semibold">
            ข้อ {exam.index + 1}/{n} · ตอบแล้ว {progress.answered}
          </span>
          <div className="flex items-center gap-2">
            {exam.deadline && <Timer deadline={exam.deadline} onExpire={expire} />}
            <Button
              variant="ghost"
              onClick={() => setShowGrid((s) => !s)}
              aria-expanded={showGrid}
              icon={<LayoutGrid aria-hidden="true" />}
            >
              ภาพรวมข้อ
            </Button>
          </div>
        </div>
        <ProgressBar value={progress.answered} max={n} label="จำนวนข้อที่ตอบแล้ว" />
      </div>

      {showGrid && (
        <Card>
          <ExamNavigator
            total={n}
            current={exam.index}
            answered={(i) => isAnswered(exam.questions[i]!, exam.responses[exam.questions[i]!.id])}
            flagged={(i) => exam.flagged.includes(exam.questions[i]!.id)}
            onJump={(i) => {
              setShowGrid(false);
              go(i);
            }}
          />
        </Card>
      )}

      <Card data-question-id={q.id}>
        <QuestionView
          key={q.id}
          question={q}
          seed={exam.seed}
          label={`ข้อ ${exam.index + 1}`}
          response={exam.responses[q.id]}
          onChange={(r) => onChange({ ...exam, responses: { ...exam.responses, [q.id]: r } })}
        />
      </Card>

      <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2">
        <Button
          variant="secondary"
          className="justify-self-start"
          disabled={exam.index === 0}
          onClick={() => go(exam.index - 1)}
          icon={<ArrowLeft aria-hidden="true" />}
        >
          ก่อนหน้า
        </Button>
        <Button
          variant="ghost"
          aria-pressed={flagged}
          onClick={() =>
            onChange({
              ...exam,
              flagged: flagged ? exam.flagged.filter((id) => id !== q.id) : [...exam.flagged, q.id],
            })
          }
          icon={<Flag className={flagged ? 'fill-warn text-warn' : ''} aria-hidden="true" />}
        >
          <span className="sr-only sm:not-sr-only">
            {flagged ? 'ยกเลิกเครื่องหมาย' : 'ทำเครื่องหมาย'}
          </span>
        </Button>
        {exam.index < n - 1 ? (
          <Button
            className="justify-self-end"
            onClick={() => go(exam.index + 1)}
            icon={<ArrowRight aria-hidden="true" />}
          >
            ถัดไป
          </Button>
        ) : (
          <Button
            className="justify-self-end"
            onClick={() => setConfirming(true)}
            icon={<Send aria-hidden="true" />}
          >
            ส่งคำตอบ
          </Button>
        )}
      </div>
      {exam.index < n - 1 && (
        <Button
          variant="ghost"
          className="w-fit justify-self-end"
          onClick={() => setConfirming(true)}
          icon={<Send aria-hidden="true" />}
        >
          ส่งคำตอบตอนนี้
        </Button>
      )}

      <ConfirmDialog
        open={confirming}
        title="ส่งคำตอบเลยไหม?"
        confirmLabel="ยืนยันส่งคำตอบ"
        cancelLabel="กลับไปทำต่อ"
        onCancel={() => setConfirming(false)}
        onConfirm={() => {
          setConfirming(false);
          onSubmit('confirmed');
        }}
      >
        <p>
          ตอบแล้ว {progress.answered}/{n} ข้อ · ยังไม่ตอบ {progress.unanswered} ข้อ
          {progress.flagged > 0 && ` · ทำเครื่องหมาย ${progress.flagged} ข้อ`}
        </p>
        {progress.unanswered > 0 && <p className="mt-2 text-muted">ข้อที่ยังไม่ตอบจะได้ 0 คะแนน</p>}
      </ConfirmDialog>
    </div>
  );
}
