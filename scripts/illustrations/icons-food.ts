/** Food & drink icons (120×120). See lib.ts for the house style. */
import { disc, lg, rg, shadow, shine, type Draw } from './lib';

const OL = (c: string, w = 1.6) => `stroke="${c}" stroke-width="${w}" stroke-linejoin="round"`;

export const apple: Draw = (u) =>
  disc(u, '#fde2e2', '#fbc4c4') +
  shadow(u, 60, 100, 30) +
  `<defs>${rg(`${u}-a`, ['#ff8a80', '#e53935', '#a3171b'], 0.35, 0.3, 0.8)}${lg(`${u}-l`, ['#8bd36b', '#3f9b2f'])}</defs>
  <path d="M60 38 C44 28 24 36 25 60 C26 86 44 102 60 96 C76 102 94 86 95 60 C96 36 76 28 60 38Z" fill="url(#${u}-a)" ${OL('#8e1418')}/>
  <path d="M60 38 C58 30 60 24 64 18" fill="none" stroke="#6b4423" stroke-width="4" stroke-linecap="round"/>
  <path d="M63 30 C70 18 84 18 90 24 C82 32 72 34 63 30Z" fill="url(#${u}-l)" ${OL('#2f7a22', 1.2)}/>
  <path d="M66 28 C74 25 81 24 87 24" fill="none" stroke="#2f7a22" stroke-width="1"/>
  ${shine('M38 52 C40 44 45 40 50 39', 5, 0.75)}<circle cx="37" cy="62" r="2.4" fill="#fff" opacity="0.6"/>`;

export const banana: Draw = (u) =>
  disc(u, '#fef6d0', '#fdeaa0') +
  shadow(u, 60, 98, 34) +
  `<defs>${lg(`${u}-b`, ['#fff2a8', '#ffd640', '#e0a800'], [0, 0, 0.3, 1])}${lg(`${u}-b2`, ['#ffe36e', '#e7b10a'])}</defs>
  <path d="M28 40 C30 74 56 92 92 82 C96 81 98 76 94 74 C66 80 44 66 38 38Z" fill="url(#${u}-b2)" ${OL('#a87a00')}/>
  <path d="M30 36 C26 72 58 98 96 80 C98 78 96 75 93 76 C60 88 36 70 38 36Z" fill="url(#${u}-b)" ${OL('#a87a00')}/>
  <path d="M30 37 L28 26 L36 24 L38 36Z" fill="#7a5a14" ${OL('#4d3a0c', 1.2)}/>
  <path d="M94 76 L100 80 L96 84 Z" fill="#4d3a0c"/>
  ${shine('M36 50 C38 64 46 74 58 80', 4, 0.6)}`;

export const orange: Draw = (u) =>
  disc(u, '#ffe8cc', '#ffd29e') +
  shadow(u, 60, 100, 30) +
  `<defs>${rg(`${u}-o`, ['#ffc067', '#fb8c00', '#d35400'], 0.35, 0.3, 0.8)}${lg(`${u}-l`, ['#7ccf5b', '#2e8b2e'])}</defs>
  <circle cx="60" cy="64" r="34" fill="url(#${u}-o)" ${OL('#b34700')}/>
  <g fill="#e07000" opacity="0.45"><circle cx="46" cy="70" r="1.6"/><circle cx="56" cy="80" r="1.6"/><circle cx="72" cy="74" r="1.6"/><circle cx="78" cy="58" r="1.6"/><circle cx="66" cy="50" r="1.6"/><circle cx="50" cy="56" r="1.6"/><circle cx="64" cy="88" r="1.6"/><circle cx="84" cy="72" r="1.6"/></g>
  <path d="M60 31 l-3 -5 l6 0Z" fill="#5d7c2a"/>
  <path d="M62 30 C68 18 82 18 88 24 C80 31 70 33 62 30Z" fill="url(#${u}-l)" ${OL('#256d25', 1.2)}/>
  ${shine('M40 52 C43 44 49 40 55 38', 5, 0.7)}`;

export const mango: Draw = (u) =>
  disc(u, '#fff1c7', '#ffe08a') +
  shadow(u, 60, 100, 34) +
  `<defs>${rg(`${u}-m`, ['#ffe680', '#ffb300', '#f57c00'], 0.3, 0.35, 0.85)}${lg(`${u}-l`, ['#7ccf5b', '#2e8b2e'])}</defs>
  <path d="M30 56 C30 34 52 26 72 34 C94 42 100 70 86 86 C72 100 44 96 34 80 C30 74 30 64 30 56Z" fill="url(#${u}-m)" ${OL('#c46a00')}/>
  <path d="M70 34 C74 24 84 20 94 24 C88 32 80 36 70 34Z" fill="url(#${u}-l)" ${OL('#256d25', 1.2)}/>
  <path d="M68 34 C68 30 69 28 71 26" stroke="#5d4022" stroke-width="3" fill="none" stroke-linecap="round"/>
  ${shine('M40 50 C44 42 52 38 60 38', 5, 0.75)}`;

