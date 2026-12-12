/** Nature, places, things and ideas (120×120). See lib.ts for the house style. */
import { disc, lg, rg, shadow, shine, type Draw } from './lib';

const OL = (c: string, w = 1.6) => `stroke="${c}" stroke-width="${w}" stroke-linejoin="round"`;

/** Sky-blue landscape disc (clipped) for scenes. */
const scene = (u: string, sky: [string, string], body: string) =>
  `<defs><clipPath id="${u}-cl"><circle cx="60" cy="60" r="58"/></clipPath>${lg(`${u}-sky`, sky)}</defs><g clip-path="url(#${u}-cl)"><rect width="120" height="120" fill="url(#${u}-sky)"/>${body}</g><circle cx="60" cy="60" r="57" fill="none" stroke="rgba(255,255,255,0.8)" stroke-width="2"/>`;

const cloud = (x: number, y: number, s = 1, fill = '#ffffff') =>
  `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-22 8 C-30 8 -30 -4 -22 -4 C-22 -14 -8 -16 -4 -8 C0 -18 18 -16 18 -4 C28 -4 28 8 18 8Z" fill="${fill}" stroke="#c9d6e4" stroke-width="1"/><path d="M-18 4 H14" stroke="#e6eef7" stroke-width="2"/></g>`;

const sunBall = (u: string, cx: number, cy: number, r: number) =>
  `<defs>${rg(`${u}-sun`, ['#fff8c4', '#ffd54f', '#ffa000'], 0.4, 0.35, 0.7)}</defs><circle cx="${cx}" cy="${cy}" r="${r * 1.5}" fill="#fff3b0" opacity="0.45"/><circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#${u}-sun)"/>`;

const tree = (x: number, y: number, s: number, u: string) =>
  `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-3" y="-6" width="6" height="18" rx="2" fill="#7a4f2a"/><circle cx="0" cy="-16" r="13" fill="url(#${u}-tr)"/><circle cx="-8" cy="-8" r="9" fill="url(#${u}-tr)"/><circle cx="8" cy="-9" r="9" fill="url(#${u}-tr)"/><circle cx="-4" cy="-22" r="4" fill="#a5dc8f" opacity="0.6"/></g>`;
const treeDefs = (u: string) => `<defs>${rg(`${u}-tr`, ['#8fd17c', '#3f9b4a', '#1f6b2d'])}</defs>`;

// ── Weather, sky & water ───────────────────────────────────────────────────

export const sun: Draw = (u) =>
  disc(u, '#fff6c7', '#ffe58a') +
  `<g stroke="#ffb300" stroke-width="5" stroke-linecap="round">${Array.from(
    { length: 12 },
    (_, i) => {
      const a = (i * Math.PI) / 6;
      return `<line x1="${60 + 32 * Math.cos(a)}" y1="${60 + 32 * Math.sin(a)}" x2="${60 + 44 * Math.cos(a)}" y2="${60 + 44 * Math.sin(a)}"/>`;
    },
  ).join('')}</g>` +
  sunBall(u, 60, 60, 24) +
  shine('M46 52 C48 46 52 42 58 40', 4, 0.8);

export const sky: Draw = (u) =>
  scene(
    u,
    ['#4fa3e8', '#bfe3ff'],
    sunBall(u, 82, 38, 14) + cloud(48, 66, 1.4) + cloud(88, 84, 0.9) + cloud(24, 40, 0.7),
  );

export const water: Draw = (u) =>
  disc(u, '#e2f1fb', '#c4e1f5') +
  shadow(u, 60, 102, 26) +
  `<defs>${rg(`${u}-w`, ['#c8ecff', '#42a5f5', '#1565c0'], 0.35, 0.35, 0.8)}</defs>
  <path d="M60 14 C48 34 30 54 30 72 C30 90 44 100 60 100 C76 100 90 90 90 72 C90 54 72 34 60 14Z" fill="url(#${u}-w)" ${OL('#0d47a1')}/>
  ${shine('M44 70 C44 80 50 88 58 90', 5, 0.8)}<circle cx="70" cy="56" r="3" fill="#fff" opacity="0.7"/>`;

export const waterCycle: Draw = (u) =>
  scene(
    u,
    ['#cfe6fb', '#eef7ff'],
    `<defs>${lg(`${u}-c`, ['#ffffff', '#cfd9e6'])}${lg(`${u}-sea`, ['#4aa8f0', '#1565c0'])}</defs>
    <path d="M18 40 C8 40 8 26 20 26 C22 12 42 10 46 22 C52 12 70 14 70 28 C82 28 82 40 72 40Z" fill="url(#${u}-c)" ${OL('#9fb0c4')}/>
    <g stroke="#2f80d8" stroke-width="3.5" stroke-linecap="round"><line x1="26" y1="48" x2="22" y2="60"/><line x1="40" y1="48" x2="36" y2="60"/><line x1="54" y1="48" x2="50" y2="60"/><line x1="33" y1="64" x2="29" y2="74"/><line x1="47" y1="64" x2="43" y2="74"/></g>
    <path d="M0 84 C20 78 40 90 60 84 C80 78 100 90 120 84 V120 H0Z" fill="url(#${u}-sea)"/>
    <path d="M10 92 C20 88 30 94 40 90 M70 96 C80 92 90 98 100 94" stroke="#bde3ff" stroke-width="2" fill="none"/>
    <g stroke="#ff8f00" stroke-width="3.5" fill="none" stroke-linecap="round"><path d="M86 78 C82 70 90 64 86 56"/><path d="M98 78 C94 70 102 64 98 56"/></g>
    <path d="M92 40 L86 50 L98 50Z" fill="#ff8f00"/>`,
  );

