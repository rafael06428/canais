// ---- extra icons for Alcatraz
const RIM = '#e6f1f6', COAT = '#c9a24a';
Object.assign(I, {
  island: (w = 300) => `<svg width="${w}" height="${w * .6}" viewBox="0 0 300 180"><path d="M20 150 Q60 92 120 96 L250 100 Q285 120 285 150 Z" fill="#132a3b" stroke="#9dbccd" stroke-width="5"/><rect x="95" y="58" width="130" height="46" fill="#1b3447" stroke="${RIM}" stroke-width="4"/>${[0, 1, 2, 3, 4, 5, 6].map(i => `<rect x="${104 + i * 17}" y="68" width="8" height="24" fill="#7fd6ff" opacity=".6"/>`).join('')}<rect x="236" y="40" width="14" height="62" fill="${RIM}"/><rect x="230" y="28" width="26" height="14" fill="#ff6b3d"/><path d="M0 166 Q37 156 75 166 T150 166 T225 166 T300 166" stroke="#7fd6ff" stroke-width="5" fill="none"/></svg>`,
  vent: (w = 200) => `<svg width="${w}" height="${w * .8}" viewBox="0 0 200 160"><rect x="20" y="20" width="160" height="120" fill="#0d2233" stroke="${RIM}" stroke-width="6"/>${[0, 1, 2, 3, 4].map(i => `<rect x="34" y="${36 + i * 20}" width="132" height="8" fill="#9dbccd"/>`).join('')}</svg>`,
  spoon: (h = 200) => `<svg width="${h * .6}" height="${h}" viewBox="0 0 120 200"><ellipse cx="60" cy="45" rx="30" ry="40" fill="#9dbccd"/><rect x="54" y="80" width="12" height="104" rx="5" fill="#9dbccd"/><path d="M54 182 L60 198 L66 182Z" fill="#ff6b3d"/></svg>`,
  drill: (w = 220) => `<svg width="${w}" height="${w * .64}" viewBox="0 0 220 140"><rect x="20" y="30" width="110" height="70" rx="14" fill="#132a3b" stroke="${RIM}" stroke-width="5"/>${[0, 1, 2, 3].map(i => `<line x1="${42 + i * 20}" y1="42" x2="${42 + i * 20}" y2="88" stroke="#ff6b3d" stroke-width="5"/>`).join('')}<rect x="130" y="55" width="66" height="18" fill="#9dbccd"/><path d="M196 55 L214 64 L196 73Z" fill="#ff6b3d"/><rect x="48" y="100" width="30" height="36" fill="#9dbccd"/></svg>`,
  head: (w = 240) => `<svg width="${w}" height="${w * .83}" viewBox="0 0 240 200"><rect x="10" y="132" width="220" height="60" rx="22" fill="#e6f1f6" opacity=".85"/><ellipse cx="120" cy="105" rx="70" ry="78" fill="#d9a27e" stroke="#7a5236" stroke-width="4"/><path d="M50 98 Q58 20 120 22 Q186 20 192 98 Q170 56 120 56 Q74 56 50 98Z" fill="#5a3a22"/><path d="M90 112 Q100 119 110 112 M130 112 Q140 119 150 112" stroke="#5a3a22" stroke-width="5" fill="none"/><path d="M112 140 Q120 146 128 140" stroke="#7a5236" stroke-width="4" fill="none"/></svg>`,
  raft: (w = 300) => `<svg width="${w}" height="${w * .47}" viewBox="0 0 300 140"><rect x="15" y="25" width="270" height="90" rx="45" fill="${COAT}" stroke="${RIM}" stroke-width="5"/><rect x="45" y="48" width="210" height="44" rx="22" fill="#8a6d2c"/>${[0, 1, 2, 3, 4, 5].map(i => `<line x1="${60 + i * 36}" y1="25" x2="${60 + i * 36}" y2="115" stroke="#06131f" stroke-width="3" stroke-dasharray="6 6"/>`).join('')}</svg>`,
  coat: (w = 90) => `<svg width="${w}" height="${w * 1.2}" viewBox="0 0 100 120"><path d="M30 10 L50 22 L70 10 L92 30 L82 60 L76 50 L76 115 L24 115 L24 50 L18 60 L8 30 Z" fill="${COAT}" stroke="#06131f" stroke-width="3"/></svg>`,
  vest: (w = 140) => `<svg width="${w}" height="${w * 1.14}" viewBox="0 0 140 160"><path d="M30 20 L55 20 L70 50 L85 20 L110 20 L125 60 L120 150 L20 150 L15 60Z" fill="${COAT}" stroke="${RIM}" stroke-width="5"/><line x1="70" y1="50" x2="70" y2="150" stroke="#06131f" stroke-width="5"/></svg>`,
  paddle: (h = 200) => `<svg width="${h * .36}" height="${h}" viewBox="0 0 80 220"><rect x="34" y="10" width="12" height="130" fill="#c98a4b"/><path d="M20 130 Q40 120 60 130 L58 205 Q40 215 22 205Z" fill="#c98a4b" stroke="${RIM}" stroke-width="4"/></svg>`,
  pump: (w = 220) => `<svg width="${w}" height="${w * .64}" viewBox="0 0 220 140"><rect x="10" y="30" width="40" height="80" rx="6" fill="#132a3b" stroke="${RIM}" stroke-width="5"/><path d="M50 35 L70 105 L90 35 L110 105 L130 35 L150 105 L170 35" fill="none" stroke="#9dbccd" stroke-width="6"/><rect x="170" y="30" width="40" height="80" rx="6" fill="#132a3b" stroke="${RIM}" stroke-width="5"/></svg>`,
  ship: (w = 240) => `<svg width="${w}" height="${w * .58}" viewBox="0 0 240 140"><path d="M10 80 L230 80 L200 120 L40 120Z" fill="#132a3b" stroke="${RIM}" stroke-width="5"/><rect x="120" y="40" width="60" height="40" fill="#9dbccd"/><rect x="140" y="15" width="14" height="25" fill="#ff6b3d"/><path d="M0 132 Q30 122 60 132 T120 132 T180 132 T240 132" stroke="#7fd6ff" stroke-width="5" fill="none"/></svg>`,
  suitcase: (w = 180) => `<svg width="${w}" height="${w * .83}" viewBox="0 0 180 150"><rect x="15" y="40" width="150" height="100" rx="12" fill="#c98a4b" stroke="${RIM}" stroke-width="5"/><path d="M65 40 V22 H115 V40" fill="none" stroke="${RIM}" stroke-width="6"/><line x1="15" y1="80" x2="165" y2="80" stroke="#06131f" stroke-width="4"/></svg>`,
  badge: (w = 160) => `<svg width="${w}" height="${w}" viewBox="0 0 160 160"><circle cx="80" cy="80" r="70" fill="#132a3b" stroke="${COAT}" stroke-width="6"/><path d="M80 25 L94 64 L136 64 L102 89 L115 130 L80 105 L45 130 L58 89 L24 64 L66 64Z" fill="${COAT}"/></svg>`,
  card: (w = 160) => `<svg width="${w}" height="${w * .8}" viewBox="0 0 160 128"><rect x="10" y="10" width="140" height="108" rx="8" fill="#e8e1cf"/><rect x="24" y="26" width="50" height="62" fill="#9a907c"/>${[0, 1, 2].map(i => `<line x1="86" y1="${36 + i * 20}" x2="136" y2="${36 + i * 20}" stroke="#6f675a" stroke-width="6"/>`).join('')}</svg>`,
  eye: (w = 120) => `<svg width="${w}" height="${w * .6}" viewBox="0 0 120 72"><path d="M6 36 Q60 -14 114 36 Q60 86 6 36Z" fill="none" stroke="#7fd6ff" stroke-width="6"/><circle cx="60" cy="36" r="16" fill="#7fd6ff"/></svg>`,
});
// schematic map of the bay (viewBox 1000x700), not to scale
const MAP = (id, x, y, w, extra = '') => `<div class="abs panel" id="${id}" style="left:${x}px;top:${y}px;width:${w}px;height:${w * .7}px;overflow:hidden"><svg width="${w}" height="${w * .7}" viewBox="0 0 1000 700"><rect width="1000" height="700" fill="#0a2236"/>
<path d="M0 0 H620 Q600 80 520 110 Q470 180 380 200 Q300 230 250 300 L0 300 Z" fill="#163246" stroke="#9dbccd" stroke-width="3"/>
<path d="M0 520 L300 515 Q420 540 520 560 Q700 570 820 600 L1000 610 V700 H0Z" fill="#163246" stroke="#9dbccd" stroke-width="3"/>
<path d="M600 150 Q640 110 700 130 Q740 160 720 210 Q680 240 630 220 Q590 195 600 150Z" fill="#163246" stroke="#9dbccd" stroke-width="3"/>
<line x1="170" y1="300" x2="170" y2="518" stroke="#9dbccd" stroke-width="7" stroke-dasharray="16 10"/>
<text x="40" y="140" class="city">MARIN</text><text x="40" y="640" class="city">SAN FRANCISCO</text><text x="745" y="160" class="city">ANGEL ISLAND</text>
<text x="190" y="440" class="city" style="font-size:26px">GOLDEN GATE</text><text x="20" y="400" class="city" style="font-size:26px;fill:#7fd6ff">← PACIFIC</text>
<text x="830" y="690" class="city" style="font-size:22px;fill:#9dbccd">SCHEMATIC</text>
${extra}
<path d="M545 395 Q560 380 590 388 Q605 400 590 412 Q565 420 545 410Z" fill="#ff6b3d"/><text x="500" y="460" class="city" style="fill:#ff6b3d">ALCATRAZ</text></svg></div>`;
const RT = (id, d, col = '#ff6b3d', wd = 8, ex = '') => `<path id="${id}" d="${d}" fill="none" stroke="${col}" stroke-width="${wd}" stroke-linecap="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1" ${ex}/>`;
function drawP(id, t, a, d = .8) { $(id).style.strokeDashoffset = 1 - eo(p(t, a, d)); }
const CEN = 'left:0;right:0;text-align:center';