export const tomato: Draw = (u) =>
  disc(u, '#fde2e2', '#fbc4c4') +
  shadow(u, 60, 100, 32) +
  `<defs>${rg(`${u}-t`, ['#ff8a65', '#e53935', '#b71c1c'], 0.35, 0.3, 0.8)}</defs>
  <path d="M60 36 C36 36 24 50 26 66 C28 86 44 96 60 96 C76 96 92 86 94 66 C96 50 84 36 60 36Z" fill="url(#${u}-t)" ${OL('#8e1418')}/>
  <path d="M46 44 C50 52 54 54 60 52 M74 44 C70 52 66 54 60 52" fill="none" stroke="#c62828" stroke-width="1.5" opacity="0.6"/>
  <path d="M60 40 L52 30 L58 36 L50 38 L60 42 L70 38 L62 36 L68 30Z" fill="#3c8d2f" ${OL('#245c1b', 1.2)}/>
  <path d="M60 40 L60 28" stroke="#3c8d2f" stroke-width="4" stroke-linecap="round"/>
  ${shine('M38 58 C40 50 46 46 52 45', 5, 0.75)}`;

export const watermelon: Draw = (u) =>
  disc(u, '#ddf7e3', '#bdeccb') +
  shadow(u, 60, 96, 40) +
  `<defs>${lg(`${u}-r`, ['#ff6b6b', '#e53950'])}${lg(`${u}-g`, ['#3fae4f', '#1e7a32'])}</defs>
  <path d="M18 50 A42 42 0 0 0 102 50Z" fill="url(#${u}-g)" ${OL('#155d26')}/>
  <path d="M23 50 A37 37 0 0 0 97 50Z" fill="#eaf8d9"/>
  <path d="M27 50 A33 33 0 0 0 93 50Z" fill="url(#${u}-r)"/>
  <g fill="#2b1d16"><ellipse cx="44" cy="60" rx="2" ry="3.2" transform="rotate(-20 44 60)"/><ellipse cx="60" cy="66" rx="2" ry="3.2"/><ellipse cx="76" cy="60" rx="2" ry="3.2" transform="rotate(20 76 60)"/><ellipse cx="52" cy="74" rx="2" ry="3.2"/><ellipse cx="68" cy="74" rx="2" ry="3.2"/><ellipse cx="36" cy="54" rx="1.8" ry="3"/><ellipse cx="84" cy="54" rx="1.8" ry="3"/></g>
  <path d="M27 50 L93 50" stroke="#fff" stroke-width="2" opacity="0.5"/>`;

export const fruits: Draw = (u) =>
  disc(u, '#fff1d6', '#ffe0a8') +
  shadow(u, 60, 100, 42) +
  `<defs>${rg(`${u}-a`, ['#ff8a80', '#e53935', '#a3171b'])}${rg(`${u}-o`, ['#ffc067', '#fb8c00', '#d35400'])}${rg(`${u}-g`, ['#c39bd3', '#7b3fa0', '#4a1d6b'])}${lg(`${u}-b`, ['#fff2a8', '#ffd640', '#e0a800'])}</defs>
  <path d="M60 30 C70 40 72 50 66 56" stroke="#5b4422" stroke-width="2.5" fill="none"/>
  <g ${OL('#3c1457', 1)}><circle cx="58" cy="48" r="8" fill="url(#${u}-g)"/><circle cx="70" cy="50" r="8" fill="url(#${u}-g)"/><circle cx="64" cy="60" r="8" fill="url(#${u}-g)"/></g>
  <path d="M54 66 C58 86 78 96 98 86 C99 83 97 82 95 83 C78 88 64 80 60 64Z" fill="url(#${u}-b)" ${OL('#a87a00')}/>
  <circle cx="80" cy="76" r="17" fill="url(#${u}-o)" ${OL('#b34700')}/>
  <path d="M40 58 C28 52 16 60 18 76 C20 92 32 98 40 94 C48 98 60 92 62 76 C64 60 52 52 40 58Z" fill="url(#${u}-a)" ${OL('#8e1418')}/>
  <path d="M40 58 C40 52 42 48 45 46" stroke="#6b4423" stroke-width="3" fill="none" stroke-linecap="round"/>
  ${shine('M26 70 C27 64 30 61 34 60', 4, 0.75)}${shine('M71 70 C73 66 76 64 79 63', 3.5, 0.7)}`;

export const carrot: Draw = (u) =>
  disc(u, '#ffe8cc', '#ffd29e') +
  shadow(u, 56, 100, 30) +
  `<defs>${lg(`${u}-c`, ['#ffb15c', '#f57c00', '#d35400'], [0, 0, 1, 0])}${lg(`${u}-l`, ['#8bd36b', '#2e8b2e'])}</defs>
  <path d="M66 34 C58 22 56 14 58 10 M70 32 C70 20 74 12 80 10 M74 36 C80 26 88 22 96 24" stroke="url(#${u}-l)" stroke-width="6" fill="none" stroke-linecap="round"/>
  <path d="M62 34 C70 28 82 34 82 42 L42 100 C38 104 32 100 34 94Z" fill="url(#${u}-c)" ${OL('#a84300')}/>
  <path d="M56 50 l8 4 M50 62 l8 4 M45 74 l7 4 M40 86 l6 3" stroke="#c25400" stroke-width="2" stroke-linecap="round"/>
  ${shine('M60 42 C54 52 48 62 44 72', 3.5, 0.6)}`;

