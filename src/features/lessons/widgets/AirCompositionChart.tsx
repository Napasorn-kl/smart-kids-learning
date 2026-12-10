import { useState } from 'react';
import { cn } from '@/lib/cn';

/**
 * Air composition as a 10×10 grid: each square is 1% of dry air, so the
 * proportions are exact (owner decision R-SC-02 — the source pie chart was not to scale).
 */
const GASES = [
  {
    id: 'n2',
    name: 'แก๊สไนโตรเจน',
    short: 'N₂',
    percent: 78,
    color: '#2563eb',
    note: 'ช่วยเจือจางแก๊สออกซิเจน',
  },
  {
    id: 'o2',
    name: 'แก๊สออกซิเจน',
    short: 'O₂',
    percent: 21,
    color: '#059669',
    note: 'ใช้หายใจ และช่วยให้ไฟติด',
  },
  {
    id: 'other',
    name: 'แก๊สอื่น ๆ',
    short: 'Ar, CO₂ ฯลฯ',
    percent: 1,
    color: '#d97706',
    note: 'อาร์กอน 0.93% · คาร์บอนไดออกไซด์ 0.04% (พืชใช้สร้างอาหาร) · แก๊สอื่น 0.03%',
  },
] as const;

type GasId = (typeof GASES)[number]['id'];

const CELLS: GasId[] = GASES.flatMap((g) => Array<GasId>(g.percent).fill(g.id));

export function AirCompositionChart() {
  const [focus, setFocus] = useState<GasId | null>(null);
  const active = GASES.find((g) => g.id === focus);
  return (
    <figure className="grid gap-4 rounded-(--radius-card) bg-surface p-4 shadow-(--shadow-card) sm:grid-cols-[minmax(0,18rem)_1fr] sm:items-center">
      <div
        role="img"
        aria-label="อากาศแห้ง 100 ส่วน: แก๊สไนโตรเจน 78 ส่วน แก๊สออกซิเจน 21 ส่วน แก๊สอื่น ๆ 1 ส่วน"
        className="grid aspect-square w-full max-w-72 grid-cols-10 gap-0.5"
      >
        {CELLS.map((id, i) => {
          const g = GASES.find((x) => x.id === id)!;
          return (
            <span
              key={i}
              className={cn(
                'rounded-[3px] transition-opacity',
                focus && focus !== id && 'opacity-20',
              )}
              style={{ backgroundColor: g.color }}
            />
          );
        })}
      </div>
      <div className="grid gap-3">
        <figcaption className="font-display text-lg font-semibold">
          ถ้าแบ่งอากาศแห้งเป็น 100 ช่อง จะมีแก๊สอะไรกี่ช่อง?
        </figcaption>
        <ul className="grid gap-2">
          {GASES.map((g) => (
            <li key={g.id}>
              <button
                type="button"
                aria-pressed={focus === g.id}
                onClick={() => setFocus(focus === g.id ? null : g.id)}
                className={cn(
                  'flex min-h-12 w-full items-center gap-3 rounded-(--radius-control) border-2 px-3 py-2 text-left',
                  focus === g.id ? 'border-ink' : 'border-line',
                )}
              >
                <span
                  aria-hidden="true"
                  className="size-5 shrink-0 rounded-[4px]"
                  style={{ backgroundColor: g.color }}
                />
                <span className="flex-1">
                  {g.name} <span className="text-muted">({g.short})</span>
                </span>
                <span className="font-display text-lg font-bold">≈ {g.percent}%</span>
              </button>
            </li>
          ))}
        </ul>
        <p aria-live="polite" className="min-h-12 text-muted">
          {active ? `${active.name}: ${active.note}` : 'แตะชื่อแก๊สเพื่อดูว่าอยู่ช่องไหน และมีหน้าที่อะไร'}
        </p>
      </div>
    </figure>
  );
}