export const wind: Draw = (u) =>
  disc(u, '#e8f3fc', '#cfe4f7') +
  `<defs>${lg(`${u}-w`, ['#90caf9', '#1e88e5'], [0, 0, 1, 0])}</defs>
  <g fill="none" stroke="url(#${u}-w)" stroke-linecap="round">
    <path d="M14 46 H68 C80 46 84 30 72 26 C64 24 60 32 64 36" stroke-width="7"/>
    <path d="M20 64 H90 C104 64 106 84 92 86 C84 87 80 80 84 76" stroke-width="7"/>
    <path d="M28 82 H60" stroke-width="6"/>
  </g>
  <g fill="#66bb6a" ${OL('#2e7d32', 1)}><path d="M88 36 C96 30 104 34 104 40 C96 44 90 42 88 36Z"/><path d="M40 96 C46 90 54 92 56 98 C50 102 44 100 40 96Z"/></g>`;

export const river: Draw = (u) =>
  scene(
    u,
    ['#8ccaf5', '#dff1ff'],
    `<defs>${lg(`${u}-m`, ['#9aa7b5', '#5f6f80'])}${lg(`${u}-g`, ['#8fd17c', '#4c9a3f'])}${lg(`${u}-r`, ['#6cc0ff', '#1e88e5'])}</defs>
    <path d="M-4 66 L30 26 L52 50 L74 20 L124 66Z" fill="url(#${u}-m)"/>
    <path d="M30 26 L24 34 L36 34Z M74 20 L66 30 L82 30Z" fill="#fff"/>
    <path d="M-4 60 C30 54 90 54 124 60 V124 H-4Z" fill="url(#${u}-g)"/>
    <path d="M56 58 C66 58 70 64 62 72 C50 84 40 92 46 124 H86 C78 98 84 84 92 74 C100 64 90 58 72 58Z" fill="url(#${u}-r)" ${OL('#1565c0', 1.2)}/>
    <path d="M58 82 C62 78 66 78 70 80 M56 100 C62 96 70 96 76 98" stroke="#d6efff" stroke-width="2" fill="none"/>`,
  );

// ── Land & resources ───────────────────────────────────────────────────────

export const forest: Draw = (u) =>
  scene(
    u,
    ['#9ad4f5', '#e4f5ff'],
    treeDefs(u) +
      `<defs>${lg(`${u}-pine`, ['#4caf50', '#1b5e20'])}</defs>
    <path d="M-4 86 C30 78 90 78 124 86 V124 H-4Z" fill="#6ab04c"/>
    <g fill="url(#${u}-pine)"><path d="M30 20 L12 72 H48Z"/><path d="M90 26 L72 74 H108Z"/></g>
    <rect x="27" y="70" width="6" height="16" fill="#6d4c2f"/><rect x="87" y="72" width="6" height="14" fill="#6d4c2f"/>` +
      tree(60, 82, 1.5, u) +
      tree(18, 96, 0.9, u) +
      tree(104, 96, 0.9, u),
  );

export const soil: Draw = (u) =>
  scene(
    u,
    ['#bfe6ff', '#eef8ff'],
    `<defs>${lg(`${u}-s`, ['#8d5a36', '#5b3820', '#3e2614'])}${lg(`${u}-l`, ['#8bd36b', '#2e8b2e'])}</defs>
    <path d="M-4 58 C30 52 90 52 124 58 V124 H-4Z" fill="url(#${u}-s)"/>
    <path d="M-4 58 C30 52 90 52 124 58 V64 C90 58 30 58 -4 64Z" fill="#6ab04c"/>
    <g fill="#a87a56"><ellipse cx="24" cy="80" rx="4" ry="2.5"/><ellipse cx="86" cy="76" rx="3" ry="2"/><ellipse cx="44" cy="100" rx="3.5" ry="2.2"/><ellipse cx="96" cy="102" rx="4" ry="2.5"/><ellipse cx="66" cy="90" rx="2.5" ry="1.6"/></g>
    <path d="M60 58 V36" stroke="#4c9a3f" stroke-width="4" stroke-linecap="round"/>
    <path d="M60 40 C50 26 36 28 34 34 C42 42 52 42 60 40Z" fill="url(#${u}-l)" ${OL('#256d25', 1.2)}/>
    <path d="M60 36 C68 22 84 22 88 28 C80 38 70 38 60 36Z" fill="url(#${u}-l)" ${OL('#256d25', 1.2)}/>
    <path d="M60 62 C56 72 50 76 46 80 M60 62 C64 72 70 74 76 78 M60 64 V84" stroke="#e8d3b0" stroke-width="1.6" fill="none"/>`,
  );

export const coal: Draw = (u) =>
  disc(u, '#e8eaee', '#cfd4dc') +
  shadow(u, 60, 100, 40) +
  `<defs>${lg(`${u}-c`, ['#5b6270', '#262a33', '#111318'], [0, 0, 1, 1])}</defs>
  <g fill="url(#${u}-c)" ${OL('#08090c', 1.2)}>
    <path d="M22 96 L28 70 L46 62 L60 74 L56 96Z"/><path d="M54 96 L60 66 L80 56 L98 70 L96 96Z"/><path d="M38 66 L44 42 L62 34 L76 46 L70 66 L54 70Z"/>
  </g>
  <g fill="#9aa3b2" opacity="0.6"><path d="M46 44 L58 38 L62 44Z"/><path d="M62 68 L78 60 L80 66Z"/><path d="M30 74 L44 66 L46 72Z"/></g>`;