export const cucumber: Draw = (u) =>
  disc(u, '#ddf7e3', '#bdeccb') +
  shadow(u, 60, 96, 40) +
  `<defs>${lg(`${u}-c`, ['#7cc576', '#2f8a3a', '#1d5e27'])}</defs>
  <g transform="rotate(-30 60 62)">
    <rect x="16" y="46" width="88" height="32" rx="16" fill="url(#${u}-c)" ${OL('#174d20')}/>
    <path d="M24 56 H96 M24 68 H96" stroke="#a4d99a" stroke-width="2" opacity="0.5" stroke-dasharray="6 7"/>
    <g fill="#e8f6dc"><circle cx="34" cy="52" r="1.4"/><circle cx="50" cy="62" r="1.4"/><circle cx="66" cy="54" r="1.4"/><circle cx="80" cy="64" r="1.4"/><circle cx="92" cy="54" r="1.4"/><circle cx="42" cy="70" r="1.4"/><circle cx="74" cy="72" r="1.4"/></g>
    <path d="M104 62 l6 -2" stroke="#6b8e23" stroke-width="3" stroke-linecap="round"/>
    ${shine('M28 52 H84', 3.5, 0.55)}
  </g>`;

const leafyGreen = (u: string, dark: string, mid: string, light: string) =>
  `<defs>${lg(`${u}-l`, [light, mid, dark])}</defs>`;

export const kale: Draw = (u) =>
  disc(u, '#ddf7e3', '#bdeccb') +
  shadow(u, 60, 102, 30) +
  leafyGreen(u, '#1e6b33', '#2f8f45', '#5cbf6e') +
  `<path d="M56 100 C56 80 54 66 46 54 M62 100 C62 78 64 62 72 50 M59 100 C59 70 59 52 60 40" stroke="#c9ecb6" stroke-width="5" fill="none" stroke-linecap="round"/>
  <path d="M46 56 C26 56 18 36 30 26 C40 20 52 30 50 44Z" fill="url(#${u}-l)" ${OL('#155426')}/>
  <path d="M72 52 C92 54 102 36 92 24 C82 16 68 26 70 40Z" fill="url(#${u}-l)" ${OL('#155426')}/>
  <path d="M60 42 C44 34 46 12 60 8 C74 12 76 34 60 42Z" fill="url(#${u}-l)" ${OL('#155426')}/>
  <path d="M60 40 V14 M47 52 C42 44 36 36 32 30 M72 48 C78 40 84 34 90 28" stroke="#a5dc8f" stroke-width="2" fill="none" opacity="0.8"/>`;

export const morningGlory: Draw = (u) =>
  disc(u, '#ddf7e3', '#bdeccb') +
  shadow(u, 60, 102, 34) +
  leafyGreen(u, '#1e6b33', '#2f8f45', '#5cbf6e') +
  `<path d="M40 102 C44 76 50 54 58 30 M60 102 C60 76 62 54 66 26 M80 102 C76 80 72 60 74 40" stroke="#7cc576" stroke-width="5" fill="none" stroke-linecap="round"/>
  <path d="M58 32 C44 30 34 20 36 10 C48 8 58 18 58 32Z" fill="url(#${u}-l)" ${OL('#155426', 1.2)}/>
  <path d="M66 28 C74 16 88 12 96 16 C92 28 80 32 66 28Z" fill="url(#${u}-l)" ${OL('#155426', 1.2)}/>
  <path d="M50 58 C36 56 26 46 28 36 C40 36 50 44 50 58Z" fill="url(#${u}-l)" ${OL('#155426', 1.2)}/>
  <path d="M74 42 C84 34 98 34 104 40 C98 50 86 52 74 42Z" fill="url(#${u}-l)" ${OL('#155426', 1.2)}/>
  <path d="M62 62 C72 54 84 54 90 60 C84 70 72 70 62 62Z" fill="url(#${u}-l)" ${OL('#155426', 1.2)}/>`;

export const vegetables: Draw = (u) =>
  disc(u, '#ddf7e3', '#bdeccb') +
  shadow(u, 60, 102, 38) +
  `<defs>${lg(`${u}-c`, ['#ffb15c', '#f57c00', '#d35400'], [0, 0, 1, 0])}${rg(`${u}-b`, ['#7fd17a', '#2f8f45', '#1b5e2b'])}${lg(`${u}-s`, ['#b9e4a4', '#7cbf6a'])}</defs>
  <path d="M30 30 C26 20 28 14 32 12 M34 30 C36 20 42 16 46 16" stroke="#3c9a46" stroke-width="5" fill="none" stroke-linecap="round"/>
  <path d="M28 32 C34 26 44 30 44 36 L30 98 C28 102 22 100 22 96Z" fill="url(#${u}-c)" ${OL('#a84300')}/>
  <path d="M30 50 l7 3 M28 64 l7 3 M26 78 l6 3" stroke="#c25400" stroke-width="2" stroke-linecap="round"/>
  <path d="M66 100 L70 66 L80 66 L84 100Z" fill="url(#${u}-s)" ${OL('#5c9a4c')}/>
  <g ${OL('#16502a', 1.3)}><circle cx="60" cy="56" r="15" fill="url(#${u}-b)"/><circle cx="92" cy="56" r="15" fill="url(#${u}-b)"/><circle cx="76" cy="40" r="18" fill="url(#${u}-b)"/><circle cx="76" cy="62" r="14" fill="url(#${u}-b)"/></g>
  <g fill="#a8e29a" opacity="0.7"><circle cx="70" cy="34" r="3"/><circle cx="56" cy="50" r="2.5"/><circle cx="88" cy="50" r="2.5"/><circle cx="80" cy="30" r="2"/></g>`;

