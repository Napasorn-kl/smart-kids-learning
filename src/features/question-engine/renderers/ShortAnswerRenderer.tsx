import type { ShortAnswerQuestion } from '../types';
import type { RendererProps } from './shared';

type Value = { text: string; selfScore?: number };

/** Free text. Not auto-scored: after "ดูแนวคำตอบ" the child (or a parent) compares with the rubric. */
export function ShortAnswerRenderer({
  question: q,
  response,
  onChange,
  locked,
  result,
  uid,
}: RendererProps<ShortAnswerQuestion, Value>) {
  const value = response ?? { text: '' };
  return (
    <div className="grid gap-4">
      <label htmlFor={`${uid}-text`} className="sr-only">
        คำตอบของหนู
      </label>
      <textarea
        id={`${uid}-text`}
        rows={4}
        maxLength={1000}
        disabled={locked}
        value={value.text}
        placeholder="พิมพ์คำตอบของหนูที่นี่"
        onChange={(e) => onChange({ ...value, text: e.target.value })}
        className="w-full rounded-(--radius-control) border-2 border-line bg-surface p-3 text-lg focus-visible:border-(--subj-strong)"
      />
      {result && (
        <div className="grid gap-3 rounded-(--radius-control) bg-(--subj-soft) p-4">
          <div>
            <h4 className="font-display font-semibold">แนวคำตอบ</h4>
            <p>{q.modelAnswer}</p>
          </div>
          <div>
            <h4 className="font-display font-semibold">ประเด็นสำคัญที่ควรมี</h4>
            <ul className="list-disc pl-6">
              {q.keyConcepts.map((k) => (
                <li key={k}>{k}</li>
              ))}
            </ul>
          </div>
          <fieldset>
            <legend className="font-display font-semibold">
              {q.review === 'parent' ? 'ให้ผู้ปกครองช่วยตรวจ' : 'ลองให้คะแนนตัวเอง'} (ไม่นับรวมคะแนน)
            </legend>
            <div className="mt-2 grid gap-2">
              {q.rubric.map((r) => (
                <label
                  key={r.score}
                  className="flex min-h-12 cursor-pointer items-center gap-3 rounded-xl bg-surface px-3 has-checked:ring-2 has-checked:ring-(--subj-strong)"
                >
                  <input
                    type="radio"
                    name={`${uid}-rubric`}
                    checked={value.selfScore === r.score}
                    onChange={() => onChange({ ...value, selfScore: r.score })}
                    className="size-5 accent-(--subj-strong)"
                  />
                  <span className="font-bold">{r.score} คะแนน</span>
                  <span>{r.description}</span>
                </label>
              ))}
            </div>
          </fieldset>
        </div>
      )}
    </div>
  );
}