export const minerals: Draw = (u) =>
  disc(u, '#efe8fb', '#ddd0f5') +
  shadow(u, 60, 100, 40) +
  `<defs>${lg(`${u}-r`, ['#a8a29e', '#6b6560'])}${lg(`${u}-a`, ['#e9d5ff', '#a855f7', '#6b21a8'], [0, 0, 1, 1])}${lg(`${u}-b`, ['#cffafe', '#22d3ee', '#0e7490'], [0, 0, 1, 1])}</defs>
  <path d="M16 98 L26 70 L46 60 L80 62 L100 76 L104 98Z" fill="url(#${u}-r)" ${OL('#57534e')}/>
  <path d="M40 72 L48 34 L58 26 L64 38 L58 74Z" fill="url(#${u}-a)" ${OL('#581c87', 1.2)}/>
  <path d="M58 74 L66 30 L74 22 L80 34 L72 76Z" fill="url(#${u}-a)" ${OL('#581c87', 1.2)}/>
  <path d="M74 78 L82 50 L90 46 L94 54 L86 80Z" fill="url(#${u}-b)" ${OL('#155e75', 1.2)}/>
  <path d="M50 38 L54 62 M70 30 L66 64" stroke="#f5e8ff" stroke-width="2" opacity="0.8"/>
  <path d="M96 22 L99 30 L107 33 L99 36 L96 44 L93 36 L85 33 L93 30Z" fill="#fde047"/>`;

export const oilBarrel: Draw = (u) =>
  disc(u, '#e7eaee', '#cdd3db') +
  shadow(u, 60, 104, 30) +
  `<defs>${lg(`${u}-b`, ['#1f2933', '#4b5868', '#7c8a9b', '#4b5868', '#1f2933'], [0, 0, 1, 0])}${lg(`${u}-o`, ['#3b3b3b', '#000000'])}</defs>
  <path d="M34 22 H86 V98 H34Z" fill="url(#${u}-b)" ${OL('#111827')}/>
  <ellipse cx="60" cy="22" rx="26" ry="6" fill="#5b6878" ${OL('#111827', 1.2)}/>
  <circle cx="70" cy="21" r="3" fill="#1f2933"/>
  <path d="M34 44 H86 M34 76 H86" stroke="#9aa7b6" stroke-width="3"/>
  <path d="M60 50 C54 58 52 62 52 66 C52 70 56 72 60 72 C64 72 68 70 68 66 C68 62 66 58 60 50Z" fill="#fbbf24" stroke="#b45309" stroke-width="1.2"/>
  <path d="M30 98 H90 C92 104 28 104 30 98Z" fill="url(#${u}-o)" opacity="0.85"/>`;

// ── Places & built things ──────────────────────────────────────────────────

export const road: Draw = (u) =>
  scene(
    u,
    ['#9ad4f5', '#e4f5ff'],
    treeDefs(u) +
      `<defs>${lg(`${u}-rd`, ['#5b6573', '#3a414c'])}</defs>
    <path d="M-4 54 H124 V124 H-4Z" fill="#7cc36a"/>
    <path d="M50 54 H70 L104 124 H16Z" fill="url(#${u}-rd)"/>
    <path d="M50 54 L16 124 M70 54 L104 124" stroke="#f5f5f5" stroke-width="2.5"/>
    <g fill="#ffd54f"><path d="M59 60 H61 L61.6 68 H58.4Z"/><path d="M58 76 H62 L63 88 H57Z"/><path d="M56.5 96 H63.5 L65 112 H55Z"/></g>` +
      tree(20, 60, 0.7, u) +
      tree(100, 60, 0.7, u),
  );

export const bridge: Draw = (u) =>
  scene(
    u,
    ['#9ad4f5', '#e4f5ff'],
    `<defs>${lg(`${u}-w`, ['#4aa8f0', '#1565c0'])}${lg(`${u}-a`, ['#ef5350', '#b71c1c'])}</defs>
    <path d="M-4 76 H124 V124 H-4Z" fill="url(#${u}-w)"/>
    <path d="M6 90 C16 86 26 92 36 88 M70 98 C80 94 90 100 100 96" stroke="#bde3ff" stroke-width="2" fill="none"/>
    <path d="M-4 64 H18 V80 H-4Z M102 64 H124 V80 H102Z" fill="#8d6e63"/>
    <path d="M14 64 C30 30 90 30 106 64" stroke="url(#${u}-a)" stroke-width="6" fill="none"/>
    <g stroke="#c62828" stroke-width="2.5"><line x1="30" y1="46" x2="30" y2="64"/><line x1="45" y1="38" x2="45" y2="64"/><line x1="60" y1="36" x2="60" y2="64"/><line x1="75" y1="38" x2="75" y2="64"/><line x1="90" y1="46" x2="90" y2="64"/></g>
    <rect x="4" y="62" width="112" height="7" rx="2" fill="#78909c" ${OL('#455a64', 1.2)}/>
    <g fill="#90a4ae" ${OL('#455a64', 1.2)}><rect x="36" y="69" width="8" height="20"/><rect x="76" y="69" width="8" height="20"/></g>`,
  );

export const dam: Draw = (u) =>
  scene(
    u,
    ['#9ad4f5', '#e4f5ff'],
    `<defs>${lg(`${u}-w`, ['#4aa8f0', '#1565c0'])}${lg(`${u}-c`, ['#eef1f5', '#a7b2bf'])}${lg(`${u}-h`, ['#7fae6a', '#4e7d3f'])}</defs>
    <path d="M-4 34 L24 20 L44 40 H76 L96 18 L124 34 V124 H-4Z" fill="url(#${u}-h)"/>
    <path d="M30 40 H90 L86 48 H34Z" fill="url(#${u}-w)"/>
    <path d="M28 46 H92 L86 96 H34Z" fill="url(#${u}-c)" ${OL('#6b7684')}/>
    <path d="M26 44 H94" stroke="#5f6b7a" stroke-width="4" stroke-linecap="round"/>
    <g stroke="#8a96a5" stroke-width="1.4"><path d="M32 62 H88 M33 78 H87"/></g>
    <g fill="#5f6b7a"><rect x="44" y="52" width="8" height="6" rx="1"/><rect x="56" y="52" width="8" height="6" rx="1"/><rect x="68" y="52" width="8" height="6" rx="1"/></g>
    <path d="M50 60 V96 M60 60 V96 M70 60 V96" stroke="#d6efff" stroke-width="5" stroke-linecap="round" opacity="0.95"/>
    <path d="M-4 96 C20 92 40 100 60 96 C80 92 100 100 124 96 V124 H-4Z" fill="url(#${u}-w)"/>
    <path d="M10 106 C20 102 30 108 40 104 M74 110 C84 106 94 112 104 108" stroke="#bde3ff" stroke-width="2" fill="none"/>`,
  );

