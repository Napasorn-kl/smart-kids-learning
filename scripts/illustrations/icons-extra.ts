/** Extra drawings used only inside lesson pictures (120×120, same house style). */
import { disc, lg, rg, shadow, shine, type Draw } from './lib';
import { person } from './icons-world';

const OL = (c: string, w = 1.6) => `stroke="${c}" stroke-width="${w}" stroke-linejoin="round"`;

export const children: Draw = (u) =>
  disc(u, '#e3f0fb', '#c6def5') +
  shadow(u, 60, 102, 40) +
  `<defs>${lg(`${u}-a`, ['#81c784', '#2e7d32'])}${lg(`${u}-b`, ['#ffb74d', '#ef6c00'])}</defs>` +
  person(40, 52, 1.15, '#f2c29b', '#3e2a1e', `url(#${u}-a)`) +
  person(80, 52, 1.15, '#f6cda8', '#5d3a1e', `url(#${u}-b)`, true);

export const ball: Draw = (u) =>
  disc(u, '#ddf7e3', '#bdeccb') +
  shadow(u, 60, 100, 30) +
  `<defs>${rg(`${u}-b`, ['#ffffff', '#eef1f5', '#b8c2cf'], 0.35, 0.3, 0.8)}</defs>
  <circle cx="60" cy="62" r="32" fill="url(#${u}-b)" ${OL('#37474f')}/>
  <path d="M60 50 L71 58 L67 71 L53 71 L49 58Z" fill="#263238"/>
  <path d="M60 50 V32 M71 58 L88 52 M67 71 L78 86 M53 71 L42 86 M49 58 L32 52" stroke="#37474f" stroke-width="1.6"/>
  <path d="M52 30 L60 32 L68 30 L66 34 L54 34Z M86 46 L88 52 L92 60 L90 50Z M28 50 L32 52 L30 62 L27 56Z M40 90 L42 86 L50 92Z M80 90 L78 86 L70 92Z" fill="#263238"/>
  ${shine('M40 46 C44 38 50 34 56 32', 4, 0.8)}`;

export const paint: Draw = (u) =>
  disc(u, '#fde4f1', '#f9c6e1') +
  shadow(u, 60, 100, 40) +
  `<defs>${rg(`${u}-p`, ['#f3dcc0', '#d9b48a', '#b0844f'], 0.4, 0.3, 0.8)}${lg(`${u}-h`, ['#ffcc80', '#e08a2e'], [0, 0, 1, 0])}</defs>
  <path d="M60 28 C30 28 14 48 18 68 C22 88 44 96 60 92 C66 90 64 82 70 80 C78 78 82 86 92 82 C104 76 104 54 94 42 C86 32 74 28 60 28Z" fill="url(#${u}-p)" ${OL('#8a5a2b')}/>
  <ellipse cx="78" cy="66" rx="7" ry="6" fill="#fff4e0" stroke="#8a5a2b" stroke-width="1.2"/>
  <g stroke="rgba(0,0,0,0.2)" stroke-width="1"><circle cx="36" cy="54" r="7" fill="#e53935"/><circle cx="52" cy="42" r="7" fill="#fdd835"/><circle cx="72" cy="42" r="7" fill="#1e88e5"/><circle cx="34" cy="74" r="7" fill="#43a047"/><circle cx="52" cy="80" r="6" fill="#8e24aa"/></g>
  <g transform="rotate(40 84 40)"><rect x="80" y="2" width="8" height="46" rx="3" fill="url(#${u}-h)" ${OL('#8a5a2b', 1)}/><rect x="79" y="46" width="10" height="8" fill="#b0bec5"/><path d="M79 54 H89 L86 66 C85 68 83 68 82 66Z" fill="#e53935"/></g>`;