export const taro: Draw = (u) =>
  disc(u, '#f1ece6', '#e0d6ca') +
  shadow(u, 60, 100, 30) +
  `<defs>${rg(`${u}-t`, ['#c9b29a', '#8d6e57', '#5d4535'], 0.35, 0.3, 0.8)}</defs>
  <path d="M60 22 C50 30 36 44 34 64 C32 86 46 98 60 98 C74 98 88 86 86 64 C84 44 70 30 60 22Z" fill="url(#${u}-t)" ${OL('#4a362a')}/>
  <path d="M40 50 C52 54 68 54 80 50 M36 64 C52 69 68 69 84 64 M38 78 C52 83 68 83 82 78 M46 90 C54 93 66 93 74 90" stroke="#5a4232" stroke-width="2.2" fill="none" opacity="0.8"/>
  <path d="M58 24 C56 16 58 12 62 10 M62 24 C66 16 70 14 74 14" stroke="#8a5a9a" stroke-width="3" fill="none" stroke-linecap="round"/>
  ${shine('M46 44 C50 38 54 34 58 32', 4, 0.5)}`;

export const tofu: Draw = (u) =>
  disc(u, '#f4f1e8', '#e7e0cc') +
  shadow(u, 60, 98, 40) +
  `<defs>${lg(`${u}-t`, ['#fffdf3', '#f6edc9'])}${lg(`${u}-s`, ['#efe2b0', '#d9c78a'])}</defs>
  <path d="M24 48 L58 34 L96 46 L62 62Z" fill="url(#${u}-t)" ${OL('#b8a46a')}/>
  <path d="M24 48 L62 62 L62 92 L24 78Z" fill="url(#${u}-s)" ${OL('#b8a46a')}/>
  <path d="M62 62 L96 46 L96 76 L62 92Z" fill="#e4d39a" ${OL('#b8a46a')}/>
  <g fill="#d6c58c" opacity="0.6"><circle cx="40" cy="64" r="1.3"/><circle cx="50" cy="74" r="1.3"/><circle cx="34" cy="70" r="1.3"/><circle cx="74" cy="70" r="1.3"/><circle cx="86" cy="62" r="1.3"/><circle cx="80" cy="78" r="1.3"/></g>
  ${shine('M34 48 L56 39', 3, 0.8)}`;

export const rice: Draw = (u) =>
  disc(u, '#e6f0fb', '#cddff5') +
  shadow(u, 60, 100, 40) +
  `<defs>${lg(`${u}-b`, ['#4a90d9', '#2563ab', '#1a4a82'])}${rg(`${u}-r`, ['#ffffff', '#f3f1ea', '#dcd6c6'], 0.4, 0.3, 0.8)}</defs>
  <path d="M26 56 C26 36 94 36 94 56Z" fill="url(#${u}-r)" ${OL('#c8c0aa', 1.2)}/>
  <g fill="#fff" stroke="#d8d1bd" stroke-width="0.8"><ellipse cx="44" cy="46" rx="3" ry="1.6" transform="rotate(-20 44 46)"/><ellipse cx="56" cy="42" rx="3" ry="1.6" transform="rotate(10 56 42)"/><ellipse cx="68" cy="44" rx="3" ry="1.6" transform="rotate(-30 68 44)"/><ellipse cx="78" cy="49" rx="3" ry="1.6" transform="rotate(20 78 49)"/><ellipse cx="50" cy="51" rx="3" ry="1.6"/><ellipse cx="64" cy="51" rx="3" ry="1.6" transform="rotate(40 64 51)"/><ellipse cx="38" cy="52" rx="3" ry="1.6"/></g>
  <path d="M22 56 H98 C96 78 82 92 60 92 C38 92 24 78 22 56Z" fill="url(#${u}-b)" ${OL('#123a66')}/>
  <path d="M30 66 H90" stroke="#fff" stroke-width="2.5" opacity="0.8"/><path d="M34 72 H86" stroke="#9cc3ee" stroke-width="1.5" stroke-dasharray="4 4"/>
  <path d="M48 92 H72 V96 H48Z" fill="#1a4a82"/>`;

export const eat: Draw = (u) =>
  rice(u) +
  `<defs>${lg(`${u}-sp`, ['#f5f7fa', '#b8c2cf'], [0, 0, 1, 0])}</defs>
  <path d="M80 50 L100 18" stroke="url(#${u}-sp)" stroke-width="5" stroke-linecap="round"/>
  <ellipse cx="78" cy="54" rx="6" ry="9" transform="rotate(32 78 54)" fill="url(#${u}-sp)" stroke="#8793a3" stroke-width="1.2"/>`;

