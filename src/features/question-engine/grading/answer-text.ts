import type { Question } from '../types';

const textOf = (items: { id: string; text: string }[], id: string) =>
  items.find((i) => i.id === id)?.text ?? id;

/** Human-readable correct answer for feedback ("คำตอบที่ถูก: …"). `null` for reading. */
export function correctAnswerText(q: Question): string | null {
  switch (q.type) {
    case 'mcq':
      return textOf(q.options, q.answer);
    case 'multi_select':
      return q.answer.map((id) => textOf(q.options, id)).join(', ');
    case 'true_false':
      return q.answer ? 'ถูก' : 'ผิด';
    case 'fill_blank':
      return q.blanks.map((b) => b.answer).join(' / ');
    case 'matching':
    case 'picture_matching':
      return q.answer.map(([l, r]) => `${textOf(q.left, l)} → ${textOf(q.right, r)}`).join(' · ');
    case 'ordering':
      return q.answer.map((id) => textOf(q.items, id)).join(' → ');
    case 'classification':
      return q.categories
        .map((c) => {
          const items = q.items.filter((i) => q.answer[i.id] === c.id).map((i) => i.text);
          return `${c.label}: ${items.join(', ')}`;
        })
        .join(' · ');
    case 'short_answer':
      return q.modelAnswer;
    case 'reading':
      return null;
  }
}