export const bicycle: Draw = (u) =>
  disc(u, '#e3f0fb', '#c6def5') +
  shadow(u, 60, 96, 46) +
  `<g fill="none" stroke-linecap="round" stroke-linejoin="round">
    <circle cx="32" cy="74" r="18" stroke="#263238" stroke-width="5"/><circle cx="88" cy="74" r="18" stroke="#263238" stroke-width="5"/>
    <circle cx="32" cy="74" r="14" stroke="#b0bec5" stroke-width="1"/><circle cx="88" cy="74" r="14" stroke="#b0bec5" stroke-width="1"/>
    <path d="M32 74 L50 48 L80 48 L60 74 Z M50 48 L60 74 M80 48 L88 74 M80 48 L84 38" stroke="#e53935" stroke-width="5"/>
    <path d="M78 38 H90" stroke="#37474f" stroke-width="4"/>
    <path d="M44 42 H56" stroke="#37474f" stroke-width="5"/><path d="M50 48 V43" stroke="#e53935" stroke-width="4"/>
  </g>
  <circle cx="60" cy="74" r="5" fill="#90a4ae"/><circle cx="32" cy="74" r="3" fill="#90a4ae"/><circle cx="88" cy="74" r="3" fill="#90a4ae"/>`;

/** National flag of Thailand (สีแดง ขาว น้ำเงิน) on a pole. */
export const flagTH: Draw = (u) =>
  disc(u, '#e8edf7', '#d0d9ee') +
  shadow(u, 40, 104, 16) +
  `<rect x="32" y="16" width="5" height="88" rx="2" fill="#8d6e63"/><circle cx="34.5" cy="15" r="4" fill="#fbc02d"/>
  <g transform="translate(37 22)"><path d="M0 0 C16 -4 32 6 52 2 V46 C32 50 16 40 0 44Z" fill="#fff" stroke="#9aa5b8" stroke-width="1"/>
  <path d="M0 0 C16 -4 32 6 52 2 V9.3 C32 13.3 16 3.3 0 7.3Z" fill="#e53935"/>
  <path d="M0 14.7 C16 10.7 32 20.7 52 16.7 V31.3 C32 35.3 16 25.3 0 29.3Z" fill="#283593"/>
  <path d="M0 36.7 C16 32.7 32 42.7 52 38.7 V46 C32 50 16 40 0 44Z" fill="#e53935"/></g>`;

export const kite: Draw = (u) =>
  disc(u, '#e8f3fc', '#cfe4f7') +
  `<defs>${lg(`${u}-k`, ['#ff8fb1', '#e91e63'], [0, 0, 1, 1])}</defs>
  <path d="M64 12 L92 44 L64 82 L36 44Z" fill="url(#${u}-k)" ${OL('#880e4f')}/>
  <path d="M64 12 V82 M36 44 H92" stroke="#fce4ec" stroke-width="2"/>
  <path d="M64 82 C58 92 70 98 62 108" stroke="#5d4037" stroke-width="1.6" fill="none"/>
  <g fill="#fdd835"><path d="M60 92 l-6 -3 l1 6Z"/><path d="M66 100 l6 -3 l-1 6Z"/></g>
  <path d="M64 82 L22 104" stroke="#8d6e63" stroke-width="1.2" stroke-dasharray="3 2"/>`;

export const dandelion: Draw = (u) =>
  disc(u, '#e8f3fc', '#cfe4f7') +
  `<path d="M30 104 C32 86 34 72 36 60" stroke="#66bb6a" stroke-width="3.5" fill="none" stroke-linecap="round"/>
  <path d="M30 104 C22 96 18 90 16 84 C24 88 28 94 30 104Z" fill="#4caf50"/>
  <circle cx="36" cy="56" r="4" fill="#a1887f"/>
  <g stroke="#cfd8dc" stroke-width="1.2">${Array.from({ length: 14 }, (_, i) => {
    const a = (i * Math.PI * 2) / 14;
    return `<line x1="36" y1="56" x2="${36 + 18 * Math.cos(a)}" y2="${56 + 18 * Math.sin(a)}"/><circle cx="${36 + 18 * Math.cos(a)}" cy="${56 + 18 * Math.sin(a)}" r="2.2" fill="#fff"/>`;
  }).join('')}</g>
  ${[
    [70, 40],
    [86, 28],
    [96, 52],
    [80, 62],
  ]
    .map(
      ([x, y]) =>
        `<g transform="translate(${x} ${y})"><path d="M0 0 L-4 8" stroke="#a1887f" stroke-width="1.4"/><g stroke="#cfd8dc" stroke-width="1"><line x1="0" y1="0" x2="-6" y2="-5"/><line x1="0" y1="0" x2="0" y2="-7"/><line x1="0" y1="0" x2="6" y2="-5"/></g></g>`,
    )
    .join('')}
  <path d="M54 30 C66 24 74 34 86 26 M60 78 C72 72 82 82 98 74" stroke="#90caf9" stroke-width="3" fill="none" stroke-linecap="round"/>`;

