// ---- The Dyatlov Pass incident (1959) · all drawn by code (no photos or portraits of real people; schematic slope and map, not to scale)
const SNOW = '#d6e6ef', SNOW2 = '#a9c3d2', ROCK = '#3b5568', PINE = '#2f6b4f', PINE2 = '#1f4a37', CANV = '#c9a46a', CANV2 = '#8a6a3a';
Object.assign(I, {
  mtn: (w = 600) => `<svg width="${w}" height="${w * .5}" viewBox="0 0 600 300"><path d="M0 300 L150 110 L230 190 L340 40 L470 170 L520 130 L600 210 V300Z" fill="#1c3a4f" stroke="#e6f1f6" stroke-width="5"/><path d="M150 110 L185 152 L165 160 L140 150 L120 148Z M340 40 L392 104 L366 96 L344 112 L318 92 L300 92Z M520 130 L545 162 L528 158 L506 146Z" fill="${SNOW}"/></svg>`,
  tentD: (w = 420, cut = false, buried = false) => `<svg width="${w}" height="${w * .5}" viewBox="0 0 420 210"><path d="M20 180 L95 40 H325 L400 180 Z" fill="${CANV}" stroke="#e6f1f6" stroke-width="5"/><path d="M95 40 L120 180 M325 40 L300 180" stroke="${CANV2}" stroke-width="4"/><line x1="95" y1="40" x2="325" y2="40" stroke="${CANV2}" stroke-width="6"/>${cut ? `<path d="M170 70 L185 110 L172 140 L190 170" fill="none" stroke="#06131f" stroke-width="9" stroke-linecap="round"/><path d="M170 70 L185 110 L172 140 L190 170" fill="none" stroke="#ff3b47" stroke-width="4" stroke-linecap="round"/>` : ''}${buried ? `<path d="M0 210 V150 Q60 120 120 140 Q200 100 270 132 Q340 110 420 140 V210Z" fill="${SNOW}"/>` : ''}<rect x="0" y="180" width="420" height="30" fill="${SNOW}"/></svg>`,
  pine: (w = 260) => `<svg width="${w}" height="${w * 1.5}" viewBox="0 0 260 390"><rect x="116" y="300" width="28" height="80" fill="#6d4628"/>${[0, 1, 2, 3].map(i => `<path d="M130 ${10 + i * 70} L${40 - i * 10} ${130 + i * 70} H${220 + i * 10} Z" fill="${i % 2 ? PINE2 : PINE}" stroke="#e6f1f6" stroke-width="3"/>`).join('')}<path d="M130 10 L104 56 Q130 48 156 56 Z" fill="${SNOW}"/></svg>`,
  fire: (w = 140) => `<svg width="${w}" height="${w}" viewBox="0 0 140 140"><path d="M70 10 Q118 66 110 100 A40 40 0 0 1 30 100 Q26 74 52 52 Q54 84 70 86 Q62 46 70 10Z" fill="#ff6b3d"/><path d="M70 72 Q94 102 86 118 A18 18 0 0 1 54 114 Q56 96 70 72Z" fill="#ffd36b"/><path d="M20 128 L120 112 M20 112 L120 130" stroke="#6d4628" stroke-width="10" stroke-linecap="round"/></svg>`,
  skis: (w = 300) => `<svg width="${w}" height="${w * .3}" viewBox="0 0 300 90"><path d="M10 30 H260 Q290 30 292 12" fill="none" stroke="#c98a4b" stroke-width="12" stroke-linecap="round"/><path d="M10 64 H260 Q290 64 292 46" fill="none" stroke="#c98a4b" stroke-width="12" stroke-linecap="round"/><rect x="120" y="20" width="40" height="54" rx="6" fill="#5d7486"/></svg>`,
  thermo: (h = 420) => `<svg width="${h * .32}" height="${h}" viewBox="0 0 134 420"><rect x="47" y="10" width="40" height="330" rx="20" fill="#132a3b" stroke="#e6f1f6" stroke-width="6"/><rect id="THERMO" x="57" y="40" width="20" height="300" fill="#7fd6ff" style="transform-box:fill-box;transform-origin:50% 100%"/><circle cx="67" cy="370" r="44" fill="#7fd6ff" stroke="#e6f1f6" stroke-width="6"/>${[0, 1, 2, 3, 4, 5].map(i => `<line x1="92" y1="${60 + i * 50}" x2="118" y2="${60 + i * 50}" stroke="#9dbccd" stroke-width="5"/>`).join('')}</svg>`,
  train: (w = 340) => `<svg width="${w}" height="${w * .45}" viewBox="0 0 340 153"><rect x="20" y="30" width="200" height="90" rx="12" fill="#1b4a72" stroke="#e6f1f6" stroke-width="5"/><rect x="230" y="50" width="90" height="70" rx="10" fill="#132a3b" stroke="#e6f1f6" stroke-width="5"/>${[0, 1, 2, 3].map(i => `<rect x="${36 + i * 46}" y="46" width="32" height="30" rx="4" fill="#ffd36b"/>`).join('')}${[50, 110, 170, 260, 300].map(x => `<circle cx="${x}" cy="128" r="16" fill="#06131f" stroke="#9dbccd" stroke-width="5"/>`).join('')}<line x1="0" y1="146" x2="340" y2="146" stroke="#9dbccd" stroke-width="5"/></svg>`,
  fig: (w = 70, col = '#7fd6ff') => `<svg width="${w}" height="${w * 2}" viewBox="0 0 70 140"><circle cx="35" cy="22" r="16" fill="${col}"/><path d="M14 132 V66 Q14 44 35 44 Q56 44 56 66 V132 H42 V92 H28 V132Z" fill="${col}"/></svg>`,
  telegram: (w = 260) => `<svg width="${w}" height="${w * .75}" viewBox="0 0 260 195"><rect x="10" y="10" width="240" height="175" rx="6" fill="#e8e1cf"/><rect x="26" y="26" width="208" height="30" fill="#1d1a16"/><text x="130" y="49" text-anchor="middle" font-family="DejaVu Sans Mono" font-size="20" fill="#e8e1cf" letter-spacing="4">TELEGRAM</text>${[0, 1, 2, 3].map(i => `<rect x="30" y="${74 + i * 26}" width="${200 - i * 30}" height="10" fill="#9a907d"/>`).join('')}</svg>`,
  camera: (w = 220) => `<svg width="${w}" height="${w * .7}" viewBox="0 0 220 154"><rect x="10" y="34" width="200" height="110" rx="12" fill="#2b2f33" stroke="#e6f1f6" stroke-width="5"/><rect x="30" y="18" width="50" height="20" rx="4" fill="#5d7486"/><circle cx="110" cy="90" r="40" fill="#132a3b" stroke="#c9d6de" stroke-width="8"/><circle cx="110" cy="90" r="18" fill="#7fd6ff" opacity=".6"/><circle cx="182" cy="56" r="8" fill="#ff6b3d"/></svg>`,
  rad: (w = 220) => `<svg width="${w}" height="${w}" viewBox="0 0 220 220"><circle cx="110" cy="110" r="100" fill="#ffcf3d" stroke="#e6f1f6" stroke-width="6"/>${[0, 120, 240].map(a => `<path d="M110 110 L${110 + 84 * Math.cos((a - 90 - 30) * Math.PI / 180)} ${110 + 84 * Math.sin((a - 90 - 30) * Math.PI / 180)} A84 84 0 0 1 ${110 + 84 * Math.cos((a - 90 + 30) * Math.PI / 180)} ${110 + 84 * Math.sin((a - 90 + 30) * Math.PI / 180)} Z" fill="#1d1a16"/>`).join('')}<circle cx="110" cy="110" r="26" fill="#ffcf3d"/><circle cx="110" cy="110" r="16" fill="#1d1a16"/></svg>`,
  lantern: (w = 140) => `<svg width="${w}" height="${w * 1.5}" viewBox="0 0 140 210"><path d="M40 20 Q70 0 100 20" fill="none" stroke="#9dbccd" stroke-width="6"/><rect x="34" y="24" width="72" height="20" rx="4" fill="#5d7486"/><rect x="40" y="44" width="60" height="110" rx="8" fill="rgba(255,211,107,.25)" stroke="#e6f1f6" stroke-width="5"/><ellipse cx="70" cy="100" rx="18" ry="26" fill="#ffd36b"/><rect x="28" y="154" width="84" height="40" rx="6" fill="#5d7486"/></svg>`,
  flake: (w = 120) => `<svg width="${w}" height="${w}" viewBox="0 0 120 120">${[0, 60, 120].map(a => `<g transform="rotate(${a} 60 60)"><line x1="60" y1="8" x2="60" y2="112" stroke="#e6f1f6" stroke-width="7" stroke-linecap="round"/><path d="M48 20 L60 32 L72 20 M48 100 L60 88 L72 100" fill="none" stroke="#e6f1f6" stroke-width="6" stroke-linecap="round"/></g>`).join('')}</svg>`,
  slabI: (w = 340) => `<svg width="${w}" height="${w * .45}" viewBox="0 0 340 153"><path d="M10 40 L300 10 L330 110 L40 143 Z" fill="${SNOW}" stroke="#e6f1f6" stroke-width="5"/><path d="M10 40 L40 143" stroke="${SNOW2}" stroke-width="6"/><path d="M60 60 L120 54 M150 50 L230 42" stroke="${SNOW2}" stroke-width="4"/></svg>`,
  jacket: (w = 200) => `<svg width="${w}" height="${w}" viewBox="0 0 200 200"><path d="M70 20 L100 40 L130 20 L180 50 L170 110 L150 104 V186 H50 V104 L30 110 L20 50 Z" fill="#1b4a72" stroke="#e6f1f6" stroke-width="5"/><line x1="100" y1="40" x2="100" y2="186" stroke="#e6f1f6" stroke-width="4"/></svg>`,
  boot: (w = 160) => `<svg width="${w}" height="${w}" viewBox="0 0 160 160"><path d="M40 10 H90 V100 L140 110 Q154 114 150 140 H20 V110 Q30 100 40 96Z" fill="#5a3a22" stroke="#e6f1f6" stroke-width="5"/><rect x="18" y="138" width="134" height="14" fill="#2b1c10"/></svg>`,
  sock: (w = 140) => `<svg width="${w}" height="${w}" viewBox="0 0 140 140"><path d="M40 8 H86 V82 L120 96 Q136 104 128 124 Q120 136 100 130 L44 112 Q34 108 36 96Z" fill="#9dbccd" stroke="#e6f1f6" stroke-width="5"/><path d="M40 26 H86 M40 40 H86" stroke="#5d7486" stroke-width="6"/></svg>`,
  foot: (w = 120) => `<svg width="${w}" height="${w}" viewBox="0 0 120 120"><ellipse cx="60" cy="74" rx="26" ry="38" fill="none" stroke="#e6f1f6" stroke-width="6"/>${[0, 1, 2, 3, 4].map(i => `<circle cx="${36 + i * 12}" cy="${26 - Math.abs(i - 1.5) * 3}" r="${7 - i * .7}" fill="#e6f1f6"/>`).join('')}</svg>`,
  journal: (w = 180) => `<svg width="${w}" height="${w * 1.3}" viewBox="0 0 180 234"><rect x="10" y="10" width="160" height="214" rx="6" fill="#e8e1cf"/><rect x="24" y="26" width="132" height="44" fill="#1b4a72"/>${[0, 1, 2, 3, 4, 5].map(i => `<rect x="24" y="${90 + i * 22}" width="${130 - (i % 3) * 20}" height="9" fill="#9a907d"/>`).join('')}</svg>`,
  lab: (w = 200) => `<svg width="${w}" height="${w * .8}" viewBox="0 0 200 160"><rect x="10" y="14" width="180" height="112" rx="10" fill="#132a3b" stroke="#e6f1f6" stroke-width="5"/><path d="M24 104 L70 50 L100 80 L130 40 L176 104Z" fill="${SNOW}"/><path d="M100 80 L118 96" stroke="#ff6b3d" stroke-width="6"/><rect x="70" y="128" width="60" height="20" fill="#5d7486"/></svg>`,
  sign: (w = 300, txt = 'DYATLOV PASS') => `<svg width="${w}" height="${w * .6}" viewBox="0 0 300 180"><rect x="140" y="80" width="20" height="100" fill="#6d4628"/><rect x="10" y="14" width="280" height="80" rx="8" fill="#1b4a72" stroke="#e6f1f6" stroke-width="5"/><text x="150" y="68" text-anchor="middle" font-family="Anton" font-size="38" fill="#e6f1f6" letter-spacing="2">${txt}</text></svg>`,
  crack: (w = 240) => `<svg width="${w}" height="${w}" viewBox="0 0 240 240"><path d="M120 10 L100 70 L140 110 L96 160 L130 230" fill="none" stroke="#ff3b47" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  qm: (w = 160) => `<svg width="${w}" height="${w}" viewBox="0 0 160 160"><circle cx="80" cy="80" r="70" fill="#132a3b" stroke="#ff6b3d" stroke-width="7"/><text x="80" y="114" text-anchor="middle" font-family="Anton" font-size="96" fill="#ff6b3d">?</text></svg>`,
});
const GY = x => 120 + 440 * x / 1100;   // ground line of the schematic slope
// schematic slope cross-section (viewBox 1100x620, not to scale). parts: p pile, s slab, c crack, w wind, h hidden terrain, a angle, k skis, f0..f23 prints, m0..m2 markers, tr tree, fi fire
const SLOPE = (id, x, y, sc = 1, o = {}) => {
  const fp = [...Array(24)].map((_, k) => { const fx = 530 + k * 17.5, fy = GY(fx) - 10 - (k % 2) * 9; return `<ellipse id="${id}f${k}" cx="${fx}" cy="${fy}" rx="7" ry="4" fill="#ff6b3d" opacity="0" transform="rotate(22 ${fx} ${fy})"/>`; }).join('');
  const mk = [880, 800, 720].map((mx, k) => `<g id="${id}m${k}" opacity="0"><line x1="${mx}" y1="${GY(mx) - 70}" x2="${mx}" y2="${GY(mx) - 6}" stroke="#ff6b3d" stroke-width="5"/><circle cx="${mx}" cy="${GY(mx) - 74}" r="16" fill="#ff6b3d"/><text x="${mx}" y="${GY(mx) - 66}" text-anchor="middle" font-family="Anton" font-size="22" fill="#06131f">${k + 1}</text></g>`).join('');
  return `<div class="abs" id="${id}" style="left:${x}px;top:${y}px"><svg width="${1100 * sc}" height="${620 * sc}" viewBox="0 0 1100 620" style="overflow:visible">
<path d="M0 120 L380 272 L380 300 L520 300 L520 328 L1100 560 L1100 620 L0 620 Z" fill="${SNOW}" stroke="#e6f1f6" stroke-width="4"/>
<path d="M0 150 L380 300" stroke="${SNOW2}" stroke-width="3" opacity=".6"/>
<path id="${id}h" d="M40 190 L230 258 L300 300 L380 330" fill="none" stroke="#ff6b3d" stroke-width="6" stroke-dasharray="14 10" opacity="0"/>
<path id="${id}p" d="M150 180 Q290 150 378 262 L380 272 Z" fill="#f2f8fb" opacity="0" style="transform-box:fill-box;transform-origin:100% 100%"/>
<path id="${id}s" d="M180 154 L360 226 L370 262 L190 192 Z" fill="#f2f8fb" stroke="#ff6b3d" stroke-width="4" opacity="0"/>
<line id="${id}c" x1="178" y1="146" x2="190" y2="196" stroke="#ff3b47" stroke-width="7" stroke-linecap="round" opacity="0"/>
<line id="${id}k" x1="396" y1="296" x2="504" y2="296" stroke="#c98a4b" stroke-width="6" opacity="0"/>
<path id="${id}t" d="M396 300 L428 254 H472 L504 300 Z" fill="${CANV}" stroke="#e6f1f6" stroke-width="4"/>
<g id="${id}a" opacity="0"><path d="M160 186 L300 186" stroke="#9dbccd" stroke-width="3" stroke-dasharray="8 6"/><path d="M260 186 A100 100 0 0 1 252 154" fill="none" stroke="#ff6b3d" stroke-width="5"/><text id="${id}an" x="190" y="174" font-family="Anton" font-size="40" fill="#ff6b3d"></text></g>
<g id="${id}w" opacity="0">${[0, 1, 2].map(k => `<g transform="translate(${30 + k * 90} ${40 + k * 40}) rotate(22)"><line x1="0" y1="0" x2="120" y2="0" stroke="#7fd6ff" stroke-width="6" stroke-linecap="round"/><path d="M104 -12 L124 0 L104 12" fill="none" stroke="#7fd6ff" stroke-width="6" stroke-linecap="round"/></g>`).join('')}</g>
<g id="${id}tr" transform="translate(${o.treeX || 940} ${GY(o.treeX || 940) - 160})"><rect x="46" y="120" width="16" height="46" fill="#6d4628"/>${[0, 1, 2].map(i => `<path d="M54 ${i * 40} L${8 - i * 6} ${60 + i * 40} H${100 + i * 6} Z" fill="${i % 2 ? PINE2 : PINE}" stroke="#e6f1f6" stroke-width="2"/>`).join('')}</g>
<g id="${id}fi" opacity="0" transform="translate(${(o.treeX || 940) + 104} ${GY((o.treeX || 940) + 104) - 34})"><path d="M14 0 Q30 18 26 28 A13 13 0 0 1 2 28 Q0 18 9 10 Q10 20 14 20 Q11 10 14 0Z" fill="#ff6b3d"/></g>
${fp}${mk}</svg></div>`;
};
function prints(id, t, a, b, n = 24) { for (let k = 0; k < 24; k++) { const at = a + (b - a) * k / 24; $(id + 'f' + k).setAttribute('opacity', k < n && t >= at ? 1 : 0); } }
function attrO(id, v) { $(id).setAttribute('opacity', v); }
// schematic map of the northern Urals (not to scale)
const UMAP = (id, x, y) => `<div class="abs" id="${id}" style="left:${x}px;top:${y}px"><svg width="760" height="800" viewBox="0 0 760 800"><rect width="760" height="800" rx="22" fill="#0a2233" stroke="#1b3447" stroke-width="3"/>
<path d="M300 40 L360 140 L330 240 L380 330 L350 430 L400 520 L370 620 L420 760" fill="none" stroke="#2d5a78" stroke-width="40" stroke-linecap="round" opacity=".6"/>
<path d="M300 40 L360 140 L330 240 L380 330 L350 430 L400 520 L370 620 L420 760" fill="none" stroke="#5d7486" stroke-width="4" stroke-dasharray="6 10"/>
<path id="${id}r1" d="M560 740 L600 520 L540 430" fill="none" stroke="#9dbccd" stroke-width="7" stroke-dasharray="1 1" pathLength="1" stroke-dashoffset="1"/>
<path id="${id}r2" d="M540 430 Q470 330 400 220" fill="none" stroke="#ff6b3d" stroke-width="9" stroke-linecap="round" stroke-dasharray="1 1" pathLength="1" stroke-dashoffset="1"/>
<path id="${id}r3" d="M400 220 Q390 160 420 110" fill="none" stroke="#ff6b3d" stroke-width="7" stroke-dasharray="0.04 0.04" opacity=".8"/>
<circle cx="560" cy="740" r="12" fill="#e6f1f6"/><text x="420" y="728" class="city" font-size="26">SVERDLOVSK</text>
<circle cx="540" cy="430" r="10" fill="#e6f1f6"/><text x="560" y="438" class="city" font-size="26">VIZHAI</text>
<circle id="${id}kx" cx="400" cy="220" r="14" fill="#ff3b47"/><text x="150" y="228" class="city" font-size="26" fill="#ff3b47">KHOLAT SYAKHL</text>
<path d="M420 110 L440 80 L460 110Z" fill="${SNOW}"/><text x="470" y="104" class="city" font-size="26">OTORTEN</text>
<text x="40" y="770" class="city" font-size="20" fill="#9dbccd">SCHEMATIC · NOT TO SCALE</text></svg></div>`;
const FIGS = (id, x, y, n, w = 70, cols = []) => `<div class="abs" id="${id}" style="left:${x}px;top:${y}px;display:flex;gap:${Math.round(w * .35)}px">${[...Array(n)].map((_, i) => `<div id="${id}${i}">${I.fig(w, cols[i] || '#7fd6ff')}</div>`).join('')}</div>`;
const NOTE = (id, x, y, txt, col = '#9dbccd', fs = 30) => MO(id, x, y, fs, txt, `color:${col};letter-spacing:3px`);

// 0 cold open: the cut tent, on screen from frame 0
scene(ICO('x0_a', 60, 300, I.tentD(780, true, false)) + CH('x0_b', 900, 150, '// Northern Urals · February 1959') + TX('x0_c', 900, 210, 140, 'Cut open') + TX('x0_d', 900, 360, 140, OR('from the inside')) +
  ROW('x0_e', '9 hikers walk out', 900, 560, false, 60) + ROW('x0_f', 'About -25°C (-13°F)', 900, 680, false, 60) + ROW('x0_g', 'Most without boots', 900, 800, true, 60) + ST('x0_h', 1500, 900, 'Why?', 90) + CAP('x0_i', 90, 1000, 'DYATLOV PASS · RECONSTRUCTION, DRAWN BY CODE'),
  (t, w, s) => { ['x0_b', 'x0_c', 'x0_d', 'x0_i'].forEach(i => { $(i).style.opacity = 1; $(i).style.transform = ''; }); $('x0_a').style.opacity = 1; $('x0_a').style.transform = `scale(${1 + t * .006})`; rgb('x0_d', t < .5 ? 8 : 0);
    shake('x0_c', t, w('cut') - .05, .4, 8); sfx('x0_c', { t: w('cut'), fx: 'thump' }); tk('x0_e', t, w('walk')); tk('x0_f', t, w('minus')); tk('x0_g', t, w('boots'), true); stp('x0_h', t, w('why'), -7); });
// 1 the theories vs the official answer
scene(CHIPR('x1_a', 70, 170, 'Yetis', '#e6f1f6', 64) + CHIPR('x1_b', 380, 170, 'Secret weapons', '#e6f1f6', 64) + CHIPR('x1_c', 1000, 170, 'The KGB', '#e6f1f6', 64) +
  DOC('x1_d', 70, 360, 780, 380, 'PROSECUTOR · RUSSIA', '2020', [['ANSWER', 'x1_d1'], ['STATUS', 'x1_d2']]) + TILE('x1_e', 960, 360, 880, 380, `<div style="display:flex;gap:40px;align-items:center">${I.lab(200)}${I.film(200)}</div>`, 'Switzerland · 2021', 'TESTED WITH MOVIE ANIMATION CODE') +
  TX('x1_f', 70, 820, 96, 'Almost ' + OR('too ordinary')) + TX('x1_g', 820, 820, 96, 'to believe.'),
  (t, w, s) => { pop('x1_a', t, w('yetis') - .2, .3, 30); pop('x1_b', t, w('secret') - .2, .3, 30); pop('x1_c', t, w('kgb') - .2, .3, 30); dim(['x1_a', 'x1_b', 'x1_c'], t, w('in 2020') - .2, .3);
    pop('x1_d', t, w('in 2020') - .4, .35, 40); ty('x1_d1', t, w('official'), w('official') + .7, 'OFFICIAL'); ty('x1_d2', t, w('answer'), w('answer') + .6, 'ON RECORD'); pop('x1_e', t, w('switzerland') - .4, .35, 40); glt('x1_f', t, w('ordinary') - .5); glt('x1_g', t, w('believe') - .3); });
// 2 title card
scene(CH('x2_a', 70, 170, '// Case file · 1959') + TX('x2_b', 70, 220, 170, 'Dyatlov') + TX('x2_c', 70, 400, 170, OR('Pass')) + CAP('x2_d', 76, 1000, 'ILLUSTRATIONS DRAWN BY CODE · NO PHOTOS OF REAL PEOPLE') +
  ROW('x2_e', 'What the searchers found', 960, 560, false, 54) + ROW('x2_f', 'The theories', 960, 670, false, 54) + ROW('x2_g', 'The newest science', 960, 780, false, 54) + ROW('x2_h', 'What it cannot explain', 960, 890, false, 54) + ICO('x2_i', 1180, 150, I.mtn(640)),
  (t, w, s) => { pop('x2_a', t, s + .02); glt('x2_b', t, s + .05); glt('x2_c', t, w('pass') - .3); rgb('x2_c', t - w('pass') < .5 && t > w('pass') ? 8 : 0); pop('x2_d', t, w('incident'), .3, 20); pop('x2_i', t, s + .1, .5, 30);
    tk('x2_e', t, w('search') + .1); tk('x2_f', t, w('theories')); tk('x2_g', t, w('newest') + .2); tk('x2_h', t, w('cannot')); });
// 3 January 23, the train, the leader
scene(CLK('x3_a', 70, 170) + ICO('x3_b', 1300, 160, I.train(420)) + LBL('x3_c', 70, 370, 'SVERDLOVSK, USSR · TODAY YEKATERINBURG', 32) +
  TILE('x3_d', 70, 470, 820, 460, I.person(220), 'Igor Dyatlov, 23', 'LEADER · ENGINEERING STUDENT') + TILE('x3_e', 960, 470, 880, 460, I.skis(380), 'Ural Polytechnic', 'STUDENTS AND GRADUATES · EXPERIENCED SKIERS'),
  (t, w, s) => { pop('x3_a', t, s + .02); ty('x3_at', t, s + .05, s + .9, 'JAN 23 1959'); slideX('x3_b', t, w('train') - .4, .6, 300); pop('x3_c', t, w('sverdlovsk') - .3, .3, 20); pop('x3_e', t, w('polytechnic') - .4, .35, 40); pop('x3_d', t, w('dyatlov') - .4, .35, 40); });
// 4 the group and the goal
scene(FIGS('x4_a', 70, 170, 10, 80, ['#7fd6ff', '#7fd6ff', '#7fd6ff', '#7fd6ff', '#7fd6ff', '#7fd6ff', '#7fd6ff', '#7fd6ff', '#ff6b3d', '#ff6b3d']) + PL('x4_b', 1180, 170, 330, 220, '8 MEN', '8', '#7fd6ff', 110) + PL('x4_c', 1540, 170, 310, 220, '2 WOMEN', '2', '#ff6b3d', 110) +
  LBL('x4_d', 70, 400, 'ZINAIDA KOLMOGOROVA', 34, 'color:#ff6b3d') + LBL('x4_e', 560, 400, 'LYUDMILA DUBININA', 34, 'color:#ff6b3d') +
  TILE('x4_f', 70, 500, 820, 420, I.person(200), 'Semyon Zolotaryov', 'INSTRUCTOR · LATE 30s · WWII VETERAN') + TILE('x4_g', 960, 500, 880, 420, I.mtn(420), 'Goal: Otorten', 'FAR NORTH OF THE URALS'),
  (t, w, s) => { pop('x4_a', t, s + .02); for (let i = 0; i < 10; i++) pop('x4_a' + i, t, s + .05 + i * .12, .25, 30); pop('x4_b', t, w('eight') - .2, .3, 30); pop('x4_c', t, w('two') - .2, .3, 30);
    pop('x4_d', t, w('zinaida') - .2, .3, 10); pop('x4_e', t, w('lyudmila') - .2, .3, 10); pop('x4_f', t, w('semyon') - .4, .35, 40); pop('x4_g', t, w('goal') - .3, .35, 40); });
// 5 skiing north; Yudin turns back
scene(UMAP('x5_a', 1090, 160) + CLK('x5_b', 70, 170) + FIGS('x5_c', 70, 400, 10, 62) +
  TILE('x5_d', 70, 560, 920, 300, I.person(150, ''), 'Yuri Yudin turns back', 'JANUARY 28 · PAIN IN HIS LEGS') + ST('x5_e', 200, 900, 'The last to see them', 64),
  (t, w, s) => { pop('x5_a', t, s + .02); pop('x5_b', t, s + .02); ty('x5_bt', t, s + .05, s + .9, 'JAN 27'); drawP('x5_ar1', t, s + .1, 1); drawP('x5_ar2', t, w('skiing'), 1.6); pop('x5_c', t, w('skiing') - .3, .3, 20);
    const k = p(t, w('turns') - .1, .8); const f = $('x5_c9'); f.style.opacity = 1 - .7 * k; f.style.transform = `translateX(${k * 120}px)`; if (t > w('turns') - .1) $('x5_bt').textContent = 'JAN 28';
    pop('x5_d', t, w('yudin') - .4, .35, 40); stp('x5_e', t, w('last'), -5); });
// 6 the telegram
scene(ICO('x6_a', 90, 180, I.telegram(420)) + DOC('x6_b', 620, 170, 1230, 380, 'EXPECTED TELEGRAM', 'SPORTS CLUB', [['FROM', 'x6_b1'], ['NO LATER THAN', 'x6_b2']]) +
  QUOTEP('x6_c', 70, 600, 1100, 220, 'DYATLOV TO YUDIN (AS REPORTED)', 58) + ST('x6_d', 1260, 700, 'No panic', 90),
  (t, w, s) => { pop('x6_a', t, s + .02); osc('x6_a', t, s, 6, .5); pop('x6_b', t, w('telegram') - .3, .35, 40); ty('x6_b1', t, w('club'), w('club') + .6, 'THE DYATLOV GROUP'); ty('x6_b2', t, w('february 12') - .1, w('february 12') + .6, 'FEBRUARY 12');
    pop('x6_c', t, w('told') - .3, .3, 30); ty('x6_ct', t, w('told'), w('long') + .2, 'The trip might run a little long.'); stp('x6_d', t, w('panics'), -6); });
// 7 Kholat Syakhl, the film, the cut ledge
scene(CLK('x7_a', 70, 170) + TX('x7_b', 70, 360, 110, 'Kholat Syakhl') + LBL('x7_c', 70, 500, 'MANSI NAME · OFTEN TRANSLATED', 30) + TX('x7_d', 70, 560, 110, OR('"Dead Mountain"')) +
  TILE('x7_e', 70, 740, 700, 260, I.camera(140), 'Their own film', 'DIGGING INTO THE SLOPE') + SLOPE('x7_f', 820, 320, .95),
  (t, w, s) => { pop('x7_a', t, s + .02); ty('x7_at', t, s + .05, s + .8, 'FEB 1 1959'); glt('x7_b', t, w('kholat') - .3); pop('x7_c', t, w('often') - .3, .3, 10); glt('x7_d', t, w('dead') - .3); pop('x7_f', t, w('slope') - .4, .5, 40);
    pop('x7_e', t, w('film') - .3, .35, 40); const k = p(t, w('pitch') - .2, .4); $('x7_ft').style.opacity = k; sfx('x7_ft', { t: w('pitch'), fx: 'thump', g: .5 }); });
// 8 the cold night
scene(ICO('x8_a', 120, 150, I.thermo(520)) + BIGN('x8_b', 400, 170, 'TEMPERATURE THAT NIGHT · °C', '#7fd6ff', 120, 700) + LBL('x8_c', 400, 430, '= -13°F TO -22°F', 40, 'color:#7fd6ff') + ICO('x8_d', 1150, 170, I.flake(160)) + ICO('x8_e', 1400, 200, I.flake(110)) +
  P('x8_f', 400, 590, 1450, 400, `<div class="lbl26" style="position:absolute;left:40px;top:28px">INSIDE THE TENT</div>`) + ROW('x8_g', 'Coats', 440, 670, false, 60) + ROW('x8_h', 'Boots', 880, 670, false, 60) + ROW('x8_i', 'Food', 1300, 670, false, 60) + TX('x8_j', 440, 820, 84, 'Everything they ' + OR('need to survive')),
  (t, w, s) => { pop('x8_a', t, s + .02); const k = eo(p(t, w('falls') - .2, 3)); $('THERMO').style.transform = `scaleY(${1 - .75 * k})`; pop('x8_b', t, w('temperature') - .3, .3, 30); cnt('x8_bn', t, w('estimates'), 1.8, -11, -30, v => Math.round(v)); if (t > w('estimates') + 1.8) $('x8_bn').textContent = '-25 TO -30';
    pop('x8_c', t, w('fahrenheit') - .4, .3, 10); pop('x8_d', t, w('wind') - .2, .3, 20); spin('x8_d', t, w('wind'), 20); pop('x8_e', t, w('wind') + .3, .3, 20); spin('x8_e', t, w('wind'), -30);
    pop('x8_f', t, w('inside') - .3, .3, 30); tk('x8_g', t, w('coats')); tk('x8_h', t, w('boots')); tk('x8_i', t, w('food')); glt('x8_j', t, w('everything') - .2); });
// 9 the search, February 26
scene(CLK('x9_a', 70, 170) + TILE('x9_b', 70, 400, 430, 300, I.people(220), 'Volunteers') + TILE('x9_c', 540, 400, 430, 300, I.person(130), 'Soldiers') + TILE('x9_d', 1010, 400, 430, 300, I.heli(240), 'Pilots') +
  ICO('x9_e', 1120, 640, I.tentD(560, false, true)) + ICO('x9_f', 1440, 160, I.magnify ? I.magnify(200) : I.qm(160)) + TILE('x9_g', 70, 740, 960, 240, I.person(110), 'Mikhail Sharavin', 'STUDENT VOLUNTEER · FEBRUARY 26'),
  (t, w, s) => { pop('x9_a', t, s + .02); ty('x9_at', t, s + .05, s + .8, 'FEB 20'); if (t > w('february 26') - .1) $('x9_at').textContent = 'FEB 26'; sfx('x9_a', { t: w('february 26'), fx: 'thump', g: .5 });
    pop('x9_b', t, w('volunteers') - .3, .3, 30); pop('x9_c', t, w('soldiers') - .3, .3, 30); pop('x9_d', t, w('pilots') - .3, .3, 30); dim(['x9_b', 'x9_c', 'x9_d'], t, w('sharavin'), .3);
    pop('x9_g', t, w('sharavin') - .4, .35, 40); pop('x9_f', t, w('spots') - .3, .3, 30); osc('x9_f', t, w('spots'), 18, 1); pop('x9_e', t, w('tent') - .3, .4, 40); stp && sfx('x9_e', { t: w('buried'), fx: 'thump', g: .4 }); });
// 10 cut from the inside
scene(ICO('x10_a', 70, 250, I.tentD(900, false)) + `<svg class="abs" style="left:70px;top:250px" width="900" height="450" viewBox="0 0 420 210">${LINE('x10_l', 'M170 70 L185 110 L172 140 L190 170', '#ff3b47', 6)}</svg>` +
  LBL('x10_b', 70, 170, 'NOT THE ENTRANCE · THE SIDE WALL', 36, 'color:#ff3b47') + ST('x10_c', 140, 760, 'Cut from inside', 84) +
  P('x10_d', 1060, 170, 790, 680, `<div class="lbl26" style="position:absolute;left:40px;top:28px">STILL INSIDE</div>`) + ROW('x10_e', 'Boots', 1100, 250, false, 62) + ROW('x10_f', 'Jackets', 1100, 370, false, 62) + ROW('x10_g', 'Food', 1100, 490, false, 62) + ROW('x10_h', 'Equipment', 1100, 610, false, 62) +
  TX('x10_i', 1100, 740, 70, OR('Left behind')),
  (t, w, s) => { pop('x10_a', t, s + .02); drawP('x10_l', t, w('inside') - .2, .7); sfx('x10_l', { t: w('inside') - .2, fx: 'typing', d: .5 }); pop('x10_b', t, w('entrance') - .3, .3, 20); stp('x10_c', t, w('wall'), -6);
    pop('x10_d', t, w('almost') - .3, .3, 30); tk('x10_e', t, w('boots')); tk('x10_f', t, w('jackets')); tk('x10_g', t, w('food')); tk('x10_h', t, w('equipment')); glt('x10_i', t, w('hurry') - .1); });
// 11 the footprints
scene(SLOPE('x11_a', 60, 280, 1.15) + PL('x11_b', 1360, 150, 490, 210, 'SETS OF FOOTPRINTS', '8 OR 9', '#ff6b3d', 96) + CHIPR('x11_c', 70, 160, 'Socks', '#e6f1f6', 52) + CHIPR('x11_d', 330, 160, 'One boot', '#e6f1f6', 52) + CHIPR('x11_e', 680, 160, 'Barefoot', '#e6f1f6', 52) +
  LBL('x11_f', 1100, 420, 'WALKING IN A LINE, NOT RUNNING?', 34, 'color:#7fd6ff') + BIGN('x11_g', 1360, 760, 'VISIBLE FOR ABOUT', '#ff6b3d', 110, 490),
  (t, w, s) => { pop('x11_a', t, s + .02); prints('x11_a', t, w('footprints') - .2, w('downhill') + 1); pop('x11_b', t, w('eight') - .3, .3, 30); pop('x11_c', t, w('socks') - .2, .3, 20); pop('x11_d', t, w('single') - .2, .3, 20); pop('x11_e', t, w('barefoot') - .2, .3, 20);
    pop('x11_f', t, w('walking') - .3, .3, 20); pop('x11_g', t, w('after') - .3, .3, 30); cnt('x11_gn', t, w('five') - .2, .8, 0, 500, v => Math.round(v) + ' M'); if (t > w('covered') - .3) prints('x11_a', t, w('footprints'), w('footprints') + .1, Math.round(24 * (1 - p(t, w('covered') - .3, .8)))); });
// 12 the pine tree and the fire
scene(ICO('x12_a', 1240, 160, I.pine(400)) + ICO('x12_b', 1500, 700, I.fire(170)) + BIGN('x12_c', 70, 170, 'FROM THE TENT', '#ff6b3d', 150, 760) + LBL('x12_d', 70, 470, '≈ 1.5 KM · NEARLY A MILE', 40) +
  TILE('x12_e', 70, 580, 1000, 380, `<div style="display:flex;gap:60px">${I.fig(90, '#9dbccd')}${I.fig(90, '#9dbccd')}</div>`, 'The first two', 'ONLY IN THEIR UNDERCLOTHES') + LBL('x12_f', 1180, 940, 'A BIG SIBERIAN PINE', 30),
  (t, w, s) => { pop('x12_c', t, s + .02); cnt('x12_cn', t, s + .1, 1.6, 0, 1.5, v => v.toFixed(1) + ' KM'); pop('x12_d', t, w('mile') - .3, .3, 10); pop('x12_a', t, w('stands') - .4, .4, 40); pop('x12_f', t, w('pine') - .2, .3, 10);
    pop('x12_b', t, w('fire') - .3, .3, 20); const fl = $('x12_b'); if (t > w('fire')) fl.style.transform += ` scale(${1 + Math.sin(t * 13) * .05}, ${1 + Math.sin(t * 17) * .08})`; pop('x12_e', t, w('first') - .3, .35, 40); });
// 13 three more on the slope
scene(SLOPE('x13_a', 60, 300, 1.15) + TX('x13_b', 70, 160, 100, 'Three more') + LBL('x13_c', 1180, 200, 'INCLUDING IGOR DYATLOV', 34, 'color:#ff6b3d') +
  NOTE('x13_d', 1100, 360, 'DISTANCES FROM THE PINE:', '#9dbccd', 30) + NOTE('x13_e', 1100, 410, '300 M · 480 M · 630 M', '#e6f1f6', 40) + TX('x13_f', 1100, 510, 72, OR('Trying to return?')) + CAP('x13_g', 70, 1010, 'SCHEMATIC SLOPE · NOT TO SCALE'),
  (t, w, s) => { pop('x13_a', t, s + .02); prints('x13_a', t, s, s + .1); $('x13_afi').setAttribute('opacity', 1); glt('x13_b', t, w('three') - .3); attrO('x13_am0', p(t, w('three'), .3)); attrO('x13_am1', p(t, w('three') + .3, .3)); attrO('x13_am2', p(t, w('three') + .6, .3)); sfx('x13_am0', { t: w('three'), fx: 'tick' });
    pop('x13_c', t, w('dyatlov') - .3, .3, 10); pop('x13_d', t, w('distances') - .3, .3, 10); pop('x13_e', t, w('hundreds') - .3, .3, 10); glt('x13_f', t, w('return') - .4); });
// 14 May 4, the ravine
scene(CLK('x14_a', 70, 170) + TX('x14_b', 70, 360, 110, 'The last four') + LBL('x14_c', 70, 500, 'FOUND AFTER THE SNOW BEGINS TO MELT', 32) +
  `<div class="abs panel" id="x14_d" style="left:1240px;top:160px;width:220px;height:760px;overflow:hidden"><div id="x14_dd" style="position:absolute;left:0;right:0;bottom:0;height:100%;background:linear-gradient(180deg,#f2f8fb,#a9c3d2);transform-origin:50% 100%;transform:scaleY(0)"></div></div>` +
  BIGN('x14_e', 1490, 600, 'SNOW', '#e6f1f6', 110, 360) + PL('x14_f', 70, 600, 1100, 220, 'IN A RAVINE, DEEPER INTO THE WOODS', '≈ 75 M', '#ff6b3d', 110) + TX('x14_g', 70, 880, 70, 'The last ' + OR('to die')),
  (t, w, s) => { pop('x14_a', t, s + .02); ty('x14_at', t, s + .05, s + .8, 'MAY 4 1959'); glt('x14_b', t, w('last') - .3); pop('x14_c', t, w('melt') - .3, .3, 10); pop('x14_f', t, w('ravine') - .3, .35, 30);
    pop('x14_d', t, w('roughly') - .4, .3, 20); $('x14_dd').style.transform = `scaleY(${eo(p(t, w('roughly'), 1.2))})`; sfx('x14_dd', { t: w('roughly'), fx: 'rattle', d: 1.2 }); pop('x14_e', t, w('roughly'), .3, 20); cnt('x14_en', t, w('roughly'), 1.2, 0, 4, v => '≈' + Math.round(v) + ' M');
    glt('x14_g', t, w('die') - .4); });
// 15 the medical findings
scene(RING('x15_a', 200, 250, '#7fd6ff', 'OF 9 · HYPOTHERMIA') + RING('x15_b', 760, 250, '#ff6b3d', 'OF 9 · SERIOUS INJURIES') + TX('x15_c', 1200, 250, 100, 'They froze.') +
  LBL('x15_d', 1200, 400, 'CHEST OR HEAD', 36, 'color:#ff6b3d') + LBL('x15_e', 1200, 470, 'LIKE A HEAVY IMPACT', 36) + ROW('x15_f', 'No clear sign of a fight', 200, 720, false, 70) + CAP('x15_g', 200, 1000, 'SOURCE: 1959 MEDICAL REPORTS, AS SUMMARISED BY HISTORIANS'),
  (t, w, s) => { pop('x15_a', t, s + .02); ringSet('x15_a', t, w('six'), 1, 6, 9); glt('x15_c', t, w('froze') - .3); pop('x15_b', t, w('three') - .3, .3, 20); ringSet('x15_b', t, w('three'), 1, 3, 9); pop('x15_d', t, w('chest') - .2, .3, 10); pop('x15_e', t, w('impact') - .3, .3, 10); tk('x15_f', t, w('fight')); });
// 16 the strange details
scene(TX('x16_a', 70, 170, 110, 'Other ' + OR('strange details')) + TILE('x16_b', 70, 360, 860, 560, I.rad(220), 'Traces of radioactivity', 'ON SOME OF THE CLOTHING') +
  TILE('x16_c', 990, 360, 860, 560, I.jacket(220), 'Far fewer clothes', 'THAN THE COLD MADE SENSE FOR') + LBL('x16_d', 70, 950, 'ONE HIKER REPORTEDLY HELPED CLEAN UP A NUCLEAR ACCIDENT (1957)', 30, 'color:#ffcf3d'),
  (t, w, s) => { glt('x16_a', t, s + .02); pop('x16_b', t, w('radioactivity') - .4, .35, 40); pop('x16_d', t, w('nuclear') - .5, .3, 10); pop('x16_c', t, w('clothes') - .4, .35, 40); });
// 17 case closed
scene(DOC('x17_a', 70, 170, 1080, 520, 'CRIMINAL CASE · SVERDLOVSK REGION', 'MAY 1959', [['STATUS', 'x17_a1'], ['CAUSE', 'x17_a2'], ['', 'x17_a3', 0]]) + ST('x17_b', 640, 560, 'Closed', 100) +
  TILE('x17_c', 1220, 170, 630, 300, I.lock(110), 'Area closed', 'FOR THREE YEARS') + TILE('x17_d', 1220, 500, 630, 260, I.folder(120), 'Files locked away') + ICO('x17_e', 70, 760, I.sign(420)) + TX('x17_f', 560, 820, 96, OR('Dyatlov Pass')),
  (t, w, s) => { pop('x17_a', t, s + .02); ty('x17_a1', t, w('closed') - .1, w('closed') + .4, 'CLOSED'); ty('x17_a2', t, w('compelling'), w('compelling') + .9, 'A COMPELLING'); ty('x17_a3', t, w('natural'), w('overcome'), 'NATURAL FORCE'); stp('x17_b', t, w('overcome') + .2, -6);
    pop('x17_c', t, w('region') - .3, .35, 40); pop('x17_d', t, w('files') - .3, .35, 40); pop('x17_e', t, w('nearby') - .3, .4, 40); glt('x17_f', t, w('pass', 1) - .3); });
// 18 the theories grow
scene(TX('x18_a', 70, 160, 100, 'Silence is where ' + OR('theories grow')) + TILE('x18_b', 70, 330, 560, 300, I.qm(130), 'A yeti') + TILE('x18_c', 680, 330, 560, 300, I.rad(120), 'A weapons test') + TILE('x18_d', 1290, 330, 560, 300, I.folder(130), 'The KGB') +
  TILE('x18_e', 70, 670, 560, 300, I.folder(130), 'The CIA') + TILE('x18_f', 680, 670, 560, 300, I.wave(200), 'Low-frequency sound') + TILE('x18_g', 1290, 670, 560, 300, `<svg width="200" height="120" viewBox="0 0 200 120"><circle cx="60" cy="60" r="34" fill="#ffd36b" opacity=".9"/><circle cx="150" cy="40" r="20" fill="#ffd36b" opacity=".6"/></svg>`, 'Glowing spheres'),
  (t, w, s) => { glt('x18_a', t, s + .02); pop('x18_b', t, w('yeti') - .3, .3, 30); pop('x18_c', t, w('weapons') - .3, .3, 30); pop('x18_d', t, w('kgb') - .3, .3, 30); pop('x18_e', t, w('cia') - .3, .3, 30); pop('x18_f', t, w('low') - .3, .3, 30); pop('x18_g', t, w('spheres') - .3, .3, 30); });
// 19 none proven; Yudin
scene(TX('x19_a', 70, 170, 130, 'None proven') + ST('x19_b', 760, 190, 'No evidence', 80) + LBL('x19_c', 70, 360, 'NO CONFIRMED SIGHTING OF LIGHTS THAT NIGHT', 34, 'color:#7fd6ff') +
  TILE('x19_d', 70, 480, 1000, 440, `<div style="display:flex;gap:40px;align-items:center">${I.person(170)}${I.qm(130)}</div>`, 'Yuri Yudin', 'THE MAN WHO TURNED BACK') + BIGN('x19_e', 1140, 480, 'DIED IN', '#e6f1f6', 150, 700) + TX('x19_f', 1140, 820, 80, OR('No answer')),
  (t, w, s) => { glt('x19_a', t, s + .05); stp('x19_b', t, w('proven'), -6); pop('x19_c', t, w('sighting') - .4, .3, 10); pop('x19_d', t, w('yudin') - .4, .35, 40); pop('x19_e', t, w('died') - .3, .3, 30); cnt('x19_en', t, w('died'), .8, 1959, 2013, v => Math.round(v)); glt('x19_f', t, w('answer') - .3); });
// 20 the 2019 review
scene(CLK('x20_a', 70, 170) + P('x20_b', 70, 380, 900, 520, `<div class="lbl26" style="position:absolute;left:40px;top:28px">ONLY NATURAL CAUSES</div>`) + ROW('x20_c', 'An avalanche', 110, 470, false, 62) + ROW('x20_d', 'A slab of snow', 110, 600, false, 62) + ROW('x20_e', 'Hurricane-force wind', 110, 730, false, 62) +
  DOC('x20_f', 1040, 170, 810, 470, 'PROSECUTOR\'S OFFICE', 'JULY 11, 2020', [['SPEAKER', 'x20_f1'], ['RESULT', 'x20_f2']]) + ST('x20_g', 1150, 720, 'Avalanche', 100),
  (t, w, s) => { pop('x20_a', t, s + .02); ty('x20_at', t, s + .05, s + .6, '2019'); pop('x20_b', t, w('natural') - .3, .3, 30); tk('x20_c', t, w('avalanche')); tk('x20_d', t, w('slab')); tk('x20_e', t, w('hurricane'));
    pop('x20_f', t, w('july') - .3, .35, 40); ty('x20_f1', t, w('kuryakov') - .4, w('kuryakov') + .4, 'A. KURYAKOV'); ty('x20_f2', t, w('result'), w('result') + .5, 'ANNOUNCED'); stp('x20_g', t, w('avalanche', 1), -6); });
// 21 the prosecutors' version
scene(SLOPE('x21_a', 60, 300, 1.15) + CH('x21_b', 70, 170, '// The official version, 2020') + LBL('x21_c', 1240, 320, 'DARKNESS · POOR VISIBILITY', 34, 'color:#7fd6ff') +
  QUOTEP('x21_d', 1100, 560, 760, 300, 'ANDREI KURYAKOV, PROSECUTOR, 2020', 64) + `<div class="abs" id="x21_e" style="inset:0;background:#000;pointer-events:none"></div>`,
  (t, w, s) => { pop('x21_a', t, s + .02); pop('x21_b', t, s + .02); const k = p(t, w('slide') - .2, .9); $('x21_as').setAttribute('opacity', k > 0 ? 1 : 0); $('x21_as').setAttribute('transform', `translate(${k * 150} ${k * 60})`); sfx('x21_as', { t: w('slide'), fx: 'rattle', d: .9 });
    $('x21_e').style.opacity = .45 * p(t, w('darkness') - .3, .6) * (1 - p(t, w('heroic') - 1, .5)); pop('x21_c', t, w('darkness') - .3, .3, 10); prints('x21_a', t, w('cut') - .2, w('trees') + .5); $('x21_afi').setAttribute('opacity', p(t, w('trees'), .4));
    pop('x21_d', t, w('heroic') - .9, .3, 30); ty('x21_dt', t, w('heroic') - .6, w('struggle') + .2, '"It was a heroic struggle."'); });
// 22 the four objections
scene(TX('x22_a', 70, 160, 100, 'Not ' + OR('convinced')) + LBL('x22_b', 900, 190, 'THE REPORT WAS SHORT ON SCIENTIFIC DETAIL', 30) +
  ROW('x22_c', 'The slope looked too gentle', 70, 360, true, 62) + ROW('x22_d', 'No snow fell that night', 70, 500, true, 62) + ROW('x22_e', 'The injuries looked unusual', 70, 640, true, 62) + ROW('x22_f', 'Hours passed before it happened', 70, 780, true, 62) + PL('x22_g', 1420, 360, 430, 220, 'OBJECTIONS', '4', '#ff3b47', 120),
  (t, w, s) => { glt('x22_a', t, s + .02); pop('x22_b', t, w('scientific') - .3, .3, 10); pop('x22_g', t, w('four') - .3, .3, 30); tk('x22_c', t, w('slope'), true); tk('x22_d', t, w('snow'), true); tk('x22_e', t, w('injuries'), true); tk('x22_f', t, w('hours'), true); });
// 23 the scientists
scene(CLK('x23_a', 70, 170) + TILE('x23_b', 70, 400, 860, 420, I.lab(240), 'Johan Gaume', 'AVALANCHE SIMULATION LAB · EPFL') + TILE('x23_c', 990, 400, 860, 420, I.mtn(360), 'Alexander Puzrin', 'GEOTECHNICAL ENGINEER · ETH ZURICH') +
  ICO('x23_d', 760, 140, I.journal(150)) + LBL('x23_e', 960, 220, 'COMMUNICATIONS EARTH & ENVIRONMENT', 30) + TX('x23_f', 70, 870, 80, 'One objection ' + OR('at a time')),
  (t, w, s) => { pop('x23_a', t, s + .02); ty('x23_at', t, s + .05, s + .8, 'JAN 2021'); glt('x23_f', t, w('objections') - .4); pop('x23_b', t, w('gaume') - .4, .35, 40); pop('x23_c', t, w('puzrin') - .4, .35, 40); dim(['x23_f'], t, w('gaume'), .2); pop('x23_d', t, w('journal') - .3, .3, 30); pop('x23_e', t, w('journal') - .1, .3, 10); });
// 24 objection 1: the slope
scene(SLOPE('x24_a', 60, 320, 1.15) + TX('x24_b', 70, 160, 100, '1 · ' + OR('The slope')) + BIGN('x24_c', 1330, 160, 'HIDDEN SLOPE, IN PLACES', '#ff6b3d', 130, 540) + LBL('x24_d', 1330, 450, 'WHERE SLABS START', 30) +
  LBL('x24_e', 70, 300, 'THE CUT FOR THE TENT REMOVED SUPPORT', 34, 'color:#ff6b3d') + CAP('x24_f', 70, 1010, 'SCHEMATIC SLOPE · NOT TO SCALE · AFTER GAUME & PUZRIN (2021)'),
  (t, w, s) => { pop('x24_a', t, s + .02); glt('x24_b', t, s + .02); const k = p(t, w('hidden') - .2, .8); $('x24_ah').setAttribute('opacity', k); attrO('x24_aa', p(t, w('thirty') - .3, .3)); $('x24_aan').textContent = Math.round(30 * eo(p(t, w('thirty') - .3, .8))) + '°';
    pop('x24_c', t, w('thirty') - .3, .3, 30); cnt('x24_cn', t, w('thirty') - .3, .8, 0, 30, v => '≈' + Math.round(v) + '°'); pop('x24_d', t, w('slab') - .3, .3, 10); pop('x24_e', t, w('cutting') - .3, .3, 10); const kt = $('x24_at'); kt.setAttribute('stroke', t > w('cutting') && Math.sin(t * 10) > 0 ? '#ff6b3d' : '#e6f1f6'); });
// 25 objection 2: the wind, and the delay
scene(SLOPE('x25_a', 60, 320, 1.15) + TX('x25_b', 70, 160, 100, '2 · ' + OR('No snowfall needed')) + LBL('x25_c', 70, 300, 'WIND CARRIES SNOW DOWN THE MOUNTAIN', 32, 'color:#7fd6ff') +
  BIGN('x25_d', 1330, 160, 'AFTER THE TENT GOES UP', '#ff6b3d', 130, 540) + LBL('x25_e', 1330, 450, 'AT LEAST (MODEL)', 30) + CAP('x25_f', 70, 1010, 'SCHEMATIC SLOPE · NOT TO SCALE · AFTER GAUME & PUZRIN (2021)'),
  (t, w, s) => { pop('x25_a', t, s + .02); glt('x25_b', t, s + .02); attrO('x25_aw', p(t, w('winds') - .2, .4)); $('x25_aw').setAttribute('transform', `translate(${((t * 60) % 60)} ${((t * 60) % 60) * .4})`); pop('x25_c', t, w('winds') - .3, .3, 10);
    const k = eo(p(t, w('piled') - .2, 4)); attrO('x25_ap', k > 0 ? 1 : 0); $('x25_ap').style.transform = `scale(${.1 + .9 * k})`; pop('x25_d', t, w('delay') - .3, .3, 30); cnt('x25_dn', t, w('nine') - .6, 1, 0, 9, v => Math.round(v) + ' H'); pop('x25_e', t, w('least') - .3, .3, 10);
    attrO('x25_as', p(t, w('breaks') - .1, .2)); attrO('x25_ac', p(t, w('breaks') - .1, .2)); sfx('x25_ac', { t: w('breaks'), fx: 'thump' }); });
// 26 objection 3: the injuries
scene(TX('x26_a', 70, 160, 100, '3 · ' + OR('The injuries')) + TILE('x26_b', 70, 320, 860, 420, `<div style="display:flex;gap:30px;align-items:center">${I.slabI(300)}<span class="anton" style="font-size:60px">≈</span>${I.car(240)}</div>`, 'A slab about 5 m long', 'ROUGHLY THE SIZE OF A CAR') +
  TILE('x26_c', 990, 320, 860, 420, `<div style="position:relative;width:420px;height:290px"><div style="position:absolute;left:0;top:160px">${I.skis(420)}</div><div id="x26_cs" style="position:absolute;left:60px;top:-60px">${I.slabI(300)}</div></div>`, 'Skis under the beds', 'A HARD FLOOR') +
  TX('x26_d', 70, 820, 70, 'Hard floor + falling slab = ' + OR('serious injuries')) + CAP('x26_e', 70, 1010, 'AFTER GAUME & PUZRIN (2021) · NOT A PROOF'),
  (t, w, s) => { glt('x26_a', t, s + .02); pop('x26_b', t, w('stiff') - .4, .35, 40); pop('x26_c', t, w('skis') - .4, .35, 40); const k = eo(p(t, w('falling') - .1, .4)); $('x26_cs').style.transform = `translateY(${k * 100}px)`; sfx('x26_cs', { t: w('falling') + .3, fx: 'thump' }); glt('x26_d', t, w('floor', 1) - .2); });
// 27 Frozen code and crash tests: possible, not proven
scene(TILE('x27_a', 70, 170, 860, 440, `<div style="display:flex;gap:30px;align-items:center">${I.film(220)}${I.flake(130)}</div>`, 'Animation code', 'FIRST WRITTEN FOR THE FILM FROZEN') + TILE('x27_b', 990, 170, 860, 440, I.car(320), 'Old crash test data', 'TO ESTIMATE THE INJURIES') +
  ROW('x27_c', 'Possible', 200, 700, false, 90) + ROW('x27_d', 'Proven it happened', 900, 700, true, 90) + CAP('x27_e', 70, 1010, 'THE AUTHORS: "NO ONE REALLY KNOWS WHAT HAPPENED THAT NIGHT"'),
  (t, w, s) => { pop('x27_a', t, s + .02); pop('x27_b', t, w('crash') - .4, .35, 40); tk('x27_c', t, w('possible')); tk('x27_d', t, w('happened'), true); pop('x27_e', t, w('happened') + .2, .3, 10); });
// 28 the mountain answers: January 2022
scene(ICO('x28_a', 70, 300, I.mtn(1000)) + `<svg class="abs" style="left:70px;top:300px" width="1000" height="500" viewBox="0 0 600 300"><path id="x28_s1" d="M360 70 L380 150 L410 170" stroke="#ff6b3d" stroke-width="8" fill="none" opacity="0"/><path id="x28_s2" d="M190 140 L205 200 L230 215" stroke="#ff6b3d" stroke-width="8" fill="none" opacity="0"/></svg>` +
  CLK('x28_b', 70, 170) + PL('x28_c', 1180, 170, 670, 220, 'TWO FRESH SLAB AVALANCHES', '2', '#ff6b3d', 110) + PL('x28_d', 1180, 420, 670, 220, 'FROM THE TENT SITE', '< 3 KM', '#e6f1f6', 110) +
  LBL('x28_e', 1180, 680, 'SIMILAR WEATHER · SIMILAR SLOPE', 32) + ST('x28_f', 1180, 800, 'Avalanche prone', 80),
  (t, w, s) => { pop('x28_a', t, s + .02); pop('x28_b', t, w('january 2022') - .3, .3, 20); ty('x28_bt', t, w('january 2022'), w('january 2022') + .7, 'JAN 2022'); attrO('x28_s1', p(t, w('fresh'), .3)); attrO('x28_s2', p(t, w('fresh') + .4, .3)); sfx('x28_s1', { t: w('fresh'), fx: 'thump', g: .5 });
    pop('x28_c', t, w('fresh') - .3, .3, 30); pop('x28_d', t, w('three') - .3, .3, 30); pop('x28_e', t, w('weather') - .3, .3, 10); stp('x28_f', t, w('prone'), -6); });
// 29 picture that night
scene(ICO('x29_a', 70, 300, I.tentD(820, false)) + ICO('x29_b', 180, 120, I.crack(260)) + TX('x29_c', 1000, 170, 100, 'A crack') + TX('x29_d', 1000, 300, 100, OR('in the dark')) +
  ROW('x29_e', 'Snow pressing in', 1000, 470, false, 58) + ROW('x29_f', 'Three friends hurt', 1000, 590, true, 58) + ROW('x29_g', 'Cut through the wall', 1000, 710, false, 58) + ROW('x29_h', 'Walk down to the trees', 1000, 830, false, 58) +
  `<div class="abs" id="x29_i" style="inset:0;background:#000;opacity:.35;pointer-events:none"></div>`,
  (t, w, s) => { pop('x29_a', t, s + .02); pop('x29_b', t, w('crack') - .1, .15, 0); shake('x29_b', t, w('crack'), .5, 12); sfx('x29_b', { t: w('crack'), fx: 'thump' }); glt('x29_c', t, w('crack') - .3); glt('x29_d', t, w('dark') - .3);
    $('x29_i').style.opacity = t > w('crack') && t < w('crack') + .12 ? 0 : .35; tk('x29_e', t, w('pressing')); tk('x29_f', t, w('three'), true); tk('x29_g', t, w('cut')); tk('x29_h', t, w('trees')); });
// 30 the fire, and a reasonable decision
scene(ICO('x30_a', 120, 200, I.pine(380)) + ICO('x30_b', 470, 640, I.fire(200)) + `<svg class="abs" style="left:0;top:0" width="1920" height="1080">${LINE('x30_c', 'M560 620 Q620 360 760 200', '#7fd6ff', 8, '')}</svg>` +
  TX('x30_d', 900, 200, 110, 'Nobody') + TX('x30_e', 900, 340, 110, OR('makes it.')) + TX('x30_f', 900, 560, 74, 'A reasonable decision.') + TX('x30_g', 900, 680, 74, 'The mountain ' + OR('still won.')),
  (t, w, s) => { pop('x30_a', t, s + .02); pop('x30_b', t, w('fire') - .3, .3, 20); if (t > w('fire')) $('x30_b').style.transform += ` scale(${1 + Math.sin(t * 13) * .05},${1 + Math.sin(t * 17) * .08})`; drawP('x30_c', t, w('back') - .2, 1);
    glt('x30_d', t, w('nobody') - .3); glt('x30_e', t, w('makes') - .2); glt('x30_f', t, w('reasonable') - .3); glt('x30_g', t, w('mountain') - .3); });
// 31 what the avalanche theory does not explain
scene(TX('x31_a', 70, 160, 100, 'What it ' + OR('does not explain')) + TILE('x31_b', 70, 330, 560, 600, `<div style="display:flex;gap:20px;align-items:center">${I.rad(150)}${I.lantern(110)}</div>`, 'Radioactive traces', 'OLD LANTERN MANTLES COULD CONTAIN THORIUM') +
  TILE('x31_c', 680, 330, 560, 600, I.jacket(200), 'What they wore', 'NOT EVERY DETAIL') + TILE('x31_d', 1290, 330, 560, 600, I.slabI(260), 'No debris reported', 'AT THE TENT SITE') + ST('x31_e', 1400, 160, 'Open', 80),
  (t, w, s) => { glt('x31_a', t, s + .02); pop('x31_b', t, w('radioactive') - .4, .35, 40); pop('x31_c', t, w('wearing') - .4, .35, 40); pop('x31_d', t, w('debris') - .4, .35, 40); stp('x31_e', t, w('site'), -6); });
// 32 what we know for sure
scene(TX('x32_a', 70, 160, 100, 'What we know ' + OR('for sure')) + ROW('x32_b', 'They left a warm tent in a hurry', 70, 330, false, 60) + ROW('x32_c', 'On purpose', 70, 450, false, 60) + ROW('x32_d', 'Through a hole they cut', 70, 570, false, 60) +
  ROW('x32_e', 'Walked nearly a mile in the dark', 70, 690, false, 60) + ROW('x32_f', 'All nine died before help came', 70, 810, true, 60) + ICO('x32_g', 1340, 300, I.tentD(520, true)),
  (t, w, s) => { glt('x32_a', t, s + .02); pop('x32_g', t, s + .1, .4, 30); tk('x32_b', t, w('hurry')); tk('x32_c', t, w('purpose')); tk('x32_d', t, w('cut')); tk('x32_e', t, w('walked') + .3); tk('x32_f', t, w('died'), true); });
// 33 the twist
scene(TX('x33_a', 70, 150, 110, 'Cut open ' + OR('from the inside.')) + TX('x33_b', 70, 300, 96, 'Not because something got in.') + TX('x33_c', 70, 430, 96, 'Because they believed') + TX('x33_d', 70, 550, 96, OR('something was about to fall.')) +
  QUOTEP('x33_e', 70, 720, 1180, 250, 'JOHAN GAUME, AVALANCHE SCIENTIST', 64) + ICO('x33_f', 1370, 640, I.slabI(460)),
  (t, w, s) => { glt('x33_a', t, w('inside') - .5); glt('x33_b', t, w('got') - .4); glt('x33_c', t, w('believed') - .3); glt('x33_d', t, w('fall') - .5); rgb('x33_d', t > w('fall') && t < w('fall') + .4 ? 8 : 0); sfx('x33_d', { t: w('fall'), fx: 'thump' });
    pop('x33_e', t, w('gaume') - .3, .3, 30); ty('x33_et', t, w('people') - .1, w('normal') + .3, '"It\'s too normal."'); pop('x33_f', t, w('avalanche') - .3, .4, 40); osc('x33_f', t, w('avalanche'), 8, .5); });
// 34 CTA
scene(TX('x34_a', 70, 170, 110, 'Which answer ' + OR('do you believe?')) + TILE('x34_b', 70, 340, 860, 460, I.slabI(320), 'A slab of snow', 'ANSWER 1') + TILE('x34_c', 990, 340, 860, 460, I.qm(200), 'Something we don\'t know', 'ANSWER 2') +
  MO('x34_d', 70, 880, 32, 'TELL ME IN THE COMMENTS · SOURCES IN THE DESCRIPTION', 'color:#9dbccd'),
  (t, w, s) => { glt('x34_a', t, s + .02); pop('x34_b', t, w('slab') - .3, .3, 40); pop('x34_c', t, w('something') - .3, .3, 40); pop('x34_d', t, w('comments') - .3, .3, 20); });