export const factorySmoke: Draw = (u) =>
  scene(
    u,
    ['#c9d3dc', '#eef2f5'],
    `<defs>${lg(`${u}-f`, ['#90a4ae', '#607d8b'])}${rg(`${u}-sm`, ['#9e9e9e', '#616161'], 0.4, 0.4, 0.8)}</defs>
    <g fill="url(#${u}-sm)" opacity="0.9"><circle cx="82" cy="24" r="9"/><circle cx="94" cy="16" r="11"/><circle cx="108" cy="12" r="12"/><circle cx="72" cy="32" r="7"/></g>
    <rect x="74" y="34" width="12" height="54" fill="#8d6e63" ${OL('#4e342e', 1.2)}/><path d="M74 44 H86 M74 54 H86" stroke="#d7ccc8" stroke-width="2"/>
    <path d="M14 96 V58 L34 70 V58 L54 70 V58 L74 70 V96Z" fill="url(#${u}-f)" ${OL('#37474f', 1.3)}/>
    <rect x="74" y="70" width="30" height="26" fill="#78909c" ${OL('#37474f', 1.3)}/>
    <g fill="#ffe082"><rect x="22" y="76" width="10" height="8"/><rect x="40" y="76" width="10" height="8"/><rect x="58" y="76" width="10" height="8"/><rect x="82" y="78" width="14" height="8"/></g>
    <path d="M-4 96 H124 V124 H-4Z" fill="#9e9e9e"/>`,
  );

export const market: Draw = (u) =>
  disc(u, '#ffeedd', '#ffd9b3') +
  shadow(u, 60, 102, 44) +
  `<defs>${lg(`${u}-w`, ['#d7a26a', '#a56b33'])}${rg(`${u}-o`, ['#ffc067', '#fb8c00'])}${rg(`${u}-a`, ['#ff8a80', '#d32f2f'])}${rg(`${u}-g`, ['#a5d6a7', '#388e3c'])}</defs>
  <rect x="24" y="38" width="5" height="58" fill="#8d6e63"/><rect x="91" y="38" width="5" height="58" fill="#8d6e63"/>
  <path d="M16 26 H104 L110 44 H10Z" fill="#fff"/>
  ${[0, 1, 2, 3, 4]
    .map(
      (i) =>
        `<path d="M${16 + i * 17.6} 26 H${16 + i * 17.6 + 8.8} L${10 + i * 20 + 10} 44 H${10 + i * 20}Z" fill="#e53935"/>`,
    )
    .join('')}
  <path d="M10 44 C14 52 22 52 26 44 C30 52 38 52 42 44 C46 52 54 52 58 44 C62 52 70 52 74 44 C78 52 86 52 90 44 C94 52 102 52 110 44" fill="#fff" stroke="#e53935" stroke-width="2"/>
  <path d="M18 72 H102 L98 96 H22Z" fill="url(#${u}-w)" ${OL('#6d4320')}/>
  <path d="M22 82 H98" stroke="#7d4f27" stroke-width="1.5"/>
  <g ${OL('#7f2a00', 1)}><circle cx="32" cy="66" r="7" fill="url(#${u}-o)"/><circle cx="44" cy="66" r="7" fill="url(#${u}-o)"/><circle cx="38" cy="60" r="7" fill="url(#${u}-o)"/></g>
  <g ${OL('#8e1418', 1)}><circle cx="60" cy="66" r="7" fill="url(#${u}-a)"/><circle cx="72" cy="66" r="7" fill="url(#${u}-a)"/></g>
  <g ${OL('#1b5e20', 1)}><circle cx="86" cy="64" r="8" fill="url(#${u}-g)"/></g>`;

export const car: Draw = (u) =>
  disc(u, '#e3f0fb', '#c6def5') +
  shadow(u, 60, 92, 46) +
  `<defs>${lg(`${u}-b`, ['#64b5f6', '#1e88e5', '#0d47a1'])}${lg(`${u}-g`, ['#e3f2fd', '#90caf9'])}${rg(`${u}-t`, ['#5f6b7a', '#1f2933'], 0.5, 0.5, 0.6)}</defs>
  <path d="M12 72 C12 62 18 58 28 56 L40 40 C44 36 48 34 54 34 H76 C82 34 86 36 90 42 L98 56 C106 58 110 62 110 70 V80 H12Z" fill="url(#${u}-b)" ${OL('#0b3c86')}/>
  <path d="M44 42 C46 39 48 38 52 38 H62 V56 H34Z" fill="url(#${u}-g)" ${OL('#0b3c86', 1.2)}/>
  <path d="M66 38 H76 C80 38 82 40 84 42 L92 56 H66Z" fill="url(#${u}-g)" ${OL('#0b3c86', 1.2)}/>
  <path d="M64 58 V78" stroke="#0b3c86" stroke-width="1.2"/><rect x="70" y="62" width="8" height="2.5" rx="1" fill="#0b3c86"/>
  <rect x="104" y="64" width="6" height="5" rx="1.5" fill="#fff59d"/><rect x="12" y="64" width="5" height="5" rx="1.5" fill="#ef5350"/>
  <g><circle cx="34" cy="80" r="12" fill="url(#${u}-t)"/><circle cx="34" cy="80" r="5" fill="#cfd8dc"/><circle cx="88" cy="80" r="12" fill="url(#${u}-t)"/><circle cx="88" cy="80" r="5" fill="#cfd8dc"/></g>
  ${shine('M30 60 C50 56 76 56 96 60', 3, 0.5)}`;