export const egg: Draw = (u) =>
  disc(u, '#fff6d8', '#ffe9a8') +
  shadow(u, 60, 98, 36) +
  `<defs>${rg(`${u}-y`, ['#ffe082', '#ffb300', '#f57f17'], 0.4, 0.35, 0.7)}</defs>
  <path d="M28 60 C20 44 34 30 48 36 C58 24 80 26 84 40 C100 42 102 62 90 70 C92 86 70 92 60 82 C48 92 26 86 30 72 C22 68 22 62 28 60Z" fill="#fffdf6" ${OL('#d6cbb5')}/>
  <circle cx="60" cy="60" r="16" fill="url(#${u}-y)"/>${shine('M52 54 C54 50 57 48 60 48', 3, 0.8)}`;

export const fish: Draw = (u) =>
  disc(u, '#e2f1fb', '#c4e1f5') +
  shadow(u, 60, 96, 40) +
  `<defs>${lg(`${u}-f`, ['#90caf9', '#42a5f5', '#1565c0'])}</defs>
  <path d="M18 60 C30 40 66 36 86 56 L104 42 L100 60 L104 78 L86 64 C66 84 30 80 18 60Z" fill="url(#${u}-f)" ${OL('#0d47a1')}/>
  <path d="M48 46 C54 54 54 66 48 74" stroke="#1565c0" stroke-width="1.6" fill="none"/>
  <g fill="#bbdefb" opacity="0.7"><path d="M56 56 a4 4 0 0 1 8 0"/><path d="M64 62 a4 4 0 0 1 8 0"/><path d="M56 66 a4 4 0 0 1 8 0"/></g>
  <circle cx="32" cy="56" r="4" fill="#fff"/><circle cx="32" cy="56" r="2" fill="#0d2440"/>
  ${shine('M30 48 C40 42 54 40 64 42', 3, 0.7)}`;

export const coconut: Draw = (u) =>
  disc(u, '#f1ece6', '#e0d6ca') +
  shadow(u, 60, 100, 32) +
  `<defs>${rg(`${u}-c`, ['#a1795a', '#6d4c33', '#43291a'], 0.4, 0.35, 0.8)}</defs>
  <circle cx="60" cy="62" r="32" fill="url(#${u}-c)" ${OL('#2e1c10')}/>
  <path d="M30 56 C40 50 50 54 56 48 M66 84 C74 78 84 80 90 72 M40 82 C46 80 50 84 56 82" stroke="#3e2716" stroke-width="1.6" fill="none"/>
  <g fill="#2a190d"><circle cx="54" cy="38" r="3"/><circle cx="64" cy="36" r="3"/><circle cx="60" cy="44" r="3"/></g>
  ${shine('M40 48 C44 42 50 38 56 36', 3.5, 0.4)}`;

export const balloon: Draw = (u) =>
  disc(u, '#fde4f1', '#f9c6e1') +
  `<defs>${rg(`${u}-b`, ['#ff9ec4', '#ec407a', '#ad1457'], 0.35, 0.3, 0.8)}</defs>
  <path d="M60 18 C40 18 30 34 30 50 C30 70 48 82 60 84 C72 82 90 70 90 50 C90 34 80 18 60 18Z" fill="url(#${u}-b)" ${OL('#880e4f')}/>
  <path d="M56 84 L64 84 L60 90Z" fill="#ad1457"/>
  <path d="M60 90 C54 98 66 104 58 114" stroke="#78909c" stroke-width="1.6" fill="none"/>
  ${shine('M42 40 C44 32 50 28 56 27', 5, 0.75)}`;

export const toothbrush = (x: number, y: number, s: number, rot: number, u: string) =>
  `<defs>${lg(`${u}-tb`, ['#64b5f6', '#1e88e5'], [0, 0, 1, 0])}</defs><g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">
  <rect x="0" y="-6" width="84" height="12" rx="6" fill="url(#${u}-tb)" stroke="#0d47a1" stroke-width="1.2"/>
  <rect x="-2" y="-10" width="26" height="6" rx="2" fill="#e3f2fd" stroke="#90a4ae" stroke-width="1"/>
  <g stroke="#ffffff" stroke-width="3">${[2, 7, 12, 17, 22].map((i) => `<line x1="${i}" y1="-10" x2="${i}" y2="-20"/>`).join('')}</g>
  <g stroke="#90caf9" stroke-width="1">${[2, 7, 12, 17, 22].map((i) => `<line x1="${i + 1.5}" y1="-10" x2="${i + 1.5}" y2="-19"/>`).join('')}</g></g>`;

