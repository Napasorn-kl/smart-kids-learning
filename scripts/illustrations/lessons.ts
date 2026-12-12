/**
 * Lesson infographics (public/illustrations/<subject>/*.svg). 600 px wide, mostly
 * portrait, large text — readable on a phone at full width (LessonImage.tsx).
 * Wording follows the owner's summary sheets exactly (same as the lesson alt text).
 */
import * as ex from './icons-extra';
import * as food from './icons-food';
import * as world from './icons-world';
import {
  EN,
  INK,
  MUTED,
  ZH,
  arrow,
  badge,
  card,
  lessonFile,
  lg,
  pill,
  place,
  rg,
  runs,
  t,
  type Draw,
} from './lib';

const W = 600;
let n = 0;
/** Place a drawing with a fresh id prefix. */
const P = (d: Draw, x: number, y: number, s: number) => place(d, `p${++n}`, x, y, s);

interface Cell {
  x: number;
  y: number;
  w: number;
  h: number;
  cx: number;
}
/** Lay out `count` cards in `cols` columns (a short last row is centred). */
function grid(count: number, cols: number, y0: number, h: number, gap = 18, w0 = W - 48): Cell[] {
  const w = (w0 - gap * (cols - 1)) / cols;
  const cells: Cell[] = [];
  for (let i = 0; i < count; i++) {
    const row = Math.floor(i / cols);
    const inRow = Math.min(cols, count - row * cols);
    const col = i % cols;
    const x0 = (W - (inRow * w + (inRow - 1) * gap)) / 2;
    const x = x0 + col * (w + gap);
    const y = y0 + row * (h + gap);
    cells.push({ x, y, w, h, cx: x + w / 2 });
  }
  return cells;
}
const bottom = (cells: Cell[]) => Math.max(...cells.map((c) => c.y + c.h));

const header = (title: string, color: string, y = 52, size = 32) =>
  t(W / 2, y, title, { size, weight: 800, fill: color });

/** Card with a picture on top and up to three text lines. */
function picCard(
  c: Cell,
  d: Draw,
  lines: [string, { size?: number; weight?: number; fill?: string; font?: string }][],
  o: { fill?: string; stroke?: string; img?: number } = {},
) {
  const img = o.img ?? 120;
  let s =
    card(c.x, c.y, c.w, c.h, { fill: o.fill, stroke: o.stroke }) +
    P(d, c.cx - img / 2, c.y + 14, img);
  let y = c.y + img + 50;
  for (const [txt, st] of lines) {
    const size = st.size ?? 22;
    s += t(c.cx, y, txt, { ...st, size });
    y += size + 12;
  }
  return s;
}

// ── Chinese ────────────────────────────────────────────────────────────────
const zhCard = (c: Cell, d: Draw, zh: string, py: string, th: string) =>
  picCard(c, d, [
    [zh, { size: 38, weight: 700, font: ZH }],
    [py, { size: 22, fill: '#b91c1c', font: EN }],
    [th, { size: 22, fill: MUTED }],
  ]);

function fastFood() {
  const cells = grid(5, 3, 124, 282, 14);
  const items: [Draw, string, string, string][] = [
    [food.hotdog, '热狗', 'rè gǒu', 'ฮอตดอก'],
    [food.hamburger, '汉堡包', 'hàn bǎo bāo', 'แฮมเบอร์เกอร์'],
    [food.cola, '可乐', 'kě lè', 'โคล่า'],
    [food.juice, '果汁', 'guǒ zhī', 'น้ำผลไม้'],
    [food.candy, '糖果', 'táng guǒ', 'ลูกอม'],
  ];
  const body =
    runs(W / 2, 58, [
      ['快餐 ', { size: 40, weight: 700, font: ZH }],
      ['kuài cān', { size: 26, fill: '#b91c1c', font: EN }],
    ]) +
    t(W / 2, 96, 'อาหารจานด่วน · ของว่าง · เครื่องดื่ม', { size: 24, fill: MUTED, weight: 600 }) +
    items.map(([d, zh, py, th], i) => zhCard(cells[i]!, d, zh, py, th)).join('');
  return lessonFile(W, bottom(cells) + 24, '#fff1f2', body);
}

function fruitsVegetables() {
  const a = grid(2, 2, 92, 282, 20);
  const b = grid(2, 2, 92 + 282 + 92, 282, 20);
  const head = (y: number, zh: string, py: string, th: string, bg: string) =>
    `<rect x="24" y="${y - 38}" width="${W - 48}" height="54" rx="27" fill="${bg}"/>` +
    runs(W / 2, y, [
      [`${zh} `, { size: 32, weight: 700, font: ZH }],
      [`${py} `, { size: 22, fill: '#b91c1c', font: EN }],
      [th, { size: 24, weight: 700, fill: INK }],
    ]);
  const body =
    head(56, '水果', 'shuǐ guǒ', 'ผลไม้', '#fde2e2') +
    zhCard(a[0]!, food.apple, '苹果', 'píng guǒ', 'แอปเปิล') +
    zhCard(a[1]!, food.banana, '香蕉', 'xiāng jiāo', 'กล้วยหอม') +
    head(92 + 282 + 56, '蔬菜', 'shū cài', 'ผัก', '#dcf5e3') +
    zhCard(b[0]!, food.cucumber, '黄瓜', 'huáng guā', 'แตงกวา') +
    zhCard(b[1]!, food.carrot, '胡萝卜', 'hú luó bo', 'แครอท');
  return lessonFile(W, bottom(b) + 24, '#fffaf0', body);
}