export const sailboat: Draw = (u) =>
  scene(
    u,
    ['#8ccaf5', '#e4f5ff'],
    `<defs>${lg(`${u}-sea`, ['#2f8fe0', '#0d47a1'])}${lg(`${u}-s`, ['#ffffff', '#e3e8ef'], [0, 0, 1, 0])}${lg(`${u}-h`, ['#a1663a', '#6d3f1d'])}</defs>
    <path d="M62 16 V82" stroke="#5d4037" stroke-width="3"/>
    <path d="M64 18 C84 34 92 58 94 78 H64Z" fill="url(#${u}-s)" ${OL('#9aa8b8', 1.2)}/>
    <path d="M60 26 C46 40 38 60 36 76 H60Z" fill="#ffca28" ${OL('#c79100', 1.2)}/>
    <path d="M62 16 L76 20 L62 24Z" fill="#e53935"/>
    <path d="M26 82 H100 L90 96 H36Z" fill="url(#${u}-h)" ${OL('#4e2a10')}/>
    <path d="M-4 92 C14 86 30 98 50 92 C70 86 86 98 124 90 V124 H-4Z" fill="url(#${u}-sea)"/>
    <path d="M6 102 C16 98 26 104 36 100 M70 108 C80 104 92 110 104 106" stroke="#bde3ff" stroke-width="2.2" fill="none"/>`,
  );

export const travel: Draw = (u) =>
  disc(u, '#e3f0fb', '#c6def5') +
  shadow(u, 52, 102, 32) +
  `<defs>${lg(`${u}-s`, ['#ff8a50', '#f4511e', '#bf360c'], [0, 0, 1, 1])}${lg(`${u}-p`, ['#ffffff', '#cfd8e3'])}</defs>
  <path d="M42 40 V32 C42 28 44 26 48 26 H62 C66 26 68 28 68 32 V40" fill="none" stroke="#5d4037" stroke-width="4"/>
  <rect x="24" y="40" width="62" height="54" rx="8" fill="url(#${u}-s)" ${OL('#8d2a0c')}/>
  <path d="M40 40 V94 M70 40 V94" stroke="#8d2a0c" stroke-width="2" opacity="0.6"/>
  <rect x="24" y="62" width="62" height="6" fill="#ffe0b2" opacity="0.9"/>
  <g fill="#37474f"><circle cx="34" cy="98" r="4"/><circle cx="76" cy="98" r="4"/></g>
  <g transform="translate(86 30) rotate(-25)"><path d="M-22 0 C-22 -3 -18 -5 -14 -5 H16 C22 -5 26 -2 26 0 C26 2 22 5 16 5 H-14 C-18 5 -22 3 -22 0Z" fill="url(#${u}-p)" ${OL('#78909c', 1.2)}/><path d="M-2 -4 L-12 -20 H-6 L10 -4Z M-2 4 L-12 20 H-6 L10 4Z" fill="#90caf9" ${OL('#1e88e5', 1)}/><path d="M-20 -2 L-26 -12 H-22 L-14 -3Z" fill="#90caf9"/><g fill="#1e88e5"><circle cx="4" cy="-1" r="1.3"/><circle cx="9" cy="-1" r="1.3"/><circle cx="14" cy="-1" r="1.3"/></g></g>`;

export const clothesline: Draw = (u) =>
  scene(
    u,
    ['#9ad4f5', '#e4f5ff'],
    `<defs>${lg(`${u}-sh`, ['#64b5f6', '#1e88e5'])}${lg(`${u}-pa`, ['#f48fb1', '#d81b60'])}</defs>
    <path d="M-4 96 H124 V124 H-4Z" fill="#7cc36a"/>
    <rect x="10" y="22" width="5" height="76" fill="#8d6e63"/><rect x="105" y="22" width="5" height="76" fill="#8d6e63"/>
    <path d="M12 30 C40 38 80 38 108 30" stroke="#5d4037" stroke-width="2" fill="none"/>
    <g transform="rotate(-8 40 36)"><path d="M28 34 L36 32 L46 32 L54 34 L60 44 L54 48 L52 44 V70 H32 V44 L30 48 L24 44Z" fill="url(#${u}-sh)" ${OL('#0d47a1', 1.2)}/></g>
    <g transform="rotate(-6 80 36)"><path d="M68 34 H92 V44 L90 78 H82 L80 50 L78 78 H70 L68 44Z" fill="url(#${u}-pa)" ${OL('#880e4f', 1.2)}/></g>
    <g fill="#fbc02d"><rect x="37" y="31" width="3" height="7"/><rect x="77" y="33" width="3" height="7"/></g>
    <g stroke="#90a4ae" stroke-width="2.5" fill="none" stroke-linecap="round"><path d="M10 80 C16 76 22 84 28 80"/><path d="M90 86 C96 82 102 90 108 86"/></g>`,
  );

// ── Wind tools & machines ─────────────────────────────────────────────────

export const pinwheel: Draw = (u) =>
  disc(u, '#eef4fb', '#d5e4f3') +
  `<defs>${lg(`${u}-st`, ['#ffffff', '#cfd8dc'], [0, 0, 1, 0])}</defs>
  <path d="M60 58 L60 108" stroke="#8d6e63" stroke-width="5" stroke-linecap="round"/>
  <path d="M60 56 L60 16 L88 40Z" fill="#e53935" ${OL('#8e1418', 1.2)}/><path d="M60 56 L88 40" stroke="#ff8a80" stroke-width="1"/>
  <path d="M60 56 L100 56 L76 84Z" fill="#1e88e5" ${OL('#0d47a1', 1.2)}/>
  <path d="M60 56 L60 96 L32 72Z" fill="#43a047" ${OL('#1b5e20', 1.2)}/>
  <path d="M60 56 L20 56 L44 28Z" fill="#fdd835" ${OL('#c79100', 1.2)}/>
  <circle cx="60" cy="56" r="5" fill="#fff" stroke="#607d8b" stroke-width="1.5"/>`;

