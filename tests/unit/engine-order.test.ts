import { describe, expect, it } from 'vitest';
import { fixtureQuestions } from '@/dev/fixtures';
import {
  displayOrder,
  initialResponse,
  mustKeepOptionOrder,
  seededShuffle,
  type Question,
} from '@/features/question-engine';

const fx = (id: string) => fixtureQuestions.find((f) => f.id === id)!;
const mcq = (texts: string[]): Question =>
  ({
    ...fx('fx-mcq-001'),
    options: texts.map((text, i) => ({ id: String(i), text })),
    answer: '0',
  }) as Question;

describe('seededShuffle', () => {
  it('is deterministic and a permutation', () => {
    const a = seededShuffle([1, 2, 3, 4, 5, 6], 'seed');
    expect(seededShuffle([1, 2, 3, 4, 5, 6], 'seed')).toEqual(a);
    expect([...a].sort()).toEqual([1, 2, 3, 4, 5, 6]);
  });
  it('differs between seeds (usually)', () => {
    const orders = new Set(
      ['a', 'b', 'c', 'd', 'e'].map((s) => seededShuffle([1, 2, 3, 4, 5, 6], s).join()),
    );
    expect(orders.size).toBeGreaterThan(1);
  });
});

describe('mustKeepOptionOrder', () => {
  it.each([
    [['คน', 'สัตว์', 'ถูกทุกข้อ'], true],
    [['ก', 'ข', 'ข้อ ก และ ข'], true],
    [['ก และ ข', 'ค', 'ง'], true],
    [['cat', 'dog', 'all of the above'], true],
    [['ไม่มีข้อใดถูก', 'a', 'b'], true],
    [['ลูกโป่ง', 'ก้อนหิน', 'ดินสอ'], false],
  ])('%j → %s', (texts, keep) => expect(mustKeepOptionOrder(mcq(texts))).toBe(keep));

  it('keep-order tag forces source order', () => {
    expect(mustKeepOptionOrder({ ...mcq(['a', 'b']), tags: ['keep-order'] })).toBe(true);
  });

  it('display order keeps "ถูกทุกข้อ" questions as written', () => {
    expect(displayOrder(fx('fx-mcq-002'), 'any').options).toEqual(['a', 'b', 'c', 'd']);
  });
});

describe('displayOrder / initialResponse', () => {
  it('ordering never starts already solved', () => {
    const q = fx('fx-order-001');
    for (let i = 0; i < 200; i++) {
      const items = displayOrder(q, `s${i}`).items!;
      expect(items).not.toEqual(['a', 'b', 'c', 'd']);
      expect([...items].sort()).toEqual(['a', 'b', 'c', 'd']);
    }
  });
  it('ordering has a starting response; others do not', () => {
    expect(initialResponse(fx('fx-order-001'), 's')).toHaveLength(4);
    expect(initialResponse(fx('fx-mcq-001'), 's')).toBeUndefined();
  });
  it('matching shuffles only the right column', () => {
    const o = displayOrder(fx('fx-match-001'), 's');
    expect(o.right).toHaveLength(3);
    expect(o.options).toBeUndefined();
  });
  it('keep-order keeps matching / classification / ordering as on the sheet', () => {
    const tag = (id: string) => ({ ...fx(id), tags: ['keep-order'] }) as Question;
    const m = tag('fx-match-001');
    if (m.type !== 'matching') throw new Error('fixture');
    const c = tag('fx-class-001');
    if (c.type !== 'classification') throw new Error('fixture');
    for (const seed of ['a', 'b', 'c']) {
      expect(displayOrder(m, seed).right).toEqual(m.right.map((r) => r.id));
      expect(displayOrder(c, seed).items).toEqual(c.items.map((r) => r.id));
    }
    const o = tag('fx-order-001');
    expect(displayOrder(o, 's').items).not.toEqual(['a', 'b', 'c', 'd']);
  });
});