const FACT = (id, n) => CH(id, 70, 230, `// Fact #${n} of 5`, 'font-size:34px');
// 0 hook (visible from frame 0)
scene(`<div class="abs anton" id="h0" style="left:60px;top:200px;font-size:560px;line-height:1;color:#ff6b3d">5</div>` + TX('h1', 400, 300, 120, 'Facts<br>about the', '') + TX('h2', 70, 790, 120, 'Alcatraz escape') + ST('h3', 120, 1020, 'That sound made up', 74),
  (t, w, s) => {
    const k = .7 + .3 * eo(p(t, 0, .35)); $('h0').style.transform = `scale(${k + .03 * Math.sin(t * 8)})`; rgb('h0', t < .3 ? 10 : 0);
    $('h1').style.opacity = 1; $('h1').style.transform = `translateX(${(1 - eo(p(t, 0, .3))) * 60}px)`;
    $('h2').style.opacity = 1; stp('h3', t, w('sound'), -6);
  });
// 1 spoons + vacuum drill
scene(FACT('a0', 1) + TILE('a1', 70, 320, 450, 560, I.spoon(300), 'Sharpened spoons') + TILE('a2', 560, 320, 450, 560, I.drill(330), 'Vacuum-motor drill') + ST('a3', 200, 950, 'Through the walls', 84),
  (t, w, s) => { pop('a0', t, s + .02); pop('a1', t, w('spoons') - .3, .35, 60); pop('a2', t, w('drill') - .3, .35, 60); stp('a3', t, w('walls'), -5); });