function tones() {
  const cells = grid(4, 2, 24, 318, 20);
  const tonesData: [string, string, number[], string, string, string][] = [
    ['เสียง 1', 'เสียงสูงระดับ', [5, 5], '吃', 'chī', '#dc2626'],
    ['เสียง 2', 'เสียงขึ้น', [3, 5], '和', 'hé', '#ea580c'],
    ['เสียง 3', 'ลงแล้วขึ้น', [2, 1, 4], '水', 'shuǐ', '#2563eb'],
    ['เสียง 4', 'เสียงตก', [5, 1], '热', 'rè', '#7c3aed'],
  ];
  const body = tonesData
    .map(([name, desc, levels, zh, py, col], i) => {
      const c = cells[i]!;
      const bx = c.x + 30;
      const bw = c.w - 60;
      const by = c.y + 58;
      const bh = 104;
      const ly = (l: number) => by + ((5 - l) * bh) / 4;
      const pts = levels.map(
        (l, k) => [bx + 16 + (k * (bw - 32)) / (levels.length - 1), ly(l)] as const,
      );
      const d =
        levels.length === 3
          ? `M${pts[0]![0]} ${pts[0]![1]} Q${pts[1]![0]} ${pts[1]![1] + 26} ${pts[2]![0]} ${pts[2]![1]}`
          : `M${pts[0]![0]} ${pts[0]![1]} L${pts[1]![0]} ${pts[1]![1]}`;
      const last = pts[pts.length - 1]!;
      const prev = levels.length === 3 ? [pts[2]![0] - 10, pts[2]![1] + 22] : pts[0]!;
      return (
        card(c.x, c.y, c.w, c.h) +
        t(c.cx, c.y + 40, name, { size: 26, weight: 800, fill: col }) +
        `<rect x="${bx}" y="${by}" width="${bw}" height="${bh}" rx="10" fill="#f8fafc"/>` +
        [1, 2, 3, 4, 5]
          .map(
            (l) =>
              `<line x1="${bx}" y1="${ly(l)}" x2="${bx + bw}" y2="${ly(l)}" stroke="#cbd5e1" stroke-width="1.5" stroke-dasharray="${l === 5 || l === 1 ? '0' : '5 5'}"/>`,
          )
          .join('') +
        `<path d="${d}" fill="none" stroke="${col}" stroke-width="8" stroke-linecap="round"/>` +
        `<circle cx="${pts[0]![0]}" cy="${pts[0]![1]}" r="7" fill="${col}"/>` +
        arrow(prev[0], prev[1], last[0], last[1], col, 8) +
        t(c.cx, by + bh + 38, desc, { size: 22, weight: 600, fill: MUTED }) +
        runs(c.cx, c.y + c.h - 30, [
          [`${zh} `, { size: 48, weight: 700, font: ZH }],
          [py, { size: 28, fill: col, font: EN, weight: 700 }],
        ])
      );
    })
    .join('');
  return lessonFile(W, bottom(cells) + 24, '#fff1f2', body);
}

// ── English ────────────────────────────────────────────────────────────────
const people = {
  self: (u: string) =>
    `<defs>${lg(`${u}-s`, ['#ffd54f', '#f9a825'])}</defs>` +
    world.person(60, 58, 1.35, '#f6cda8', '#3e2a1e', `url(#${u}-s)`) +
    `<path d="M60 8 L63.5 17 L73 17.5 L65.5 23.5 L68 33 L60 27.5 L52 33 L54.5 23.5 L47 17.5 L56.5 17Z" fill="#fbbf24" stroke="#b45309" stroke-width="1.2"/>`,
  you: (u: string) =>
    `<defs>${lg(`${u}-s`, ['#81c784', '#2e7d32'])}</defs>` +
    world.person(70, 52, 1.35, '#f2c29b', '#3e2a1e', `url(#${u}-s)`) +
    arrow(8, 100, 38, 76, '#7c3aed', 4.5),
  he: (u: string) =>
    `<defs>${lg(`${u}-s`, ['#64b5f6', '#1565c0'])}</defs>` +
    world.person(60, 50, 1.35, '#e8b48a', '#2b1d12', `url(#${u}-s)`),
  she: (u: string) =>
    `<defs>${lg(`${u}-s`, ['#f48fb1', '#c2185b'])}</defs>` +
    world.person(60, 50, 1.35, '#f6cda8', '#4a2c17', `url(#${u}-s)`, true),
  we: (u: string) =>
    `<defs>${lg(`${u}-a`, ['#ffd54f', '#f9a825'])}${lg(`${u}-b`, ['#81c784', '#2e7d32'])}${lg(`${u}-c`, ['#f48fb1', '#c2185b'])}</defs>` +
    world.person(26, 60, 1.0, '#f2c29b', '#3e2a1e', `url(#${u}-b)`) +
    world.person(94, 60, 1.0, '#f6cda8', '#4a2c17', `url(#${u}-c)`, true) +
    world.person(60, 54, 1.1, '#f6cda8', '#3e2a1e', `url(#${u}-a)`) +
    `<path d="M60 18 L62.5 24 L69 24.5 L64 28.5 L65.5 35 L60 31.5 L54.5 35 L56 28.5 L51 24.5 L57.5 24Z" fill="#fbbf24" stroke="#b45309" stroke-width="1"/>`,
  they: (u: string) =>
    `<defs>${lg(`${u}-a`, ['#64b5f6', '#1565c0'])}${lg(`${u}-b`, ['#ffb74d', '#ef6c00'])}${lg(`${u}-c`, ['#ba68c8', '#7b1fa2'])}</defs>` +
    world.person(26, 60, 1.0, '#e8b48a', '#2b1d12', `url(#${u}-a)`) +
    world.person(94, 60, 1.0, '#f6cda8', '#4a2c17', `url(#${u}-c)`, true) +
    world.person(60, 54, 1.1, '#f2c29b', '#3e2a1e', `url(#${u}-b)`),
  it: (u: string) =>
    `<defs><clipPath id="${u}-cl"><circle cx="36" cy="50" r="30"/></clipPath></defs><g transform="translate(-2 6)"><g clip-path="url(#${u}-cl)">${world.animals(`${u}-an`)}</g></g>` +
    `<g transform="translate(62 50) scale(0.5)">${ex.ball(`${u}-bl`)}</g>`,
};

function pronouns() {
  const cells = grid(7, 2, 24, 230, 18);
  const items: [Draw, string, string][] = [
    [people.self, 'I', 'ฉัน (ตัวเรา)'],
    [people.you, 'You', 'คุณ / พวกคุณ'],
    [people.he, 'He', 'เขา (ผู้ชาย)'],
    [people.she, 'She', 'เธอ (ผู้หญิง)'],
    [people.it, 'It', 'มัน (สัตว์ / สิ่งของ)'],
    [people.we, 'We', 'พวกเรา (มีเราด้วย)'],
    [people.they, 'They', 'พวกเขา'],
  ];
  const y = bottom(cells) + 44;
  const body =
    items
      .map(([d, en, th], i) =>
        picCard(
          cells[i]!,
          d,
          [
            [en, { size: 34, weight: 800, fill: '#6d28d9', font: EN }],
            [th, { size: 22, fill: MUTED }],
          ],
          { img: 118 },
        ),
      )
      .join('') +
    `<path d="M${W / 2 - 92} ${y - 20} l4.5 11 l11.5 0.6 l-9 7.2 l3 11.2 l-10 -6.6 l-10 6.6 l3 -11.2 l-9 -7.2 l11.5 -0.6Z" fill="#fbbf24" stroke="#b45309" stroke-width="1.2"/>` +
    t(W / 2 - 64, y, '= ตัวเรา (คนพูด)', { size: 22, weight: 700, fill: INK, anchor: 'start' });
  return lessonFile(W, y + 26, '#f5f3ff', body);
}