export const hot: Draw = (u) =>
  disc(u, '#ffe4dc', '#ffc9b8') +
  shadow(u, 60, 100, 40) +
  `<defs>${lg(`${u}-b`, ['#fffaf5', '#f1e4d6'])}${lg(`${u}-s`, ['#f6a24a', '#e0662a'])}</defs>
  <path d="M42 34 C36 26 48 20 42 10 M60 34 C54 26 66 20 60 10 M78 34 C72 26 84 20 78 10" stroke="#9aa5b8" stroke-width="4" fill="none" stroke-linecap="round" opacity="0.8"/>
  <ellipse cx="60" cy="52" rx="38" ry="9" fill="url(#${u}-s)" ${OL('#b2481c', 1.2)}/>
  <g fill="#fff3d6" opacity="0.9"><circle cx="48" cy="51" r="3"/><circle cx="68" cy="53" r="2.4"/><circle cx="58" cy="49" r="1.8"/></g><path d="M74 49 l8 2" stroke="#3c9a46" stroke-width="3" stroke-linecap="round"/>
  <path d="M22 52 C22 78 40 92 60 92 C80 92 98 78 98 52 C96 58 80 62 60 62 C40 62 24 58 22 52Z" fill="url(#${u}-b)" ${OL('#b9a58c')}/>
  <path d="M30 66 C36 78 46 84 56 86" stroke="#fff" stroke-width="3.5" fill="none" opacity="0.9" stroke-linecap="round"/>
  <path d="M50 92 H70 V96 H50Z" fill="#c9b49a"/>`;

export const stickyRice: Draw = (u) =>
  disc(u, '#fbf0d8', '#f3dfb0') +
  shadow(u, 60, 102, 34) +
  `<defs>${lg(`${u}-w`, ['#e3c07e', '#c4923f', '#99692a'])}</defs>
  <path d="M60 30 C66 30 68 22 64 16" stroke="#8a5a26" stroke-width="3" fill="none"/>
  <path d="M30 44 C30 34 90 34 90 44 L86 52 L34 52Z" fill="url(#${u}-w)" ${OL('#7a5020')}/>
  <path d="M32 52 L88 52 L84 96 C84 100 36 100 36 96Z" fill="url(#${u}-w)" ${OL('#7a5020')}/>
  <g stroke="#8a5a26" stroke-width="1.4" opacity="0.75"><path d="M34 60 H86 M35 68 H85 M35 76 H85 M36 84 H84 M36 92 H84"/><path d="M42 52 V98 M52 52 V98 M62 52 V98 M72 52 V98 M80 52 V98" stroke-dasharray="3 5"/></g>
  <path d="M28 98 H92" stroke="#6b451b" stroke-width="4" stroke-linecap="round"/>
  ${shine('M40 58 V88', 3, 0.35)}`;

export const bread: Draw = (u) =>
  disc(u, '#fff1d6', '#ffe0a8') +
  shadow(u, 60, 100, 36) +
  `<defs>${lg(`${u}-c`, ['#e9a35b', '#c27530', '#94521d'])}${rg(`${u}-i`, ['#fff8e6', '#fbe6b8', '#f2d08a'], 0.4, 0.35, 0.8)}</defs>
  <path d="M28 52 C18 46 20 26 38 26 C44 18 76 18 82 26 C100 26 102 46 92 52 L90 96 H30Z" fill="url(#${u}-c)" ${OL('#7a4214')}/>
  <path d="M35 54 C28 48 30 34 42 33 C48 26 72 26 78 33 C90 34 92 48 85 54 L84 90 H36Z" fill="url(#${u}-i)"/>
  <g fill="#e2c07a" opacity="0.6"><circle cx="48" cy="50" r="1.5"/><circle cx="62" cy="44" r="1.5"/><circle cx="72" cy="58" r="1.5"/><circle cx="54" cy="66" r="1.5"/><circle cx="68" cy="76" r="1.5"/><circle cx="46" cy="80" r="1.5"/></g>
  ${shine('M42 38 C48 34 56 32 62 32', 3, 0.7)}`;

export const beef: Draw = (u) =>
  disc(u, '#fde2e2', '#fbc4c4') +
  shadow(u, 60, 98, 40) +
  `<defs>${rg(`${u}-m`, ['#e45b5b', '#b8262f', '#801820'], 0.4, 0.35, 0.8)}</defs>
  <path d="M24 56 C20 36 46 26 66 30 C88 34 102 48 98 66 C94 84 72 94 50 90 C32 86 26 72 24 56Z" fill="#f7e3cf" ${OL('#b98a6a')}/>
  <path d="M30 56 C28 40 48 33 66 36 C84 39 94 50 91 64 C88 79 70 86 52 83 C38 80 32 70 30 56Z" fill="url(#${u}-m)"/>
  <path d="M40 50 C50 54 56 48 64 52 C72 56 78 52 84 56 M38 66 C48 62 56 70 66 66 C74 63 80 70 86 66" stroke="#f3c6c0" stroke-width="2" fill="none" opacity="0.8"/>
  <ellipse cx="70" cy="58" rx="7" ry="5" fill="#f7efe6" stroke="#d9c2ad" stroke-width="1.2"/>
  ${shine('M38 46 C44 40 52 38 58 38', 3.5, 0.55)}`;

export const chicken: Draw = (u) =>
  disc(u, '#ffefd9', '#ffdcab') +
  shadow(u, 60, 100, 36) +
  `<defs>${rg(`${u}-d`, ['#f6c06b', '#d8862b', '#a05617'], 0.35, 0.3, 0.8)}${lg(`${u}-bn`, ['#ffffff', '#e8dccb'])}</defs>
  <path d="M40 74 L26 90" stroke="url(#${u}-bn)" stroke-width="9" stroke-linecap="round"/>
  <circle cx="22" cy="88" r="6" fill="#f7efe4" stroke="#c9b79e" stroke-width="1.4"/><circle cx="28" cy="96" r="6" fill="#f7efe4" stroke="#c9b79e" stroke-width="1.4"/>
  <path d="M40 76 C30 60 40 30 66 24 C90 20 104 40 96 60 C88 80 62 86 40 76Z" fill="url(#${u}-d)" ${OL('#7d3f0e')}/>
  <path d="M54 40 C62 34 72 32 80 34 M50 52 C58 46 70 44 82 46" stroke="#f9d58f" stroke-width="2" fill="none" opacity="0.7"/>
  ${shine('M58 32 C66 28 74 27 80 28', 4, 0.6)}`;