export const windTurbine: Draw = (u) =>
  scene(
    u,
    ['#8ccaf5', '#e4f5ff'],
    `<defs>${lg(`${u}-t`, ['#ffffff', '#c5ced8'], [0, 0, 1, 0])}</defs>
    <path d="M-4 96 C30 90 90 90 124 96 V124 H-4Z" fill="#7cc36a"/>
    <path d="M56 46 L54 100 H66 L64 46Z" fill="url(#${u}-t)" ${OL('#90a4ae', 1.2)}/>
    <g fill="url(#${u}-t)" ${OL('#90a4ae', 1.2)}><path d="M60 42 L56 8 C58 4 62 4 63 8Z"/><path d="M60 42 L90 60 C92 64 89 67 86 65Z"/><path d="M60 42 L30 60 C26 61 26 57 28 55Z"/></g>
    <rect x="54" y="38" width="16" height="9" rx="4" fill="#eceff1" ${OL('#90a4ae', 1.2)}/>
    <circle cx="60" cy="42" r="4" fill="#cfd8dc" stroke="#78909c" stroke-width="1.2"/>
    <path d="M90 76 L84 88 H90 L86 98 L98 84 H92 L96 76Z" fill="#fdd835" ${OL('#c79100', 1)}/>`,
  );

export const windmillPump: Draw = (u) =>
  scene(
    u,
    ['#8ccaf5', '#e4f5ff'],
    `<defs>${lg(`${u}-w`, ['#4aa8f0', '#1565c0'])}${lg(`${u}-wd`, ['#c8a27a', '#8a6038'])}</defs>
    <path d="M-4 84 H124 V124 H-4Z" fill="#7cc36a"/>
    <path d="M-4 92 H40 V124 H-4Z" fill="url(#${u}-w)"/>
    <path d="M60 40 L46 100 M60 40 L74 100 M50 82 H70 M54 64 H66" stroke="#8a6038" stroke-width="3.5" fill="none" stroke-linecap="round"/>
    <g transform="translate(60 40)">${[0, 1, 2, 3, 4, 5]
      .map(
        (i) =>
          `<path d="M0 0 L-4 -28 H4Z" fill="url(#${u}-wd)" stroke="#5d3b1c" stroke-width="1" transform="rotate(${i * 60})"/>`,
      )
      .join('')}<circle r="5" fill="#5d4037"/></g>
    <path d="M60 40 L90 36 L92 46Z" fill="#e53935"/>
    <path d="M40 96 C44 90 50 88 54 92" stroke="#1565c0" stroke-width="3" fill="none"/>`,
  );

export const windVane: Draw = (u) =>
  scene(
    u,
    ['#9ad4f5', '#e4f5ff'],
    `<defs>${lg(`${u}-m`, ['#90a4ae', '#455a64'])}</defs>
    <path d="M-4 98 H124 V124 H-4Z" fill="#7cc36a"/>
    <path d="M60 40 V100" stroke="url(#${u}-m)" stroke-width="5"/>
    <path d="M50 100 H70" stroke="#455a64" stroke-width="4" stroke-linecap="round"/>
    <path d="M18 40 H94" stroke="#37474f" stroke-width="4"/>
    <path d="M94 40 L80 30 V50Z" fill="#37474f"/>
    <path d="M18 40 L10 26 H26 L32 40 L26 54 H10Z" fill="#e53935" ${OL('#8e1418', 1.2)}/>
    <circle cx="60" cy="40" r="5" fill="#ffca28" stroke="#c79100" stroke-width="1.5"/>
    <g stroke="#90caf9" stroke-width="3" stroke-linecap="round" fill="none"><path d="M26 70 H52"/><path d="M34 80 H64"/></g>`,
  );

export const anemometer: Draw = (u) =>
  scene(
    u,
    ['#9ad4f5', '#e4f5ff'],
    `<defs>${lg(`${u}-m`, ['#cfd8dc', '#607d8b'], [0, 0, 1, 0])}${rg(`${u}-c`, ['#ff8a80', '#e53935', '#b71c1c'], 0.4, 0.4, 0.7)}</defs>
    <path d="M-4 100 H124 V124 H-4Z" fill="#7cc36a"/>
    <path d="M60 50 V102" stroke="url(#${u}-m)" stroke-width="5"/>
    <path d="M50 102 H70" stroke="#455a64" stroke-width="4" stroke-linecap="round"/>
    <g stroke="#78909c" stroke-width="3" stroke-linecap="round"><line x1="60" y1="46" x2="24" y2="54"/><line x1="60" y1="46" x2="96" y2="54"/><line x1="60" y1="46" x2="60" y2="26"/></g>
    <g ${OL('#7f0000', 1.2)}>
      <path d="M12 54 A12 12 0 0 0 36 54 Z" fill="url(#${u}-c)"/><ellipse cx="24" cy="54" rx="12" ry="3.5" fill="#8e1418"/>
      <path d="M84 54 A12 12 0 0 0 108 54 Z" fill="url(#${u}-c)"/><ellipse cx="96" cy="54" rx="12" ry="3.5" fill="#8e1418"/>
      <path d="M51 26 A9 9 0 0 0 69 26 Z" fill="url(#${u}-c)"/><ellipse cx="60" cy="26" rx="9" ry="2.6" fill="#8e1418"/>
    </g>
    <circle cx="60" cy="46" r="5" fill="#eceff1" stroke="#607d8b" stroke-width="1.5"/>
    <path d="M22 76 A40 14 0 0 0 98 76" stroke="#1e88e5" stroke-width="2.5" fill="none" stroke-dasharray="5 4"/><path d="M99 74 L92 71 L94 79Z" fill="#1e88e5"/>`,
  );