function vocabulary() {
  const cells = grid(10, 2, 24, 222, 16);
  const items: [Draw, string, string][] = [
    [world.parents, 'parents', 'พ่อแม่'],
    [food.vegetables, 'vegetable', 'ผัก'],
    [world.animals, 'animals', 'สัตว์'],
    [world.travel, 'travel', 'เดินทาง'],
    [world.amazing, 'amazing', 'น่าทึ่ง'],
    [ex.children, 'children', 'เด็ก ๆ'],
    [ex.ball, 'play', 'เล่น'],
    [ex.paint, 'paint', 'ระบายสี'],
    [ex.bicycle, 'ride', 'ขี่'],
    [ex.flagTH, 'country', 'ประเทศ'],
  ];
  const body = items
    .map(([d, en, th], i) =>
      picCard(
        cells[i]!,
        d,
        [
          [en, { size: 32, weight: 800, fill: '#6d28d9', font: EN }],
          [th, { size: 22, fill: MUTED }],
        ],
        { img: 116 },
      ),
    )
    .join('');
  return lessonFile(W, bottom(cells) + 24, '#f5f3ff', body);
}

// ── Health ─────────────────────────────────────────────────────────────────
function foodGroups() {
  const groups: [string, string, Draw[], string, string][] = [
    ['หมู่ 1', 'เนื้อสัตว์ นม ไข่ ถั่ว', [ex.egg, ex.fish, food.milk], 'โปรตีน', '#dc2626'],
    ['หมู่ 2', 'ข้าว แป้ง เผือก มัน', [food.rice, food.taro], 'คาร์โบไฮเดรต', '#d97706'],
    ['หมู่ 3', 'ผักต่าง ๆ', [food.vegetables, food.kale], 'วิตามิน เกลือแร่', '#16a34a'],
    ['หมู่ 4', 'ผลไม้ต่าง ๆ', [food.fruits, food.mango], 'วิตามิน เกลือแร่', '#ea580c'],
    ['หมู่ 5', 'ไขมันจากพืชและสัตว์', [food.vegOil, ex.coconut], 'ไขมัน', '#ca8a04'],
  ];
  const rowH = 148;
  const body =
    header('อาหารหลัก 5 หมู่', '#be185d') +
    groups
      .map(([g, foods, draws, nut, col], i) => {
        const y = 84 + i * (rowH + 14);
        const icons = draws
          .map((d, k) =>
            P(d, 30 + k * (draws.length === 3 ? 62 : 84), y + 16, draws.length === 3 ? 96 : 112),
          )
          .join('');
        return (
          card(24, y, W - 48, rowH, { stroke: col }) +
          `<rect x="24" y="${y}" width="12" height="${rowH}" rx="6" fill="${col}"/>` +
          icons +
          t(250, y + 46, g, { size: 28, weight: 800, fill: col, anchor: 'start' }) +
          t(250, y + 84, foods, { size: 23, weight: 600, anchor: 'start' }) +
          `<rect x="250" y="${y + 100}" width="${nut.length * 13 + 30}" height="36" rx="18" fill="${col}" opacity="0.14"/>` +
          t(265, y + 125, nut, { size: 20, weight: 700, fill: col, anchor: 'start' })
        );
      })
      .join('');
  return lessonFile(W, 84 + 5 * (rowH + 14) + 10, '#fdf2f8', body);
}

function nutritionFlag() {
  const top = 110;
  const tip = 640;
  const L = 44;
  const R = 356;
  const mid = (L + R) / 2;
  const layers: [number, number, string, string, string, string, Draw[]][] = [
    [0, 0.32, '#fde68a', 'ข้าว แป้ง', 'กินมากที่สุด', '#b45309', [food.rice, food.bread]],
    [0.32, 0.58, '#bbf7d0', 'ผัก ผลไม้', 'กินรองลงมา', '#15803d', [food.vegetables, food.orange]],
    [0.58, 0.8, '#fecaca', 'เนื้อสัตว์ นม ถั่ว', 'กินพอเหมาะ', '#b91c1c', [ex.fish]],
    [0.8, 0.95, '#e2e8f0', 'น้ำมัน น้ำตาล เกลือ', 'กินน้อยเท่าที่จำเป็น', '#475569', [food.vegOil]],
  ];
  const at = (f: number) => top + f * (tip - top);
  const half = (f: number) => ((R - L) / 2) * (1 - f);
  const body =
    header('ธงโภชนาการ', '#be185d') +
    `<rect x="${L - 22}" y="${top - 30}" width="9" height="${tip - top + 40}" rx="4" fill="#8d6e63"/><circle cx="${L - 17.5}" cy="${top - 34}" r="8" fill="#fbbf24"/>` +
    layers
      .map(([a, b, fill, name, how, col, draws], i) => {
        const ya = at(a);
        const yb = at(b);
        const poly = `${mid - half(a)},${ya} ${mid + half(a)},${ya} ${mid + half(b)},${yb} ${mid - half(b)},${yb}`;
        const ym = (ya + yb) / 2;
        const size = Math.min(96, (yb - ya) * 0.82, (2 * half((a + b) / 2) * 0.92) / draws.length);
        const icons = draws
          .map((d, k) => P(d, mid - (draws.length * size) / 2 + k * size, ym - size / 2, size))
          .join('');
        const lx = 372;
        return (
          `<polygon points="${poly}" fill="${fill}" stroke="#ffffff" stroke-width="4"/>` +
          icons +
          `<path d="M${mid + half(b) + 6} ${ym} H${lx - 10}" stroke="${col}" stroke-width="2.5" stroke-dasharray="5 5"/><circle cx="${lx - 6}" cy="${ym}" r="7" fill="${col}"/>` +
          t(lx + 8, ym - 6 - (i === 3 ? 6 : 0), name, {
            size: i === 3 ? 21 : 24,
            weight: 800,
            fill: col,
            anchor: 'start',
          }) +
          t(lx + 8, ym + 24 - (i === 3 ? 6 : 0), how, {
            size: i === 3 ? 19 : 21,
            fill: MUTED,
            anchor: 'start',
          })
        );
      })
      .join('') +
    `<polygon points="${mid - half(0.95)},${at(0.95)} ${mid + half(0.95)},${at(0.95)} ${mid},${tip}" fill="#f1f5f9" stroke="#fff" stroke-width="4"/>`;
  return lessonFile(W, tip + 30, '#fdf2f8', body);
}