export const fishOil: Draw = (u) =>
  disc(u, '#e2f1fb', '#c4e1f5') +
  shadow(u, 60, 102, 26) +
  `<defs>${lg(`${u}-g`, ['#ffd36b', '#f0a500', '#c27c00'], [0, 0, 1, 0])}${lg(`${u}-c`, ['#ffe9a3', '#f2b829'])}</defs>
  <rect x="50" y="18" width="20" height="10" rx="3" fill="#1d4f91"/>
  <path d="M48 28 H72 V34 C82 38 86 44 86 52 V94 C86 98 82 100 78 100 H42 C38 100 34 98 34 94 V52 C34 44 38 38 48 34Z" fill="url(#${u}-g)" ${OL('#8a5800')}/>
  <rect x="38" y="56" width="44" height="30" rx="4" fill="#fdfcf7" stroke="#d6c9a0" stroke-width="1.2"/>
  <path d="M46 71 C52 63 64 63 70 71 C64 79 52 79 46 71Z M70 71 L77 66 L77 76Z" fill="#3b82c4"/><circle cx="52" cy="70" r="1.3" fill="#fff"/>
  <g fill="url(#${u}-c)" stroke="#c2860b" stroke-width="1"><ellipse cx="96" cy="88" rx="7" ry="4.5" transform="rotate(-25 96 88)"/><ellipse cx="22" cy="92" rx="7" ry="4.5" transform="rotate(20 22 92)"/></g>
  ${shine('M40 46 V90', 3.5, 0.55)}`;

const oilBottle = (
  u: string,
  liquid: [string, string, string],
  cap: string,
  label: string,
  mark: string,
) =>
  shadow(u, 60, 102, 24) +
  `<defs>${lg(`${u}-o`, liquid, [0, 0, 1, 0])}</defs>
  <rect x="52" y="14" width="16" height="10" rx="2.5" fill="${cap}"/>
  <path d="M52 24 H68 V36 C78 40 82 48 82 56 V94 C82 98 78 100 74 100 H46 C42 100 38 98 38 94 V56 C38 48 42 40 52 36Z" fill="url(#${u}-o)" ${OL('#7a5a10')}/>
  <rect x="42" y="58" width="36" height="28" rx="4" fill="${label}" stroke="rgba(0,0,0,0.15)" stroke-width="1"/>${mark}
  ${shine('M44 48 V90', 3.5, 0.6)}`;

export const vegOil: Draw = (u) =>
  disc(u, '#fdf6cf', '#f8e997') +
  oilBottle(
    u,
    ['#fff2a1', '#f3d23c', '#c9a20c'],
    '#2e7d32',
    '#ffffff',
    `<path d="M60 64 C50 70 50 80 60 82 C70 80 70 70 60 64Z" fill="#43a047"/><path d="M60 82 V68" stroke="#1b5e20" stroke-width="1.5"/>`,
  );

export const sesameOil: Draw = (u) =>
  disc(u, '#f6eadc', '#ead2b4') +
  oilBottle(
    u,
    ['#c98a4b', '#8a4b1c', '#5e300f'],
    '#b71c1c',
    '#fff8ec',
    `<g fill="#6d4c2f"><ellipse cx="52" cy="68" rx="2" ry="3.4"/><ellipse cx="60" cy="72" rx="2" ry="3.4"/><ellipse cx="68" cy="68" rx="2" ry="3.4"/><ellipse cx="56" cy="78" rx="2" ry="3.4"/><ellipse cx="64" cy="78" rx="2" ry="3.4"/></g>`,
  );

export const milk: Draw = (u) =>
  disc(u, '#e3f0fb', '#c6def5') +
  shadow(u, 60, 102, 26) +
  `<defs>${lg(`${u}-f`, ['#ffffff', '#e8eef5'], [0, 0, 1, 0])}${lg(`${u}-s`, ['#d7e1ec', '#b6c4d4'])}</defs>
  <path d="M40 34 L60 22 L80 34Z" fill="#e8eef5" ${OL('#8ea0b5')}/>
  <rect x="55" y="12" width="10" height="12" rx="2" fill="#1e88e5"/>
  <path d="M40 34 H80 V100 H40Z" fill="url(#${u}-f)" ${OL('#8ea0b5')}/>
  <path d="M80 34 L88 40 V96 L80 100Z" fill="url(#${u}-s)" ${OL('#8ea0b5')}/>
  <path d="M40 60 H80 V88 H40Z" fill="#2f7fd8"/>
  <path d="M40 74 C48 68 54 80 62 74 C70 68 74 80 80 74 V88 H40Z" fill="#7fb6ef"/>
  <path d="M46 52 C49 46 53 46 56 52 C53 58 49 58 46 52Z" fill="#2f7fd8"/>
  ${shine('M45 38 V56', 3, 0.7)}`;