// ── Living things & people ────────────────────────────────────────────────

export const animals: Draw = (u) =>
  disc(u, '#fff1d6', '#ffe0a8') +
  shadow(u, 60, 104, 44) +
  `<defs>${rg(`${u}-cat`, ['#ffd08a', '#f5a347', '#c0701c'], 0.4, 0.35, 0.8)}${rg(`${u}-dog`, ['#c99467', '#8d5a33', '#5d371c'], 0.4, 0.35, 0.8)}</defs>
  <g>
    <path d="M18 44 L22 22 L36 36Z M54 44 L50 22 L36 36Z" fill="url(#${u}-cat)" ${OL('#8a4a10')}/>
    <path d="M22 28 L26 36 M50 28 L46 36" stroke="#f8bbd0" stroke-width="3" stroke-linecap="round"/>
    <ellipse cx="36" cy="56" rx="24" ry="22" fill="url(#${u}-cat)" ${OL('#8a4a10')}/>
    <path d="M28 40 L32 48 M36 38 V46 M44 40 L40 48" stroke="#c0701c" stroke-width="2.5" stroke-linecap="round"/>
    <g fill="#3e2a14"><ellipse cx="27" cy="54" rx="3" ry="4"/><ellipse cx="45" cy="54" rx="3" ry="4"/></g><g fill="#fff"><circle cx="28" cy="53" r="1.1"/><circle cx="46" cy="53" r="1.1"/></g>
    <path d="M34 62 H38 L36 65Z" fill="#e57373"/><path d="M36 65 C34 69 30 69 29 67 M36 65 C38 69 42 69 43 67" stroke="#5d4037" stroke-width="1.4" fill="none"/>
    <path d="M14 60 H26 M14 66 L26 64 M58 60 H46 M58 66 L46 64" stroke="#8a6a4a" stroke-width="1"/>
  </g>
  <g>
    <path d="M66 46 C58 46 56 72 64 78 C70 72 72 56 70 48Z M104 46 C112 46 114 72 106 78 C100 72 98 56 100 48Z" fill="#5d371c" ${OL('#3b2010')}/>
    <ellipse cx="85" cy="64" rx="20" ry="22" fill="url(#${u}-dog)" ${OL('#3b2010')}/>
    <ellipse cx="85" cy="76" rx="12" ry="9" fill="#e8c9a6"/>
    <g fill="#2a1a0e"><ellipse cx="77" cy="60" rx="3" ry="3.6"/><ellipse cx="93" cy="60" rx="3" ry="3.6"/></g><g fill="#fff"><circle cx="78" cy="59" r="1.1"/><circle cx="94" cy="59" r="1.1"/></g>
    <ellipse cx="85" cy="71" rx="5" ry="3.6" fill="#1f130a"/>
    <path d="M85 75 V79 M85 79 C82 82 79 81 78 79 M85 79 C88 82 91 81 92 79" stroke="#3b2010" stroke-width="1.4" fill="none"/>
    <path d="M83 82 C83 88 87 88 87 82Z" fill="#ef5350"/>
  </g>`;

export const wildAnimal: Draw = (u) =>
  disc(u, '#e6f4dc', '#c9e7b4') +
  shadow(u, 60, 104, 40) +
  `<defs>${rg(`${u}-t`, ['#ffc46b', '#f57c00', '#c25400'], 0.45, 0.35, 0.8)}</defs>
  <circle cx="30" cy="32" r="11" fill="url(#${u}-t)" ${OL('#5d2a00')}/><circle cx="30" cy="32" r="5" fill="#fbe3c4"/>
  <circle cx="90" cy="32" r="11" fill="url(#${u}-t)" ${OL('#5d2a00')}/><circle cx="90" cy="32" r="5" fill="#fbe3c4"/>
  <path d="M60 22 C34 22 20 42 22 62 C24 84 40 98 60 98 C80 98 96 84 98 62 C100 42 86 22 60 22Z" fill="url(#${u}-t)" ${OL('#5d2a00')}/>
  <path d="M32 66 C38 86 50 92 60 92 C70 92 82 86 88 66 C80 74 70 70 60 70 C50 70 40 74 32 66Z" fill="#fff6ea"/>
  <g fill="#2a1a0e"><path d="M60 24 L56 38 L60 36 L64 38Z"/><path d="M48 26 L50 36 L46 34Z M72 26 L70 36 L74 34Z"/><path d="M24 52 L36 54 L26 58Z M96 52 L84 54 L94 58Z"/><path d="M24 66 L34 66 L26 70Z M96 66 L86 66 L94 70Z"/></g>
  <g fill="#ffe082"><ellipse cx="46" cy="52" rx="6" ry="5"/><ellipse cx="74" cy="52" rx="6" ry="5"/></g>
  <g fill="#1b1b1b"><ellipse cx="46" cy="52" rx="2.4" ry="4"/><ellipse cx="74" cy="52" rx="2.4" ry="4"/></g>
  <path d="M54 66 H66 L60 72Z" fill="#d48a8a" stroke="#4e2a1a" stroke-width="1.2"/>
  <path d="M60 72 V76 M60 76 C56 80 52 79 50 76 M60 76 C64 80 68 79 70 76" stroke="#4e2a1a" stroke-width="1.6" fill="none"/>
  <g fill="#3e2a1e"><circle cx="48" cy="74" r="0.9"/><circle cx="44" cy="72" r="0.9"/><circle cx="72" cy="74" r="0.9"/><circle cx="76" cy="72" r="0.9"/></g>`;