function teethTypes() {
  // Upper jaw seen from below; front teeth at the bottom of the picture.
  const types = {
    i: { fill: ['#dbeafe', '#93c5fd'], stroke: '#2563eb', w: 30, h: 22 },
    c: { fill: ['#fce7f3', '#f9a8d4'], stroke: '#db2777', w: 30, h: 32 },
    p: { fill: ['#fef3c7', '#fcd34d'], stroke: '#d97706', w: 36, h: 34 },
    m: { fill: ['#dcfce7', '#86efac'], stroke: '#16a34a', w: 46, h: 44 },
  } as const;
  const order: (keyof typeof types)[] = ['m', 'm', 'm', 'p', 'p', 'c', 'i', 'i'];
  const cx = W / 2;
  const cy = 150;
  const rx = 176;
  const ry = 290;
  // Back of the mouth at the top, front teeth at the bottom centre: teeth sit along the
  // lower half of an ellipse, spaced by their own width (molars big, incisors small).
  const pt = (deg: number) => {
    const a = (deg * Math.PI) / 180;
    return [cx + rx * Math.cos(a), cy + ry * Math.sin(a)] as const;
  };
  const widths = order.map((k) => types[k].w + 4);
  const total = widths.reduce((x, y) => x + y, 0);
  // Arc from 12° (back) to 90° (front centre) on the right; mirrored on the left.
  const span = 78;
  const angles: number[] = [];
  let acc = 0;
  for (const w of widths) {
    angles.push(12 + ((acc + w / 2) / total) * span);
    acc += w;
  }
  const teeth: string[] = [];
  for (const side of [-1, 1])
    order.forEach((k, i) => {
      const deg = angles[i]!;
      const [px, y] = pt(deg);
      const x = side === 1 ? px : 2 * cx - px;
      const ty = types[k];
      const a = (deg * Math.PI) / 180;
      const tangent = (Math.atan2(ry * Math.cos(a), -rx * Math.sin(a)) * 180) / Math.PI;
      const rot = side === 1 ? tangent + 180 : -tangent;
      const id = `tt-${k}`;
      teeth.push(
        `<g transform="translate(${x} ${y}) rotate(${rot})">${
          k === 'c'
            ? `<path d="M0 ${-ty.h / 2} C${ty.w / 2} ${-ty.h / 4} ${ty.w / 2} ${ty.h / 2} 0 ${ty.h / 2} C${-ty.w / 2} ${ty.h / 2} ${-ty.w / 2} ${-ty.h / 4} 0 ${-ty.h / 2}Z"`
            : `<rect x="${-ty.w / 2}" y="${-ty.h / 2}" width="${ty.w}" height="${ty.h}" rx="${k === 'i' ? 6 : 11}"`
        } fill="url(#${id})" stroke="${ty.stroke}" stroke-width="2.5"/>${
          k === 'm' || k === 'p'
            ? `<path d="M${-ty.w / 4} 0 H${ty.w / 4} M0 ${-ty.h / 4} V${ty.h / 4}" stroke="${ty.stroke}" stroke-width="1.6" opacity="0.6"/>`
            : ''
        }</g>`,
      );
    });
  const defs = `<defs>${Object.entries(types)
    .map(([k, v]) => rg(`tt-${k}`, ['#ffffff', ...v.fill], 0.35, 0.3, 0.9))
    .join('')}${lg('gum', ['#fda4af', '#fb7185'])}</defs>`;
  const legend: [keyof typeof types, string, string, string][] = [
    ['i', 'ฟันตัด', 'กัด ตัดอาหาร', '4 ซี่'],
    ['c', 'ฟันเขี้ยว', 'ฉีกอาหาร', '2 ซี่'],
    ['p', 'ฟันกรามน้อย', 'ฉีกและบดอาหาร', '4 ซี่'],
    ['m', 'ฟันกรามใหญ่', 'บดเคี้ยวอาหาร', '6 ซี่'],
  ];
  const ly = 500;
  const lc = grid(4, 2, ly, 112, 16);
  const body =
    defs +
    t(W / 2, 50, 'ฟันแท้ 1 ขากรรไกร (16 ซี่)', { size: 30, weight: 800, fill: '#be185d' }) +
    t(W / 2, 84, 'ด้านหน้าอยู่ด้านล่างของภาพ', { size: 21, fill: MUTED }) +
    `<path d="M${cx - rx} ${cy - 30} V${cy} A${rx} ${ry} 0 0 0 ${cx + rx} ${cy} V${cy - 30}" fill="none" stroke="url(#gum)" stroke-width="66" stroke-linejoin="round" opacity="0.75"/>` +
    teeth.join('') +
    arrow(cx, 290, cx, 380, '#94a3b8', 4) +
    t(cx, 278, 'ด้านหน้า', { size: 20, fill: MUTED, weight: 700 }) +
    legend
      .map(([k, name, use, count], i) => {
        const c = lc[i]!;
        const ty = types[k];
        return (
          card(c.x, c.y, c.w, c.h, { stroke: ty.stroke }) +
          `<rect x="${c.x + 18}" y="${c.y + 30}" width="44" height="44" rx="12" fill="url(#tt-${k})" stroke="${ty.stroke}" stroke-width="2.5"/>` +
          t(c.x + 76, c.y + 46, `${name} (${count})`, {
            size: 22,
            weight: 800,
            fill: ty.stroke,
            anchor: 'start',
          }) +
          t(c.x + 76, c.y + 80, use, { size: 20, fill: MUTED, anchor: 'start' })
        );
      })
      .join('');
  return lessonFile(W, bottom(lc) + 24, '#fff1f2', body);
}