// ── 7R ──
export const reduce: Draw = (u) =>
  disc(u, '#ddf7e3', '#bdeccb') +
  shadow(u, 60, 102, 32) +
  `<defs>${lg(`${u}-b`, ['#a5d6a7', '#43a047'])}</defs>
  <path d="M44 40 C44 24 76 24 76 40" stroke="#2e7d32" stroke-width="5" fill="none"/>
  <path d="M30 40 H90 L84 100 H36Z" fill="url(#${u}-b)" ${OL('#1b5e20')}/>
  <path d="M60 58 C52 66 52 76 60 84 C68 76 68 66 60 58Z" fill="#e8f5e9"/><path d="M60 84 V68" stroke="#1b5e20" stroke-width="1.5"/>
  <path d="M98 30 V60 M90 52 L98 62 L106 52" stroke="#e53935" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;

export const reuse: Draw = (u) =>
  disc(u, '#e2f1fb', '#c4e1f5') +
  shadow(u, 54, 102, 24) +
  `<defs>${lg(`${u}-g`, ['#c8e6c9', '#81c784', '#43a047'], [0, 0, 1, 0])}</defs>
  <path d="M46 18 H62 V34 C72 40 74 48 74 56 V96 C74 100 70 102 66 102 H42 C38 102 34 100 34 96 V56 C34 48 36 40 46 34Z" fill="url(#${u}-g)" opacity="0.85" ${OL('#2e7d32')}/>
  <path d="M54 34 V14" stroke="#43a047" stroke-width="3"/><circle cx="54" cy="12" r="6" fill="#f06292"/><circle cx="54" cy="12" r="2.4" fill="#fdd835"/>
  <path d="M52 30 C46 26 42 22 44 18 C50 20 52 24 52 30Z" fill="#66bb6a"/>
  <path d="M84 40 A18 18 0 1 1 82 74" stroke="#1e88e5" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M76 70 L84 78 L90 68Z" fill="#1e88e5"/>
  ${shine('M40 58 V92', 3.5, 0.6)}`;

export const recycle: Draw = (u) =>
  disc(u, '#ddf7e3', '#bdeccb') +
  shadow(u, 60, 104, 30) +
  `<defs>${lg(`${u}-bin`, ['#66bb6a', '#2e7d32'])}</defs>
  <path d="M34 50 H86 L80 104 H40Z" fill="url(#${u}-bin)" ${OL('#1b5e20')}/>
  <rect x="30" y="42" width="60" height="10" rx="3" fill="#43a047" ${OL('#1b5e20')}/>
  <g transform="translate(60 76)">${[0, 120, 240]
    .map(
      (r) =>
        `<g transform="rotate(${r})"><path d="M-9 -9 L4 -14" stroke="#fff" stroke-width="5" stroke-linecap="round"/><path d="M2 -19 L11 -12 L1 -7Z" fill="#fff"/></g>`,
    )
    .join('')}</g>