export const juice: Draw = (u) =>
  disc(u, '#ffe8cc', '#ffd29e') +
  shadow(u, 56, 102, 26) +
  `<defs>${lg(`${u}-j`, ['#ffc04d', '#fb8c00', '#ef6c00'])}${rg(`${u}-o`, ['#ffd38a', '#fb8c00', '#e65100'], 0.5, 0.5, 0.6)}</defs>
  <path d="M64 22 L72 8" stroke="#e53935" stroke-width="5" stroke-linecap="round"/><path d="M64 22 L60 60" stroke="#e53935" stroke-width="5"/>
  <path d="M34 30 H82 L76 98 C76 100 74 102 72 102 H44 C42 102 40 100 40 98Z" fill="rgba(220,236,250,0.55)" ${OL('#90a4b8')}/>
  <path d="M37 44 H79 L75 96 C75 98 73 99 71 99 H45 C43 99 41 98 41 96Z" fill="url(#${u}-j)"/>
  <circle cx="82" cy="32" r="14" fill="url(#${u}-o)" ${OL('#c25400', 1.2)}/><circle cx="82" cy="32" r="10" fill="#ffcc80"/>
  <path d="M82 22 V42 M72 32 H92 M75 25 L89 39 M89 25 L75 39" stroke="#fb8c00" stroke-width="1.4"/>
  ${shine('M44 50 L47 92', 4, 0.6)}`;

export const drink: Draw = (u) =>
  disc(u, '#e2f1fb', '#c4e1f5') +
  shadow(u, 60, 102, 26) +
  `<defs>${lg(`${u}-w`, ['#a9dcff', '#4aa8f0', '#2a86d6'])}</defs>
  <path d="M66 26 L78 6" stroke="#29b6f6" stroke-width="5" stroke-linecap="round"/><path d="M66 26 L60 70" stroke="#29b6f6" stroke-width="5"/>
  <path d="M36 28 H84 L78 98 C78 100 76 102 74 102 H46 C44 102 42 100 42 98Z" fill="rgba(220,236,250,0.6)" ${OL('#90a4b8')}/>
  <path d="M39 50 H81 L77 96 C77 98 75 99 73 99 H47 C45 99 43 98 43 96Z" fill="url(#${u}-w)"/>
  <g fill="#e3f4ff" opacity="0.9"><circle cx="54" cy="70" r="2"/><circle cx="68" cy="84" r="1.6"/><circle cx="62" cy="62" r="1.3"/></g>
  ${shine('M46 54 L49 92', 4, 0.75)}`;

export const cola: Draw = (u) =>
  disc(u, '#fde2e2', '#fbc4c4') +
  shadow(u, 60, 104, 24) +
  `<defs>${lg(`${u}-c`, ['#9a1a1a', '#e53935', '#ff6f60', '#e53935', '#9a1a1a'], [0, 0, 1, 0])}${lg(`${u}-t`, ['#f2f4f7', '#aab3bf', '#f2f4f7'], [0, 0, 1, 0])}</defs>
  <path d="M40 22 H80 L84 30 V92 L80 100 H40 L36 92 V30Z" fill="url(#${u}-c)" ${OL('#7a1010')}/>
  <path d="M40 22 H80 L84 30 H36Z" fill="url(#${u}-t)" ${OL('#7a8696', 1.2)}/><path d="M36 92 H84 L80 100 H40Z" fill="url(#${u}-t)" ${OL('#7a8696', 1.2)}/>
  <ellipse cx="60" cy="25" rx="8" ry="2" fill="#8a95a5"/>
  <rect x="36" y="52" width="48" height="20" fill="#fff" opacity="0.92"/>
  <g fill="#e53935"><circle cx="48" cy="62" r="3"/><circle cx="58" cy="58" r="2"/><circle cx="66" cy="65" r="3.5"/><circle cx="74" cy="58" r="2"/></g>
  ${shine('M44 36 V86', 4, 0.5)}`;

export const candy: Draw = (u) =>
  disc(u, '#fde4f1', '#f9c6e1') +
  shadow(u, 60, 96, 40) +
  `<defs>${rg(`${u}-c`, ['#ffb3d1', '#ec407a', '#ad1457'], 0.35, 0.3, 0.8)}${lg(`${u}-w`, ['#ffd1e3', '#f06292'])}</defs>
  <path d="M38 60 L14 42 L20 60 L14 78Z" fill="url(#${u}-w)" ${OL('#ad1457', 1.3)}/>
  <path d="M82 60 L106 42 L100 60 L106 78Z" fill="url(#${u}-w)" ${OL('#ad1457', 1.3)}/>
  <circle cx="60" cy="60" r="24" fill="url(#${u}-c)" ${OL('#880e4f')}/>
  <path d="M44 48 C54 56 66 52 74 44 M40 62 C52 72 68 70 80 60 M46 76 C56 82 66 80 74 74" stroke="#fff" stroke-width="4" fill="none" opacity="0.85" stroke-linecap="round"/>
  ${shine('M46 46 C49 42 53 40 57 39', 3, 0.8)}`;