function brushingSteps() {
  const cells = grid(4, 2, 24, 318, 18);
  const toothRow = (x: number, y: number, up: boolean) =>
    `<path d="M${x - 8} ${up ? y - 26 : y + 26} H${x + 168} V${up ? y - 4 : y + 4} H${x - 8}Z" fill="url(#gm)"/>` +
    [0, 1, 2, 3, 4]
      .map(
        (i) =>
          `<rect x="${x + i * 32}" y="${up ? y - 8 : y - 30}" width="28" height="38" rx="9" fill="url(#tw)" stroke="#94a3b8" stroke-width="1.6"/>`,
      )
      .join('');
  const defs = `<defs>${lg('tw', ['#ffffff', '#e2e8f0'])}${lg('gm', ['#fda4af', '#fb7185'])}${rg('tg', ['#fda4af', '#f43f5e', '#be123c'], 0.4, 0.3, 0.8)}</defs>`;
  const steps: [string, string, (c: Cell) => string][] = [
    [
      'ฟันบน',
      'ปัดลง',
      (c) =>
        toothRow(c.cx - 80, c.y + 92, true) +
        ex.toothbrush(c.cx + 40, c.y + 150, 0.9, -90, 'b1') +
        arrow(c.cx - 60, c.y + 120, c.cx - 60, c.y + 190, '#dc2626', 6),
    ],
    [
      'ฟันล่าง',
      'ปัดขึ้น',
      (c) =>
        toothRow(c.cx - 80, c.y + 170, false) +
        ex.toothbrush(c.cx + 40, c.y + 110, 0.9, 90, 'b2') +
        arrow(c.cx - 60, c.y + 140, c.cx - 60, c.y + 70, '#dc2626', 6),
    ],
    [
      'ด้านบดเคี้ยว',
      'ถูไปมา',
      (c) =>
        `<g>${[0, 1, 2, 3]
          .map(
            (i) =>
              `<rect x="${c.cx - 86 + i * 44}" y="${c.y + 100}" width="40" height="40" rx="12" fill="url(#tw)" stroke="#94a3b8" stroke-width="1.6"/><path d="M${c.cx - 76 + i * 44} ${c.y + 120} H${c.cx - 56 + i * 44} M${c.cx - 66 + i * 44} ${c.y + 110} V${c.y + 130}" stroke="#cbd5e1" stroke-width="2"/>`,
          )
          .join('')}</g>` +
        ex.toothbrush(c.cx - 70, c.y + 92, 1, 0, 'b3') +
        arrow(c.cx - 20, c.y + 176, c.cx - 90, c.y + 176, '#dc2626', 5) +
        arrow(c.cx + 20, c.y + 176, c.cx + 90, c.y + 176, '#dc2626', 5),
    ],
    [
      'แปรงลิ้น',
      'ปัดออกนอกปาก',
      (c) =>
        `<path d="M${c.cx - 60} ${c.y + 70} C${c.cx - 64} ${c.y + 170} ${c.cx + 64} ${c.y + 170} ${c.cx + 60} ${c.y + 70}Z" fill="url(#tg)" stroke="#9f1239" stroke-width="2"/><path d="M${c.cx} ${c.y + 80} V${c.y + 140}" stroke="#9f1239" stroke-width="2" opacity="0.5"/>` +
        ex.toothbrush(c.cx + 14, c.y + 70, 0.9, 90, 'b4') +
        arrow(c.cx + 74, c.y + 90, c.cx + 74, c.y + 180, '#dc2626', 6),
    ],
  ];
  const body =
    defs +
    steps
      .map(([name, how, draw], i) => {
        const c = cells[i]!;
        return (
          card(c.x, c.y, c.w, c.h) +
          badge(c.x + 30, c.y + 30, i + 1, '#0ea5e9', 20) +
          draw(c) +
          t(c.cx, c.y + 232, name, { size: 26, weight: 800 }) +
          t(c.cx, c.y + 266, how, { size: 22, fill: '#dc2626', weight: 700 }) +
          pill(c.cx, c.y + 298 - 6, 120, '4–5 ครั้ง', '#e0f2fe', '#0369a1', 18)
        );
      })
      .join('');
  return lessonFile(W, bottom(cells) + 24, '#f0f9ff', body);
}

// ── History ────────────────────────────────────────────────────────────────
function kingdomsTimeline() {
  const rows: [Draw, string, string, string[], string, string][] = [
    [ex.chediSukhothai, 'สุโขทัย', 'พ.ศ. 1792', ['พ่อขุนศรีอินทราทิตย์'], 'ริมแม่น้ำยม', '#b45309'],
    [
      ex.prangAyutthaya,
      'อยุธยา',
      'พ.ศ. 1893',
      ['สมเด็จพระรามาธิบดีที่ 1', '(พระเจ้าอู่ทอง)'],
      '',
      '#c2410c',
    ],
    [ex.prangThonburi, 'ธนบุรี', 'พ.ศ. 2310', ['สมเด็จพระเจ้าตากสินมหาราช'], 'กอบกู้เอกราช', '#1d4ed8'],
    [ex.palaceRattanakosin, 'รัตนโกสินทร์', 'พ.ศ. 2325', ['รัชกาลที่ 1'], 'ต้นราชวงศ์จักรี', '#b91c1c'],
  ];
  const rowH = 180;
  const y0 = 84;
  const body =
    header('4 อาณาจักรของไทย (เก่า → ใหม่)', '#9a3412', 52, 30) +
    `<line x1="46" y1="${y0 + 20}" x2="46" y2="${y0 + 3 * (rowH + 14) + 100}" stroke="#fdba74" stroke-width="8" stroke-linecap="round"/>` +
    arrow(46, y0 + 3 * (rowH + 14) + 100, 46, y0 + 4 * (rowH + 14) - 10, '#fdba74', 8) +
    rows
      .map(([d, name, year, founder, note, col], i) => {
        const y = y0 + i * (rowH + 14);
        let ty = y + 102;
        let lines = t(220, ty, 'ผู้สถาปนา', { size: 18, fill: MUTED, anchor: 'start' });
        for (const f of founder) {
          ty += 28;
          lines += t(220, ty, f, { size: 21, weight: 700, anchor: 'start' });
        }
        if (note)
          lines += t(220, ty + 30, note, { size: 19, fill: col, anchor: 'start', weight: 600 });
        return (
          badge(46, y + 50, i + 1, col, 20) +
          card(80, y, W - 104, rowH, { stroke: col }) +
          P(d, 92, y + 24, 118) +
          t(220, y + 42, name, { size: 30, weight: 800, fill: col, anchor: 'start' }) +
          t(220, y + 74, year, { size: 23, weight: 700, anchor: 'start' }) +
          lines
        );
      })
      .join('');
  return lessonFile(W, y0 + 4 * (rowH + 14) + 10, '#fff7ed', body);
}

