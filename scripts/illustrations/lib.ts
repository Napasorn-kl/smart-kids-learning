/**
 * Drawing helpers for the illustration generator (scripts/illustrations/build.ts).
 *
 * House style — "real things, drawn simply for kids" (docs/DESIGN_SYSTEM.md §9):
 * true-to-life colours and proportions, soft light from the top-left (gradients +
 * a white shine), a soft ground shadow, thin outlines in a darker shade of the
 * object's own colour (no heavy black lines), no text inside icons.
 *
 * Every drawing takes a unique id prefix `u` so gradients never clash when many
 * icons are placed in one lesson picture.
 */

export type Draw = (u: string) => string;

/** Linear gradient, top → bottom by default. */
export function lg(
  id: string,
  stops: string[],
  [x1, y1, x2, y2]: [number, number, number, number] = [0, 0, 0, 1],
): string {
  const n = stops.length - 1;
  return `<linearGradient id="${id}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}">${stops
    .map((c, i) => `<stop offset="${n ? i / n : 0}" stop-color="${c}"/>`)
    .join('')}</linearGradient>`;
}

/** Radial gradient with the bright spot up and to the left (light source). */
export function rg(id: string, stops: string[], cx = 0.35, cy = 0.3, r = 0.75): string {
  const n = stops.length - 1;
  return `<radialGradient id="${id}" cx="${cx}" cy="${cy}" r="${r}">${stops
    .map((c, i) => `<stop offset="${n ? i / n : 0}" stop-color="${c}"/>`)
    .join('')}</radialGradient>`;
}

/** Soft contact shadow on the ground. */
export function shadow(u: string, cx: number, cy: number, rx: number, ry = rx * 0.18): string {
  return `<defs>${rg(`${u}-sh`, ['rgba(30,41,59,0.32)', 'rgba(30,41,59,0)'], 0.5, 0.5, 0.5)}</defs><ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="url(#${u}-sh)"/>`;
}

/** White glossy highlight (curved stroke). */
export function shine(d: string, w = 4, o = 0.7): string {
  return `<path d="${d}" fill="none" stroke="#fff" stroke-width="${w}" stroke-linecap="round" opacity="${o}"/>`;
}

/** Round icon background: soft tinted disc lit from the top. */
export function disc(u: string, tint: string, deep: string): string {
  return `<defs>${rg(`${u}-bg`, ['#ffffff', tint, deep], 0.4, 0.25, 0.9)}</defs><circle cx="60" cy="60" r="58" fill="url(#${u}-bg)"/>`;
}

/** A complete 120×120 icon file. */
export function iconFile(draw: Draw, u: string): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">${draw(u)}</svg>\n`;
}

/** Place an icon drawing (120×120 space) at x,y with a size. */
export function place(draw: Draw, u: string, x: number, y: number, size: number): string {
  return `<g transform="translate(${x} ${y}) scale(${size / 120})">${draw(u)}</g>`;
}

// ── Text ────────────────────────────────────────────────────────────────────
export const TH = "Sarabun,'Noto Sans Thai',Thonburi,'Leelawadee UI',Tahoma,Loma,sans-serif";
export const EN = "Nunito,'Arial Rounded MT Bold',Arial,sans-serif";
export const ZH =
  "'PingFang SC','Hiragino Sans GB','Noto Sans SC','Microsoft YaHei','WenQuanYi Zen Hei',sans-serif";

export const INK = '#1f2a44';
export const MUTED = '#4b5563';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export interface TextOpts {
  size?: number;
  weight?: number;
  fill?: string;
  font?: string;
  anchor?: 'start' | 'middle' | 'end';
}

/** One line of text (escaped). */
export function t(x: number, y: number, s: string, o: TextOpts = {}): string {
  const { size = 22, weight = 400, fill = INK, font = TH, anchor = 'middle' } = o;
  return `<text x="${x}" y="${y}" font-family="${font}" font-size="${size}" font-weight="${weight}" fill="${fill}" text-anchor="${anchor}">${esc(s)}</text>`;
}

/** Text made of styled runs, e.g. a Chinese word + pinyin + Thai. */
export function runs(
  x: number,
  y: number,
  parts: [string, TextOpts][],
  anchor: 'start' | 'middle' | 'end' = 'middle',
): string {
  return `<text x="${x}" y="${y}" text-anchor="${anchor}">${parts
    .map(
      ([s, o]) =>
        `<tspan font-family="${o.font ?? TH}" font-size="${o.size ?? 22}" font-weight="${o.weight ?? 400}" fill="${o.fill ?? INK}">${esc(s)}</tspan>`,
    )
    .join('')}</text>`;
}

// ── Layout pieces for lesson infographics ──────────────────────────────────

/** Rounded card with a soft drop shadow. */
export function card(
  x: number,
  y: number,
  w: number,
  h: number,
  o: { fill?: string; stroke?: string; r?: number } = {},
): string {
  const { fill = '#ffffff', stroke = '#e2e8f0', r = 22 } = o;
  return `<rect x="${x + 2}" y="${y + 5}" width="${w}" height="${h}" rx="${r}" fill="rgba(30,41,59,0.10)"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2.5"/>`;
}

/** Numbered badge. */
export function badge(cx: number, cy: number, n: string | number, color: string, r = 18): string {
  return `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${color}" stroke="#fff" stroke-width="3"/>${t(cx, cy + r * 0.38, String(n), { size: r * 1.1, weight: 800, fill: '#fff', font: EN })}`;
}

/** Pill-shaped label. */
export function pill(
  cx: number,
  cy: number,
  w: number,
  label: string,
  bg: string,
  fg: string,
  size = 20,
): string {
  return `<rect x="${cx - w / 2}" y="${cy - size * 0.95}" width="${w}" height="${size * 1.9}" rx="${size * 0.95}" fill="${bg}"/>${t(cx, cy + size * 0.36, label, { size, weight: 700, fill: fg })}`;
}

/** Arrow from (x1,y1) to (x2,y2). */
export function arrow(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  color: string,
  w = 6,
): string {
  const a = Math.atan2(y2 - y1, x2 - x1);
  const h = w * 2.6;
  const p1 = [x2 - h * Math.cos(a - 0.5), y2 - h * Math.sin(a - 0.5)];
  const p2 = [x2 - h * Math.cos(a + 0.5), y2 - h * Math.sin(a + 0.5)];
  const bx = x2 - h * 0.8 * Math.cos(a);
  const by = y2 - h * 0.8 * Math.sin(a);
  return `<line x1="${x1}" y1="${y1}" x2="${bx}" y2="${by}" stroke="${color}" stroke-width="${w}" stroke-linecap="round"/><path d="M${x2} ${y2} L${p1[0]} ${p1[1]} L${p2[0]} ${p2[1]}Z" fill="${color}" stroke="${color}" stroke-width="2" stroke-linejoin="round"/>`;
}

/** A whole lesson picture. */
export function lessonFile(w: number, h: number, bg: string, body: string, title?: string): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${title ? `<title>${esc(title)}</title>` : ''}<rect width="${w}" height="${h}" rx="28" fill="${bg}"/>${body}</svg>\n`;
}