export const snack: Draw = (u) =>
  disc(u, '#fff1c7', '#ffe08a') +
  shadow(u, 60, 104, 30) +
  `<defs>${lg(`${u}-b`, ['#ffcf3d', '#f9a825', '#e65100'], [0, 0, 1, 0])}${rg(`${u}-ch`, ['#ffe9a8', '#f2c14e', '#d99a1e'])}</defs>
  <path d="M34 22 L86 22 L84 30 C88 50 88 76 84 94 L86 102 L34 102 L36 94 C32 76 32 50 36 30Z" fill="url(#${u}-b)" ${OL('#a65a00')}/>
  <path d="M34 22 L38 26 L42 22 L46 26 L50 22 L54 26 L58 22 L62 26 L66 22 L70 26 L74 22 L78 26 L82 22 L86 22" fill="none" stroke="#a65a00" stroke-width="1.5"/>
  <circle cx="60" cy="64" r="18" fill="#fff8e1" stroke="#e0a100" stroke-width="1.5"/>
  <path d="M48 58 C52 50 66 50 72 58 C74 66 66 76 58 74 C50 72 46 66 48 58Z" fill="url(#${u}-ch)" stroke="#c07f10" stroke-width="1"/>
  <g fill="#b86f0d"><circle cx="56" cy="60" r="1.2"/><circle cx="64" cy="64" r="1.2"/><circle cx="58" cy="68" r="1.2"/></g>
  ${shine('M40 32 C38 52 38 74 40 90', 3.5, 0.5)}`;

export const hamburger: Draw = (u) =>
  disc(u, '#ffefd9', '#ffdcab') +
  shadow(u, 60, 100, 40) +
  `<defs>${rg(`${u}-t`, ['#f8c27a', '#dd8b35', '#a85a1a'], 0.4, 0.25, 0.85)}${lg(`${u}-p`, ['#7a4426', '#4a2512'])}${lg(`${u}-bb`, ['#e9a35b', '#b86a26'])}</defs>
  <path d="M22 54 C22 26 98 26 98 54Z" fill="url(#${u}-t)" ${OL('#874314')}/>
  <g fill="#fff6dc"><ellipse cx="44" cy="40" rx="2.4" ry="1.3"/><ellipse cx="58" cy="34" rx="2.4" ry="1.3"/><ellipse cx="72" cy="40" rx="2.4" ry="1.3"/><ellipse cx="64" cy="46" rx="2.4" ry="1.3"/><ellipse cx="50" cy="48" rx="2.4" ry="1.3"/></g>
  <path d="M18 56 C26 62 34 54 42 60 C50 64 56 56 64 62 C72 66 80 56 88 62 C94 64 100 58 102 56 L100 60 H20Z" fill="#5cb85c" ${OL('#2e7d32', 1.2)}/>
  <path d="M24 62 L96 62 L90 70 L66 68 L56 74 L50 68 L28 70Z" fill="#ffc928" ${OL('#d39e00', 1)}/>
  <rect x="20" y="66" width="80" height="12" rx="6" fill="url(#${u}-p)"/>
  <path d="M30 70 H90" stroke="#8d5a3b" stroke-width="1.4" stroke-dasharray="5 4"/>
  <path d="M22 80 H98 C98 92 90 96 80 96 H40 C30 96 22 92 22 80Z" fill="url(#${u}-bb)" ${OL('#874314')}/>
  ${shine('M34 44 C40 36 50 32 58 31', 4, 0.6)}`;

export const hotdog: Draw = (u) =>
  disc(u, '#ffefd9', '#ffdcab') +
  shadow(u, 60, 96, 44) +
  `<defs>${lg(`${u}-b`, ['#f2b96a', '#cf8135'])}${lg(`${u}-s`, ['#e06b4f', '#b23a24'])}</defs>
  <rect x="14" y="54" width="92" height="20" rx="10" fill="url(#${u}-s)" ${OL('#7d2414')}/>
  <path d="M20 60 C30 52 40 68 50 60 C60 52 70 68 80 60 C88 54 96 62 100 60" stroke="#ffd600" stroke-width="3.5" fill="none" stroke-linecap="round"/>
  <path d="M20 66 C20 86 100 86 100 66 C96 74 24 74 20 66Z" fill="url(#${u}-b)" ${OL('#8c4d16')}/>
  <path d="M22 60 C22 44 98 44 98 60 C90 54 30 54 22 60Z" fill="#f6c983" ${OL('#8c4d16')}/>
  ${shine('M30 52 C44 47 60 46 74 47', 3, 0.7)}`;

export const fastfood: Draw = (u) =>
  disc(u, '#fde2e2', '#fbc4c4') +
  shadow(u, 60, 104, 30) +
  `<defs>${lg(`${u}-f`, ['#ffe58a', '#f4b400'], [0, 0, 1, 0])}${lg(`${u}-b`, ['#ef5350', '#c62828'])}</defs>
  <g fill="url(#${u}-f)" stroke="#c99000" stroke-width="1.2"><rect x="36" y="22" width="8" height="40" rx="2" transform="rotate(-8 40 42)"/><rect x="46" y="16" width="8" height="46" rx="2"/><rect x="56" y="20" width="8" height="42" rx="2" transform="rotate(4 60 41)"/><rect x="66" y="16" width="8" height="46" rx="2" transform="rotate(8 70 39)"/><rect x="76" y="24" width="8" height="38" rx="2" transform="rotate(12 80 43)"/></g>
  <path d="M30 50 C44 58 76 58 90 50 L82 102 H38Z" fill="url(#${u}-b)" ${OL('#8e1418')}/>
  <path d="M44 66 L76 66 M46 80 L74 80" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity="0.85"/>
  ${shine('M40 62 L44 96', 3.5, 0.45)}`;