function riverCity() {
  const sh = 430;
  const scene = `<defs>${lg('rc-sky', ['#93c5fd', '#e0f2fe'])}${lg('rc-r', ['#60a5fa', '#1d4ed8'])}${lg('rc-m', ['#94a3b8', '#64748b'])}${lg('rc-f', ['#bef264', '#65a30d'])}${lg('rc-w', ['#d6b98c', '#a47a45'])}${rg('rc-t', ['#86efac', '#16a34a', '#14532d'])}<clipPath id="rc-cl"><rect x="24" y="80" width="${W - 48}" height="${sh}" rx="24"/></clipPath></defs>
  <g clip-path="url(#rc-cl)">
    <rect x="24" y="80" width="${W - 48}" height="${sh}" fill="url(#rc-sky)"/>
    <circle cx="90" cy="140" r="30" fill="#fde047"/><circle cx="90" cy="140" r="44" fill="#fde047" opacity="0.3"/>
    <path d="M300 240 L380 140 L430 200 L480 130 L600 240Z" fill="url(#rc-m)"/><path d="M380 140 L366 158 H394Z M480 130 L466 150 H494Z" fill="#fff"/>
    <path d="M0 230 C200 220 400 220 600 232 V520 H0Z" fill="#84cc16"/>
    <g fill="url(#rc-f)" stroke="#4d7c0f" stroke-width="1.5"><path d="M30 300 H200 L190 360 H30Z"/><path d="M30 372 H186 L178 432 H30Z"/></g>
    <g stroke="#65a30d" stroke-width="2">${[0, 1, 2, 3, 4, 5, 6].map((i) => `<path d="M${46 + i * 22} 306 V354 M${46 + i * 21} 378 V426"/>`).join('')}</g>
    <path d="M250 228 C290 228 300 260 268 300 C236 340 230 380 260 420 C280 450 270 490 262 520 H380 C372 480 384 450 366 420 C340 380 348 340 372 300 C394 262 360 228 320 228Z" fill="url(#rc-r)"/>
    <path d="M276 320 C290 312 304 314 316 322 M286 400 C300 392 314 394 326 402 M300 470 C312 464 324 466 334 472" stroke="#bfdbfe" stroke-width="3" fill="none"/>
    <g transform="translate(300 352)"><path d="M-34 0 H34 L24 16 H-24Z" fill="#92400e"/><path d="M0 0 V-44" stroke="#78350f" stroke-width="3"/><path d="M2 -42 L28 -4 H2Z" fill="#fff" stroke="#cbd5e1"/></g>
    <g transform="translate(282 448)"><path d="M-12 0 C-6 -6 6 -6 12 0 C6 6 -6 6 -12 0Z M12 0 L18 -5 V5Z" fill="#fb923c"/></g>
    ${[
      [222, 262],
      [204, 296],
      [470, 270],
      [520, 300],
      [440, 300],
    ]
      .map(
        ([x, y]) =>
          `<g transform="translate(${x} ${y})"><rect x="-3" y="0" width="6" height="18" fill="#78350f"/><circle cx="0" cy="-8" r="14" fill="url(#rc-t)"/></g>`,
      )
      .join('')}
    <g transform="translate(408 330)">
      <rect x="0" y="40" width="168" height="110" fill="url(#rc-w)" stroke="#78350f" stroke-width="2"/>
      ${Array.from({ length: 12 }, (_, i) => `<rect x="${i * 14}" y="30" width="9" height="12" fill="url(#rc-w)" stroke="#78350f" stroke-width="1.2"/>`).join('')}
      <path d="M70 150 V110 C70 96 98 96 98 110 V150Z" fill="#451a03"/>
      ${[
        [24, 0],
        [92, -6],
        [134, 4],
      ]
        .map(
          ([x, y]) =>
            `<g transform="translate(${x} ${y})"><path d="M-18 40 L0 18 L18 40Z" fill="#dc2626"/><rect x="-12" y="40" width="24" height="18" fill="#fef3c7"/></g>`,
        )
        .join('')}
    </g>
  </g>`;
  const marks: [number, number, number][] = [
    [1, 330, 266],
    [2, 110, 296],
    [3, 300, 300],
    [4, 470, 236],
    [5, 492, 352],
  ];
  const labels = ['แหล่งน้ำ', 'ดินอุดมสมบูรณ์', 'คมนาคมสะดวก', 'ทรัพยากรธรรมชาติ', 'ความปลอดภัย'];
  const cols = ['#2563eb', '#65a30d', '#7c3aed', '#16a34a', '#dc2626'];
  const lc = grid(5, 2, 80 + sh + 24, 64, 12);
  const body =
    header('ทำไมตั้งเมืองใกล้แม่น้ำ', '#9a3412', 54, 30) +
    scene +
    marks.map(([k, x, y]) => badge(x, y, k, cols[k - 1]!, 20)).join('') +
    labels
      .map((l, i) => {
        const c = lc[i]!;
        return (
          card(c.x, c.y, c.w, c.h, { r: 32 }) +
          badge(c.x + 34, c.y + 32, i + 1, cols[i]!, 18) +
          t(c.x + 62, c.y + 41, l, { size: 23, weight: 700, anchor: 'start' })
        );
      })
      .join('');
  return lessonFile(W, bottom(lc) + 24, '#fff7ed', body);
}