/** Simple person (no real person): skin, hair and shirt colours vary. */
export const person = (
  x: number,
  y: number,
  s: number,
  skin: string,
  hair: string,
  shirt: string,
  long = false,
) =>
  `<g transform="translate(${x} ${y}) scale(${s})">
  <path d="M-16 44 C-16 26 -10 18 0 18 C10 18 16 26 16 44Z" fill="${shirt}" stroke="rgba(0,0,0,0.25)" stroke-width="1.2"/>
  ${long ? `<path d="M-13 2 C-14 -14 14 -14 13 2 L14 20 H-14Z" fill="${hair}"/>` : ''}
  <circle cx="0" cy="0" r="12" fill="${skin}" stroke="rgba(0,0,0,0.2)" stroke-width="1"/>
  <path d="M-12 -2 C-12 -14 12 -14 12 -2 C8 -8 -6 -10 -12 -2Z" fill="${hair}"/>
  <g fill="#2a1a0e"><circle cx="-4.5" cy="1" r="1.5"/><circle cx="4.5" cy="1" r="1.5"/></g>
  <path d="M-4 6 C-2 8.5 2 8.5 4 6" stroke="#8d4a3a" stroke-width="1.3" fill="none" stroke-linecap="round"/>
  <g fill="#f8a5a5" opacity="0.6"><circle cx="-7.5" cy="5" r="2"/><circle cx="7.5" cy="5" r="2"/></g></g>`;

export const parents: Draw = (u) =>
  disc(u, '#fde4f1', '#f9c6e1') +
  shadow(u, 60, 102, 44) +
  `<defs>${lg(`${u}-d`, ['#5c9ded', '#1e63c7'])}${lg(`${u}-m`, ['#f48fb1', '#c2185b'])}${lg(`${u}-k`, ['#ffe082', '#f9a825'])}</defs>` +
  person(36, 40, 1.5, '#f2c29b', '#3e2a1e', `url(#${u}-d)`) +
  person(84, 42, 1.45, '#f6cda8', '#5d3a1e', `url(#${u}-m)`, true) +
  person(60, 70, 0.95, '#f6cda8', '#3e2a1e', `url(#${u}-k)`);

// ── Ideas (feelings, time) ─────────────────────────────────────────────────

export const like: Draw = (u) =>
  disc(u, '#fde2e8', '#fbc2cf') +
  shadow(u, 60, 102, 30) +
  `<defs>${rg(`${u}-h`, ['#ff8fa3', '#e8324f', '#a3122d'], 0.35, 0.3, 0.8)}</defs>
  <path d="M60 96 C40 80 18 64 18 44 C18 30 28 22 40 22 C50 22 56 28 60 36 C64 28 70 22 80 22 C92 22 102 30 102 44 C102 64 80 80 60 96Z" fill="url(#${u}-h)" ${OL('#7d0a1f')}/>
  ${shine('M30 40 C30 34 34 30 40 30', 5, 0.8)}<circle cx="32" cy="50" r="2.5" fill="#fff" opacity="0.7"/>`;

export const amazing: Draw = (u) =>
  disc(u, '#fff6c7', '#ffe58a') +
  shadow(u, 60, 104, 34) +
  `<defs>${rg(`${u}-s`, ['#fff59d', '#ffca28', '#f57f17'], 0.4, 0.35, 0.8)}</defs>
  <path d="M60 14 L72 44 L104 46 L79 66 L88 98 L60 80 L32 98 L41 66 L16 46 L48 44Z" fill="url(#${u}-s)" ${OL('#b26a00', 2)}/>
  <g fill="#3e2a14"><ellipse cx="51" cy="56" rx="3.2" ry="4.2"/><ellipse cx="69" cy="56" rx="3.2" ry="4.2"/></g>
  <g fill="#fff"><circle cx="52" cy="55" r="1.2"/><circle cx="70" cy="55" r="1.2"/></g>
  <ellipse cx="60" cy="68" rx="5" ry="6" fill="#7a2e12"/>
  <path d="M100 18 L102 24 L108 26 L102 28 L100 34 L98 28 L92 26 L98 24Z M16 76 L18 81 L23 83 L18 85 L16 90 L14 85 L9 83 L14 81Z" fill="#ffffff" stroke="#f9a825" stroke-width="1"/>
  ${shine('M48 36 L54 30', 4, 0.8)}`;

export const everyday: Draw = (u) =>
  disc(u, '#e6ebfb', '#cdd6f5') +
  shadow(u, 60, 102, 38) +
  `<defs>${lg(`${u}-p`, ['#ffffff', '#eef1f6'])}${lg(`${u}-h`, ['#ef5350', '#c62828'])}</defs>
  <rect x="22" y="26" width="76" height="72" rx="10" fill="url(#${u}-p)" ${OL('#90a4ae')}/>
  <path d="M22 36 C22 30 26 26 32 26 H88 C94 26 98 30 98 36 V44 H22Z" fill="url(#${u}-h)"/>
  <g fill="#455a64"><rect x="38" y="18" width="6" height="16" rx="3"/><rect x="76" y="18" width="6" height="16" rx="3"/></g>
  ${[0, 1, 2, 3, 4, 5, 6]
    .map((i) => {
      const x = 30 + (i % 4) * 18;
      const y = 54 + Math.floor(i / 4) * 18;
      return `<circle cx="${x + 4}" cy="${y + 4}" r="5.5" fill="#43a047"/><path d="M${x + 1.5} ${y + 4} l2 2.2 l4 -4.4" stroke="#fff" stroke-width="1.8" fill="none" stroke-linecap="round"/>`;
    })
    .join('')}
  <circle cx="88" cy="76" r="5.5" fill="none" stroke="#c5cdd6" stroke-width="2" stroke-dasharray="3 2"/>`;