// 2 heads with real hair
scene(FACT('b0', 2) + P('b1', 70, 320, 940, 640, `<div class="abs" style="left:190px;top:80px">${I.head(560)}</div>`) + ST('b2', 200, 1000, 'Real human hair', 90),
  (t, w, s) => { pop('b0', t, s + .02); pop('b1', t, w('heads') - .3, .4, 60); $('b1').style.transform += ` scale(${1 + .05 * p(t, w('heads'), 2)})`; stp('b2', t, w('hair'), -6); });
// 3 50 raincoats
scene(FACT('c0', 3) + `<div class="abs" id="c1" style="left:70px;top:320px;width:940px;display:flex;flex-wrap:wrap;gap:4px">${[...Array(50)].map(() => `<div class="rc" style="opacity:0">${I.coat(88)}</div>`).join('')}</div>` +
  P('c2', 70, 950, 940, 260, `<div class="lbl26" style="position:absolute;left:30px;top:24px">PRISON RAINCOATS</div><div class="abs anton" style="left:30px;top:56px;font-size:170px;color:#ff6b3d"><span id="c2n">0</span>+</div>`),
  (t, w, s) => { pop('c0', t, s + .02); const a = w('raft'); document.querySelectorAll('#c1 .rc').forEach((r, i) => r.style.opacity = t > a + i * .03 ? 1 : 0); pop('c2', t, w('fifty') - .3); cnt('c2n', t, w('fifty') - .1, 1, 0, 50); });
// 4 instrument -> pump
scene(FACT('d0', 4) + TILE('d1', 70, 320, 940, 560, I.pump(560), 'Musical instrument', '→ PUMP FOR THE RAFT') + `<div class="abs" id="d2" style="left:290px;top:940px">${I.raft(500)}</div>`,
  (t, w, s) => { pop('d0', t, s + .02); pop('d1', t, w('musical') - .3, .35, 60); const k = p(t, w('pump'), .8); $('d2').style.opacity = k; $('d2').style.transform = `scale(${.5 + .5 * eo(k)})`; sfx('d2', { t: w('pump'), fx: 'whoosh', g: .5 }); });
// 5 soap bolt
scene(FACT('e0', 5) + P('e1', 70, 320, 940, 560, `<div class="abs" style="left:200px;top:90px">${I.vent(500)}</div><div class="abs" style="left:700px;top:100px;width:110px;height:110px;border-radius:50%;background:#f3efe2;border:8px solid #e6f1f6"></div><div class="lbl26" style="position:absolute;left:30px;top:24px">ROOF VENT · ILLUSTRATION</div>`) + TX('e2', 70, 930, 110, 'Fake bolt') + ST('e3', 520, 960, 'Soap', 120),
  (t, w, s) => { pop('e0', t, s + .02); pop('e1', t, w('roof') - .3, .35, 60); glt('e2', t, w('fake') - .1, .3); stp('e3', t, w('soap'), -8); });
// 6 none made up (loops back to the hook)
scene(TX('f0', 70, 330, 170, 'Not one<br>of these is') + TX('f1', 70, 720, 230, 'Made up', 'color:#ff6b3d') + MO('f2', 70, 1010, 30, 'SOURCES IN THE DESCRIPTION ↓', 'color:#9dbccd'),
  (t, w, s) => { glt('f0', t, s + .02, .3); glt('f1', t, w('made') - .1, .3); rgb('f1', t > w('made') && t < w('made') + .3 ? 12 : 0); sfx('f1', { t: w('made'), fx: 'thump' }); pop('f2', t, w('made') + .2, .3, 10); });