// ── Science ────────────────────────────────────────────────────────────────
function airProperties() {
  const cells = grid(6, 2, 24, 268, 18);
  const pics: Draw[] = [
    (u) =>
      `<defs>${lg(`${u}-g`, ['rgba(255,255,255,0.9)', 'rgba(186,230,253,0.5)'], [0, 0, 1, 0])}</defs><path d="M34 26 H86 V34 C94 40 96 48 96 56 V98 C96 104 92 108 86 108 H34 C28 108 24 104 24 98 V56 C24 48 26 40 34 34Z" fill="url(#${u}-g)" stroke="#7dd3fc" stroke-width="2.5"/><rect x="30" y="18" width="60" height="10" rx="4" fill="#94a3b8"/><path d="M34 52 V96" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity="0.9"/>` +
      `<g fill="none" stroke="#bae6fd" stroke-width="2"><circle cx="62" cy="62" r="3"/><circle cx="74" cy="80" r="2"/><circle cx="54" cy="86" r="2.4"/></g>`,
    ex.balloon,
    (u) =>
      `<defs>${lg(`${u}-m`, ['#cbd5e1', '#64748b'])}${rg(`${u}-b`, ['#fda4af', '#e11d48', '#9f1239'])}</defs><path d="M60 30 V100 M40 104 H80" stroke="url(#${u}-m)" stroke-width="6" stroke-linecap="round"/><path d="M60 30 L10 44 M60 30 L110 16" stroke="#475569" stroke-width="5" stroke-linecap="round"/><circle cx="60" cy="30" r="6" fill="#475569"/>` +
      `<path d="M14 44 V50 M106 18 V22" stroke="#94a3b8" stroke-width="2"/><circle cx="14" cy="66" r="16" fill="url(#${u}-b)" stroke="#881337" stroke-width="1.5"/><path d="M14 82 V90" stroke="#94a3b8"/><path d="M100 22 C96 30 104 34 106 38 C110 34 112 28 106 22Z" fill="#fda4af" stroke="#881337" stroke-width="1.2"/>`,
    (u) =>
      `<defs>${rg(`${u}-a`, ['#e0f2fe', '#7dd3fc', '#0284c7'], 0.4, 0.35, 0.8)}</defs><circle cx="60" cy="62" r="24" fill="url(#${u}-a)" stroke="#0369a1" stroke-width="2"/>` +
      [0, 45, 90, 135, 180, 225, 270, 315]
        .map((a) => {
          const r = (a * Math.PI) / 180;
          return arrow(
            60 + 28 * Math.cos(r),
            62 + 28 * Math.sin(r),
            60 + 52 * Math.cos(r),
            62 + 52 * Math.sin(r),
            '#0f766e',
            4,
          );
        })
        .join(''),
    (u) =>
      `<defs>${lg(`${u}-h`, ['#fecaca', '#ef4444'])}${lg(`${u}-c`, ['#bfdbfe', '#3b82f6'])}${rg(`${u}-b`, ['#fed7aa', '#f97316', '#c2410c'])}</defs>` +
      `<rect x="6" y="74" width="50" height="34" rx="6" fill="url(#${u}-h)"/><path d="M22 74 V58 H40 V74" fill="#e0f2fe" stroke="#64748b" stroke-width="1.5"/><ellipse cx="31" cy="34" rx="22" ry="25" fill="url(#${u}-b)" stroke="#9a3412" stroke-width="1.5"/>` +
      `<path d="M14 92 C18 86 22 98 26 92 M34 92 C38 86 42 98 46 92" stroke="#fff" stroke-width="2" fill="none"/>` +
      `<rect x="64" y="74" width="50" height="34" rx="6" fill="url(#${u}-c)"/><path d="M80 74 V58 H98 V74" fill="#e0f2fe" stroke="#64748b" stroke-width="1.5"/><ellipse cx="89" cy="50" rx="9" ry="9" fill="url(#${u}-b)" stroke="#9a3412" stroke-width="1.5"/>` +
      `<g fill="#fff"><path d="M76 92 l3 -5 l3 5Z"/><path d="M96 92 l3 -5 l3 5Z"/></g>`,
    world.wind,
  ];
  const texts: [string, string][] = [
    ['ไม่มีสี ไม่มีกลิ่น', 'ไม่มีรส'],
    ['ต้องการที่อยู่', 'ลูกโป่งพองเพราะมีอากาศ'],
    ['มีมวลและน้ำหนัก', 'ลูกโป่งมีลมหนักกว่า'],
    ['มีแรงดัน', 'ทุกทิศทาง'],
    ['ร้อน → ขยายตัว', 'เย็น → หดตัว'],
    ['ไหลได้', 'ไม่มีรูปร่างแน่นอน'],
  ];
  const body = pics
    .map((d, i) =>
      picCard(
        cells[i]!,
        d,
        [
          [texts[i]![0], { size: 24, weight: 800, fill: '#0f766e' }],
          [texts[i]![1], { size: 20, fill: MUTED }],
        ],
        { img: 130 },
      ),
    )
    .join('');
  return lessonFile(W, bottom(cells) + 24, '#ecfdf5', body);
}

function windTools() {
  const cells = grid(2, 2, 24, 300, 20);
  const body =
    picCard(
      cells[0]!,
      world.windVane,
      [
        ['ศรลม', { size: 28, weight: 800, fill: '#0f766e' }],
        ['บอกทิศทางลม', { size: 22, fill: MUTED }],
      ],
      { img: 170 },
    ) +
    picCard(
      cells[1]!,
      world.anemometer,
      [
        ['แอนิมอมิเตอร์', { size: 28, weight: 800, fill: '#0f766e' }],
        ['วัดความเร็วลม', { size: 22, fill: MUTED }],
      ],
      { img: 170 },
    );
  return lessonFile(W, bottom(cells) + 24, '#ecfdf5', body);
}

function windUses() {
  const cells = grid(5, 2, 84, 250, 18);
  const items: [Draw, string, string][] = [
    [world.windTurbine, 'หมุนกังหันลม', 'ผลิตไฟฟ้า'],
    [world.sailboat, 'เรือใบแล่น', ''],
    [ex.kite, 'ว่าวลอย', ''],
    [world.clothesline, 'ผ้าแห้งเร็ว', ''],
    [ex.dandelion, 'กระจายเมล็ดพืช', 'ช่วยผสมเกสร'],
  ];
  const body =
    header('ประโยชน์ของลม', '#0f766e') +
    items
      .map(([d, a, b], i) =>
        picCard(
          cells[i]!,
          d,
          [
            [a, { size: 24, weight: 800, fill: '#0f766e' }],
            ...(b
              ? ([[b, { size: 20, fill: MUTED }]] as [string, { size: number; fill: string }][])
              : []),
          ],
          { img: 140 },
        ),
      )
      .join('');
  return lessonFile(W, bottom(cells) + 24, '#ecfdf5', body);
}