`;

export const repair: Draw = (u) =>
  disc(u, '#fff1d6', '#ffe0a8') +
  shadow(u, 60, 104, 36) +
  `<defs>${lg(`${u}-w`, ['#eceff1', '#90a4ae'], [0, 0, 1, 1])}${lg(`${u}-c`, ['#d7a26a', '#8a5a2b'])}</defs>
  <path d="M30 64 H80 V72 H30Z M34 72 V102 M76 72 V102 M34 64 V30 H42 V64" fill="url(#${u}-c)" stroke="#6d4320" stroke-width="5" stroke-linejoin="round"/>
  <g transform="rotate(-40 80 44)"><rect x="76" y="20" width="9" height="50" rx="4" fill="url(#${u}-w)" ${OL('#546e7a')}/><path d="M70 14 C70 6 90 6 90 14 L86 22 H74Z M76 10 H84 V18 H76Z" fill="url(#${u}-w)" ${OL('#546e7a')}/></g>`;

export const refuse: Draw = (u) =>
  disc(u, '#fde2e2', '#fbc4c4') +
  `<defs>${lg(`${u}-p`, ['#ffffff', '#e0e6ee'])}</defs>
  <path d="M40 36 C40 26 50 26 50 36 M70 36 C70 26 80 26 80 36" stroke="#b0bec5" stroke-width="4" fill="none"/>
  <path d="M34 36 H86 L82 96 H38Z" fill="url(#${u}-p)" ${OL('#90a4ae')}/>
  <circle cx="60" cy="64" r="40" fill="none" stroke="#e53935" stroke-width="8"/>
  <path d="M32 36 L88 92" stroke="#e53935" stroke-width="8" stroke-linecap="round"/>`;

export const returnBottle: Draw = (u) =>
  disc(u, '#e2f1fb', '#c4e1f5') +
  shadow(u, 76, 104, 26) +
  `<defs>${lg(`${u}-s`, ['#ffcc80', '#fb8c00'])}${lg(`${u}-g`, ['#c8e6c9', '#66bb6a'], [0, 0, 1, 0])}</defs>
  <path d="M58 60 L76 46 L94 60 V100 H58Z" fill="url(#${u}-s)" ${OL('#a65a00')}/>
  <path d="M54 62 L76 42 L98 62" stroke="#e53935" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
  <rect x="70" y="78" width="12" height="22" fill="#8d5a2b"/>
  <path d="M24 46 H32 V54 C38 58 38 62 38 66 V96 C38 98 36 100 34 100 H22 C20 100 18 98 18 96 V66 C18 62 20 58 24 54Z" fill="url(#${u}-g)" ${OL('#2e7d32', 1.2)}/>
  <path d="M30 30 H66" stroke="#1e88e5" stroke-width="5" stroke-linecap="round"/><path d="M66 22 L76 30 L66 38Z" fill="#1e88e5"/>`;

export const refill: Draw = (u) =>
  disc(u, '#e2f1fb', '#c4e1f5') +
  shadow(u, 60, 104, 30) +
  `<defs>${lg(`${u}-t`, ['#b3e5fc', '#4fc3f7', '#0288d1'])}${lg(`${u}-b`, ['#e1f5fe', '#81d4fa'], [0, 0, 1, 0])}</defs>
  <rect x="30" y="14" width="50" height="40" rx="8" fill="url(#${u}-t)" ${OL('#01579b')}/>
  <rect x="50" y="54" width="10" height="10" fill="#90a4ae"/>
  <path d="M55 64 V74" stroke="#4fc3f7" stroke-width="4" stroke-linecap="round"/>
  <path d="M44 74 H66 V100 C66 102 64 104 62 104 H48 C46 104 44 102 44 100Z" fill="url(#${u}-b)" ${OL('#0277bd')}/>
  <path d="M44 86 H66 V100 C66 102 64 104 62 104 H48 C46 104 44 102 44 100Z" fill="#29b6f6" opacity="0.8"/>
  <path d="M90 44 A16 16 0 1 1 74 32" stroke="#43a047" stroke-width="4.5" fill="none" stroke-linecap="round"/><path d="M70 26 L78 32 L70 38Z" fill="#43a047"/>`;

// ── Thai heritage buildings (kingdom timeline; no people) ──
export const chediSukhothai: Draw = (u) =>
  disc(u, '#fff1d6', '#ffe0a8') +
  shadow(u, 60, 104, 36) +
  `<defs>${lg(`${u}-s`, ['#e9dcc6', '#b9a27f'], [0, 0, 1, 0])}</defs>
  <path d="M26 104 H94 V96 H26Z M32 96 H88 V88 H32Z M38 88 H82 V78 H38Z" fill="url(#${u}-s)" ${OL('#8a7254', 1.2)}/>
  <path d="M44 78 H76 V62 H44Z" fill="url(#${u}-s)" ${OL('#8a7254', 1.2)}/><rect x="54" y="66" width="12" height="12" rx="6" fill="#6d5a40"/>
  <path d="M42 62 C42 46 50 38 60 30 C70 38 78 46 78 62Z" fill="url(#${u}-s)" ${OL('#8a7254', 1.2)}/>
  <path d="M60 30 V12" stroke="#8a7254" stroke-width="3"/><path d="M56 20 H64 M57 25 H63" stroke="#8a7254" stroke-width="2"/>`;

export const prangAyutthaya: Draw = (u) =>
  disc(u, '#fdeee0', '#f8d6b4') +
  shadow(u, 60, 104, 36) +
  `<defs>${lg(`${u}-b`, ['#e6a77a', '#b5683c'], [0, 0, 1, 0])}</defs>
  <path d="M26 104 H94 V94 H26Z M34 94 H86 V82 H34Z" fill="url(#${u}-b)" ${OL('#7a3f1c', 1.2)}/>
  <path d="M40 82 H80 L76 64 H44Z" fill="url(#${u}-b)" ${OL('#7a3f1c', 1.2)}/><path d="M54 82 V70 C54 66 66 66 66 70 V82Z" fill="#5a2e14"/>
  <path d="M44 64 C44 40 52 26 60 16 C68 26 76 40 76 64Z" fill="url(#${u}-b)" ${OL('#7a3f1c', 1.2)}/>
  <path d="M48 56 H72 M50 46 H70 M53 36 H67 M56 27 H64" stroke="#8a4a24" stroke-width="2"/>
  <path d="M60 16 V6" stroke="#7a3f1c" stroke-width="2.5"/>`;

export const prangThonburi: Draw = (u) =>
  disc(u, '#e8f1fb', '#cfe0f5') +
  shadow(u, 60, 104, 36) +
  `<defs>${lg(`${u}-w`, ['#f5f7fa', '#c9d3df'], [0, 0, 1, 0])}</defs>
  <path d="M24 104 H96 V94 H24Z" fill="url(#${u}-w)" ${OL('#7a8696', 1.2)}/>
  <path d="M36 94 C38 70 48 44 60 14 C72 44 82 70 84 94Z" fill="url(#${u}-w)" ${OL('#7a8696', 1.2)}/>
  <g fill="#e57373"><circle cx="60" cy="76" r="3"/><circle cx="52" cy="84" r="2.4"/><circle cx="68" cy="84" r="2.4"/></g>
  <g fill="#64b5f6"><circle cx="60" cy="58" r="2.6"/><circle cx="55" cy="66" r="2"/><circle cx="65" cy="66" r="2"/><circle cx="60" cy="42" r="2"/></g>
  <g fill="#ffd54f"><circle cx="48" cy="74" r="2"/><circle cx="72" cy="74" r="2"/><circle cx="60" cy="30" r="1.8"/></g>
  <path d="M42 80 H78 M46 66 H74 M50 52 H70" stroke="#9aa6b6" stroke-width="1.4"/>
  <path d="M60 14 V4" stroke="#7a8696" stroke-width="2.5"/>
  <path d="M10 104 C20 100 30 108 40 104" stroke="#64b5f6" stroke-width="3" fill="none"/>`;

export const palaceRattanakosin: Draw = (u) =>
  disc(u, '#fff4d6', '#ffe4a1') +
  shadow(u, 60, 104, 44) +
  `<defs>${lg(`${u}-r`, ['#e57373', '#b71c1c'])}${lg(`${u}-g`, ['#ffe082', '#f9a825'])}${lg(`${u}-wall`, ['#ffffff', '#e8e2d6'])}</defs>
  <path d="M16 104 H104 V96 H16Z" fill="#cfc6b4"/>
  <path d="M24 96 V70 H96 V96Z" fill="url(#${u}-wall)" ${OL('#a89f8c', 1.2)}/>
  <g fill="#6d4c41"><rect x="34" y="78" width="8" height="18" rx="4"/><rect x="56" y="76" width="8" height="20" rx="4"/><rect x="78" y="78" width="8" height="18" rx="4"/></g>
  <path d="M18 70 L40 52 H80 L102 70Z" fill="url(#${u}-r)" ${OL('#7f0000', 1.2)}/>
  <path d="M30 54 L48 38 H72 L90 54Z" fill="url(#${u}-r)" ${OL('#7f0000', 1.2)}/>
  <path d="M18 70 L40 52 H80 L102 70 M30 54 L48 38 H72 L90 54" stroke="url(#${u}-g)" stroke-width="3" fill="none"/>
  <path d="M18 70 C14 66 14 62 16 60 M102 70 C106 66 106 62 104 60 M30 54 C26 50 26 46 28 44 M90 54 C94 50 94 46 92 44" stroke="#f9a825" stroke-width="3" fill="none" stroke-linecap="round"/>
  <path d="M52 38 L60 10 L68 38Z" fill="url(#${u}-g)" ${OL('#a87a00', 1.2)}/>`;