// ── Social ─────────────────────────────────────────────────────────────────
function sevenR() {
  const cells = grid(7, 2, 84, 222, 16);
  const items: [Draw, string, string][] = [
    [ex.reduce, 'Reduce', 'ใช้น้อย'],
    [ex.reuse, 'Reuse', 'ใช้ซ้ำ'],
    [ex.recycle, 'Recycle', 'แปรรูปใช้ใหม่'],
    [ex.repair, 'Repair', 'ซ่อมแซม'],
    [ex.refuse, 'Refuse', 'ปฏิเสธ'],
    [ex.returnBottle, 'Return', 'ส่งคืน'],
    [ex.refill, 'Refill', 'เติม'],
  ];
  const body =
    header('หลัก 7R ดูแลสิ่งแวดล้อม', '#1d4ed8') +
    items
      .map(([d, en, th], i) =>
        picCard(
          cells[i]!,
          d,
          [
            [en, { size: 30, weight: 800, fill: '#1d4ed8', font: EN }],
            [th, { size: 22, fill: MUTED }],
          ],
          { img: 116 },
        ),
      )
      .join('');
  return lessonFile(W, bottom(cells) + 24, '#eff6ff', body);
}

/** Wide card: title, subtitle, a row of pictures with captions. */
function rowCard(
  y: number,
  title: string,
  sub: string,
  col: string,
  pics: [Draw, string][],
  h = 262,
) {
  const size = 100;
  const gap = (W - 48 - 40 - pics.length * size) / Math.max(1, pics.length - 1);
  return (
    card(24, y, W - 48, h, { stroke: col }) +
    t(W / 2, y + 44, title, { size: 27, weight: 800, fill: col }) +
    t(W / 2, y + 78, sub, { size: 20, fill: MUTED }) +
    pics
      .map(([d, cap], i) => {
        const x = 44 + i * (size + gap);
        return (
          P(d, x, y + 98, size) +
          t(x + size / 2, y + 98 + size + 32, cap, { size: 20, weight: 700 })
        );
      })
      .join('')
  );
}

function environmentTypes() {
  const body =
    rowCard(24, 'สิ่งแวดล้อมทางธรรมชาติ', 'เกิดขึ้นเอง: ฟ้า แม่น้ำ ภูเขา ป่าไม้ สัตว์', '#15803d', [
      [world.sky, 'ฟ้า'],
      [world.river, 'แม่น้ำ ภูเขา'],
      [world.forest, 'ป่าไม้'],
      [world.wildAnimal, 'สัตว์'],
    ]) +
    rowCard(24 + 262 + 20, 'สิ่งแวดล้อมทางสังคม', 'มนุษย์สร้าง: ถนน รถ บ้าน เขื่อน ตลาด', '#1d4ed8', [
      [world.road, 'ถนน'],
      [world.car, 'รถ'],
      [world.dam, 'เขื่อน'],
      [world.market, 'ตลาด'],
    ]);
  return lessonFile(W, 24 + 2 * 262 + 20 + 24, '#f0fdf4', body);
}

function resourceTypes() {
  const h = 262;
  const body =
    rowCard(24, 'ใช้แล้วไม่หมดไป', 'แสงแดด ลม น้ำในวัฏจักร', '#ca8a04', [
      [world.sun, 'แสงแดด'],
      [world.wind, 'ลม'],
      [world.waterCycle, 'น้ำในวัฏจักร'],
    ]) +
    rowCard(24 + h + 20, 'ใช้แล้วหมดไป', 'น้ำมัน ถ่านหิน แร่ธาตุ', '#475569', [
      [world.oilBarrel, 'น้ำมัน'],
      [world.coal, 'ถ่านหิน'],
      [world.minerals, 'แร่ธาตุ'],
    ]) +
    rowCard(24 + 2 * (h + 20), 'ใช้แล้วสร้างทดแทนได้', 'ป่าไม้ ดิน สัตว์ป่า', '#15803d', [
      [world.forest, 'ป่าไม้'],
      [world.soil, 'ดิน'],
      [world.wildAnimal, 'สัตว์ป่า'],
    ]);
  return lessonFile(W, 24 + 3 * (h + 20) + 4, '#f0fdf4', body);
}

// ── Thai ───────────────────────────────────────────────────────────────────
function karan() {
  const words: [string, string, string][] = [
    ['สัต', 'ว์', 'สัด'],
    ['จัน', 'ทร์', 'จัน'],
    ['มนุษ', 'ย์', 'มะ-นุด'],
  ];
  const cells = grid(3, 1, 120, 170, 18);
  const body =
    t(W / 2, 54, 'ตัวการันต์ = ตัวที่มีไม้ทัณฑฆาต ( ์ )', { size: 28, weight: 800 }) +
    t(W / 2, 92, 'ไม่ออกเสียง', { size: 28, weight: 800, fill: '#b45309' }) +
    words
      .map(([a, b, read], i) => {
        const c = cells[i]!;
        return (
          card(c.x, c.y, c.w, c.h, { stroke: '#fcd34d' }) +
          runs(c.x + 150, c.y + 112, [
            [a, { size: 72, weight: 800, fill: INK }],
            [b, { size: 72, weight: 800, fill: '#b45309' }],
          ]) +
          arrow(c.x + 270, c.y + 88, c.x + 340, c.y + 88, '#b45309', 6) +
          t(c.x + 446, c.y + 74, 'อ่านว่า', { size: 22, fill: MUTED }) +
          pill(c.x + 446, c.y + 116, 170, read, '#fef3c7', '#92400e', 28)
        );
      })
      .join('');
  return lessonFile(W, bottom(cells) + 24, '#fffbeb', body);
}

/** Output path (under public/illustrations/) → SVG. */
export const lessonPictures: Record<string, () => string> = {
  'chinese/fast-food.svg': fastFood,
  'chinese/fruits-vegetables.svg': fruitsVegetables,
  'chinese/tones.svg': tones,
  'english/pronouns.svg': pronouns,
  'english/vocabulary.svg': vocabulary,
  'health/food-groups.svg': foodGroups,
  'health/nutrition-flag.svg': nutritionFlag,
  'health/teeth-types.svg': teethTypes,
  'health/brushing-steps.svg': brushingSteps,
  'history/kingdoms-timeline.svg': kingdomsTimeline,
  'history/river-city.svg': riverCity,
  'science/air-properties.svg': airProperties,
  'science/wind-tools.svg': windTools,
  'science/wind-uses.svg': windUses,
  'social/7r.svg': sevenR,
  'social/environment-types.svg': environmentTypes,
  'social/resource-types.svg': resourceTypes,
  'thai/karan.svg': karan,
};
