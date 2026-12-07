// ---- The stolen Mona Lisa (1911) · all drawn by code (stylized painting, no photos)
const OR = s => `<span style="color:#ff6b3d">${s}</span>`;
const lerp = (a, b, k) => a + (b - a) * k;
Object.assign(I, {
  mona: (w = 300, fr = true) => `<svg width="${w}" height="${w * 1.4}" viewBox="0 0 300 420">${fr ? `<rect x="0" y="0" width="300" height="420" rx="6" fill="#b8862e"/><rect x="12" y="12" width="276" height="396" fill="#8a6220"/>` : ''}<rect x="${fr ? 22 : 0}" y="${fr ? 22 : 0}" width="${fr ? 256 : 300}" height="${fr ? 376 : 420}" fill="#4d5a3e"/><path d="M${fr ? 22 : 0} 150 Q80 120 120 160 T${fr ? 278 : 300} 140 V210 H${fr ? 22 : 0}Z" fill="#6f7d55" opacity=".7"/><path d="M40 260 Q80 228 120 246" stroke="#a7a07a" stroke-width="5" fill="none" opacity=".6"/><path d="M95 165 Q95 80 150 75 Q205 80 205 165 L215 300 H85Z" fill="#2a1d14"/><ellipse cx="150" cy="150" rx="40" ry="52" fill="#d9a86c"/><path d="M134 174 Q150 181 166 174" stroke="#7a4a2a" stroke-width="3" fill="none"/><ellipse cx="135" cy="142" rx="6" ry="3" fill="#3a2416"/><ellipse cx="165" cy="142" rx="6" ry="3" fill="#3a2416"/><path d="M${fr ? 60 : 50} ${fr ? 398 : 420} Q75 250 150 225 Q225 250 ${fr ? 240 : 250} ${fr ? 398 : 420}Z" fill="#2e2a22"/><path d="M122 232 Q150 258 178 232" fill="#c99a62"/><ellipse cx="135" cy="345" rx="45" ry="20" fill="#d9a86c"/><ellipse cx="170" cy="356" rx="42" ry="18" fill="#cf9d62"/></svg>`,
  back: (w = 300) => `<svg width="${w}" height="${w * 1.4}" viewBox="0 0 300 420"><rect x="0" y="0" width="300" height="420" rx="6" fill="#c2a477"/>${[...Array(14)].map((_, i) => `<line x1="0" y1="${20 + i * 29}" x2="300" y2="${26 + i * 29}" stroke="#a88a5e" stroke-width="3"/>`).join('')}<circle cx="150" cy="150" r="54" fill="none" stroke="#3a2c1a" stroke-width="6"/><circle cx="150" cy="150" r="40" fill="none" stroke="#3a2c1a" stroke-width="3"/><rect x="70" y="260" width="160" height="40" fill="none" stroke="#3a2c1a" stroke-width="5"/><rect x="90" y="276" width="120" height="8" fill="#3a2c1a"/></svg>`,
  frame: (w = 260) => `<svg width="${w}" height="${w * 1.3}" viewBox="0 0 260 338"><rect x="13" y="13" width="234" height="312" rx="4" fill="none" stroke="#c99a3a" stroke-width="26"/><rect x="30" y="30" width="200" height="278" fill="none" stroke="#8a6220" stroke-width="6"/>${[[13, 13], [247, 13], [13, 325], [247, 325]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="16" fill="#e0b450"/>`).join('')}</svg>`,
  glass: (w = 260) => `<svg width="${w}" height="${w * 1.3}" viewBox="0 0 260 338"><rect x="8" y="8" width="244" height="322" rx="6" fill="rgba(127,214,255,.12)" stroke="#7fd6ff" stroke-width="7"/><path d="M40 70 L100 20 M40 140 L170 26 M40 210 L226 40" stroke="#7fd6ff" stroke-width="6" opacity=".55"/></svg>`,
  smock: (w = 240) => `<svg width="${w}" height="${w * 1.08}" viewBox="0 0 240 260"><path d="M80 20 L120 50 L160 20 L215 50 L235 150 L200 160 L190 110 L190 250 H50 L50 110 L40 160 L5 150 L25 50Z" fill="#e6f1f6" stroke="#9dbccd" stroke-width="5" stroke-linejoin="round"/><path d="M120 50 V250" stroke="#9dbccd" stroke-width="4"/><rect x="64" y="150" width="42" height="36" fill="none" stroke="#9dbccd" stroke-width="4"/>${[90, 130, 170, 210].map(y => `<circle cx="132" cy="${y}" r="5" fill="#9dbccd"/>`).join('')}</svg>`,
  trunk: (w = 320, open = false) => `<svg width="${w}" height="${w * .75}" viewBox="0 0 320 240"><rect x="20" y="80" width="280" height="150" rx="10" fill="#8a5a2b" stroke="#e6f1f6" stroke-width="5"/>${open ? `<path d="M20 80 L44 12 H276 L300 80" fill="#6b4420" stroke="#e6f1f6" stroke-width="5"/><rect x="34" y="178" width="252" height="14" fill="#ff6b3d"/><rect x="60" y="120" width="200" height="46" rx="4" fill="#b3242b"/>` : `<rect x="14" y="56" width="292" height="42" rx="10" fill="#6b4420" stroke="#e6f1f6" stroke-width="5"/><rect x="145" y="88" width="30" height="30" rx="4" fill="#ffcf5a"/>`}${[70, 250].map(x => `<rect x="${x - 8}" y="${open ? 80 : 56}" width="16" height="${open ? 150 : 174}" fill="#c98a4b"/>`).join('')}</svg>`,
  wrench: (w = 200) => `<svg width="${w}" height="${w}" viewBox="0 0 200 200"><g transform="rotate(-40 100 100)"><rect x="86" y="70" width="28" height="122" rx="12" fill="#9dbccd"/><circle cx="100" cy="52" r="42" fill="#e6f1f6"/><rect x="84" y="4" width="32" height="44" fill="#06131f"/></g></svg>`,
  louvre: (w = 600) => `<svg width="${w}" height="${w * .4}" viewBox="0 0 600 240"><rect x="10" y="90" width="580" height="140" fill="#132a3b" stroke="#e6f1f6" stroke-width="5"/><rect x="230" y="44" width="140" height="186" fill="#1b3447" stroke="#e6f1f6" stroke-width="5"/><path d="M230 44 Q300 -8 370 44Z" fill="#5d7486" stroke="#e6f1f6" stroke-width="5"/>${[...Array(8)].map((_, i) => [120, 175].map(y => `<rect x="${28 + i * 24}" y="${y}" width="12" height="30" fill="#7fd6ff" opacity=".5"/><rect x="${388 + i * 24}" y="${y}" width="12" height="30" fill="#7fd6ff" opacity=".5"/>`).join('')).join('')}<rect x="280" y="150" width="40" height="80" fill="#06131f"/></svg>`,
  fprint: (w = 220, col = '#7fd6ff') => `<svg width="${w}" height="${w * 1.25}" viewBox="0 0 220 275">${[...Array(9)].map((_, i) => `<ellipse cx="110" cy="150" rx="${12 + i * 11}" ry="${16 + i * 14}" fill="none" stroke="${col}" stroke-width="5" stroke-dasharray="${40 + i * 9} ${10 + (i % 3) * 6}"/>`).join('')}</svg>`,
  book: (w = 200, c = '#a3242b') => `<svg width="${w}" height="${w * 1.3}" viewBox="0 0 200 260"><rect x="20" y="10" width="160" height="240" rx="8" fill="${c}" stroke="#e6f1f6" stroke-width="5"/><rect x="20" y="10" width="22" height="240" fill="#000" opacity=".25"/><rect x="62" y="60" width="96" height="10" fill="#ffcf5a"/><rect x="62" y="84" width="76" height="8" fill="#ffcf5a"/></svg>`,
  quill: (w = 200) => `<svg width="${w}" height="${w}" viewBox="0 0 200 200"><path d="M40 182 Q60 90 172 18 Q150 112 62 160Z" fill="#e6f1f6" stroke="#9dbccd" stroke-width="4"/><line x1="40" y1="182" x2="124" y2="78" stroke="#9dbccd" stroke-width="4"/><rect x="20" y="186" width="80" height="8" rx="4" fill="#ff6b3d"/></svg>`,
  statue: (w = 140) => `<svg width="${w}" height="${w * 1.6}" viewBox="0 0 140 224"><circle cx="70" cy="40" r="26" fill="#c9b28a"/><path d="M40 70 H100 L92 180 H48Z" fill="#c9b28a"/><rect x="30" y="180" width="80" height="34" fill="#8f7a58"/></svg>`,
  train: (w = 300) => `<svg width="${w}" height="${w * .5}" viewBox="0 0 300 150"><rect x="20" y="40" width="200" height="80" rx="10" fill="#1b3447" stroke="#e6f1f6" stroke-width="5"/><rect x="220" y="60" width="60" height="60" rx="8" fill="#132a3b" stroke="#e6f1f6" stroke-width="5"/>${[40, 100, 160].map(x => `<rect x="${x}" y="56" width="40" height="30" fill="#7fd6ff" opacity=".6"/>`).join('')}<rect x="236" y="20" width="22" height="40" fill="#5d7486"/>${[60, 120, 180, 250].map(x => `<circle cx="${x}" cy="126" r="16" fill="#06131f" stroke="#e6f1f6" stroke-width="5"/>`).join('')}</svg>`,
  camera: (w = 220) => `<svg width="${w}" height="${w * .8}" viewBox="0 0 220 176"><rect x="30" y="40" width="160" height="104" rx="8" fill="#5d4630" stroke="#e6f1f6" stroke-width="5"/><circle cx="110" cy="92" r="34" fill="#06131f" stroke="#e6f1f6" stroke-width="5"/><circle cx="110" cy="92" r="14" fill="#7fd6ff" opacity=".5"/><rect x="40" y="18" width="40" height="22" fill="#ffcf5a"/><rect x="60" y="144" width="10" height="30" fill="#9dbccd"/><rect x="150" y="144" width="10" height="30" fill="#9dbccd"/></svg>`,
  helmet: (w = 220) => `<svg width="${w}" height="${w * .6}" viewBox="0 0 220 132"><path d="M30 100 Q30 20 110 20 Q190 20 190 100Z" fill="#5d6b4a" stroke="#e6f1f6" stroke-width="5"/><rect x="10" y="96" width="200" height="18" rx="9" fill="#46523a" stroke="#e6f1f6" stroke-width="4"/></svg>`,
  brush: (w = 200) => `<svg width="${w}" height="${w}" viewBox="0 0 200 200"><g transform="rotate(35 100 100)"><rect x="88" y="10" width="24" height="110" rx="8" fill="#c98a4b"/><rect x="84" y="116" width="32" height="24" fill="#9dbccd"/><path d="M84 140 H116 L110 190 H90Z" fill="#ff6b3d"/></g></svg>`,
  cake: (w = 200) => `<svg width="${w}" height="${w}" viewBox="0 0 200 200"><rect x="30" y="100" width="140" height="80" rx="8" fill="#e6f1f6"/><rect x="30" y="126" width="140" height="12" fill="#ff6b3d"/>${[70, 100, 130].map(x => `<rect x="${x - 4}" y="66" width="8" height="34" fill="#7fd6ff"/><path d="M${x} 50 Q${x + 8} 60 ${x} 66 Q${x - 8} 60 ${x} 50Z" fill="#ffcf5a"/>`).join('')}</svg>`,
});
const HOOK = (id, x, y) => `<circle id="${id}" cx="${x}" cy="${y}" r="13" fill="#5d7486" stroke="#e6f1f6" stroke-width="4"/>`;
function hooks(q, t, a) { for (let i = 0; i < 4; i++) { const k = p(t, a + i * .12, .2); const el = $(q + i); el.style.opacity = k; el.setAttribute('r', 13 * eb(k)); } sfx(q, { t: a, fx: 'tick' }); }
const PEOPLE = (q, x, y, n, w = 200, gap = 210) => [...Array(n)].map((_, i) => ICO(q + i, x + i * gap, y, I.people(w))).join('');
function crowd(q, t, a, n, step = .12) { for (let i = 0; i < n; i++) pop(q + i, t, a + i * step, .3, 40); }
function flip(f, b, t, a) { const k = p(t, a, .5); const sx = Math.max(.02, Math.abs(Math.cos(k * Math.PI))); $(f).style.transform = `scaleX(${sx})`; $(b).style.transform = `scaleX(${sx})`; $(f).style.opacity = k < .5 ? 1 : 0; $(b).style.opacity = k < .5 ? 0 : 1; if (t > a) sfx(f + 'fl', { t: a, fx: 'whoosh', g: .5 }); }

// 0 cold open
scene(TX('a0', 160, 190, 112, 'Monday · Aug 21, 1911') + ICO('a1', 160, 360, I.louvre(640)) + ST('a2', 300, 520, 'Closed', 80) + ICO('a3', 940, 330, I.smock(280)) + ICO('a4', 1320, 260, I.mona(260)) + TX('a5', 940, 860, 100, 'Out the ' + OR('door')),
  (t, w, s) => {
    glt('a0', t, s + .03); pop('a1', t, w('louvre') - .3, .35, 60); stp('a2', t, w('closed') + .1); pop('a3', t, w('smock') - .3, .35, 60); pop('a4', t, w('painting') - .3, .35, 60);
    const k = eo(p(t, w('walks'), 1)); $('a4').style.transform += ` translate(${k * 260}px,${-k * 30}px)`; if (t > w('walks')) $('a4').style.opacity = 1 - p(t, w('walks') + .5, .6);
    glt('a5', t, w('walks') - .2);
  });
// 1 unnoticed, police visit, not famous
scene(CLK('b0', 160, 190) + MO('b1', 160, 360, 26, 'BEFORE ANYONE NOTICES', 'color:#9dbccd') + TILE('b2', 160, 440, 520, 440, I.trunk(260), 'Police visit', 'THE PAINTING: FEET AWAY') +
  ICO('b3', 760, 200, I.mona(320)) + TX('b4', 1170, 250, 116, 'Mona Lisa') + TX('b5', 1170, 420, 70, 'Before 1911:', 'color:#9dbccd') + TX('b6', 1170, 510, 100, 'Not ' + OR('#1')),
  (t, w, s) => {
    pop('b0', t, s + .05, .3); const h = Math.floor(24 * eo(p(t, w('nobody'), 2.2))); $('b0t').textContent = (h >= 24 ? '24+' : h) + ' HRS'; sfx('b0', { t: w('nobody'), fx: 'rattle', d: 2.2 }); pop('b1', t, w('day') - .2, .3, 10);
    pop('b2', t, w('police') - .3, .35, 60); pop('b3', t, w('mona') - .5, .4, 60); glt('b4', t, w('mona') - .2); glt('b5', t, w('before') - .2); glt('b6', t, w('famous') - .3); sfx('b6', { t: w('famous'), fx: 'thump' });
  });
// 2 title
scene(CH('c0', 160, 170, '// This is the case of') + TX('c1', 150, 210, 170, 'The stolen ' + OR('Mona Lisa')) + ROW('c2', 'A handyman walks out', 160, 470) + ROW('c3', 'A poet is arrested', 160, 600) + ROW('c4', 'Picasso is questioned', 160, 730) + ICO('c5', 1360, 460, I.frame(300)),
  (t, w, s) => {
    pop('c0', t, s + .03); glt('c1', t, s + .15); rgb('c1', t - s < .6 ? 6 : 0); tk('c2', t, w('handyman')); tk('c3', t, w('poet')); tk('c4', t, w('picasso')); pop('c5', t, w('immortal') - .5, .4, 60);
  });
// 3 the painting
scene(DOC('d0', 160, 190, 940, 430, 'THE PAINTING', 'RECONSTRUCTION', [['ARTIST ', 'd0a', 1], ['BEGUN  ', 'd0b', 1], ['ON     ', 'd0c', 1], ['HEIGHT ', 'd0d', 1]]) + ICO('d1', 1260, 180, I.mona(320)) +
  TX('d2', 160, 720, 90, 'Italy → ' + OR('France') + ' → the Louvre') + MO('d3', 160, 850, 26, 'BROUGHT TO FRANCE BY LEONARDO HIMSELF', 'color:#9dbccd'),
  (t, w, s) => {
    pop('d0', t, s + .03, .35, 60); pop('d1', t, s + .25, .4, 60); ty('d0a', t, w('leonardo'), w('leonardo') + .7, 'LEONARDO DA VINCI'); ty('d0b', t, w('early'), w('early') + .6, 'EARLY 1500s');
    ty('d0c', t, w('poplar'), w('poplar') + .6, 'POPLAR WOOD'); ty('d0d', t, w('thirty'), w('thirty') + .8, '≈ 30 IN (77 CM)'); glt('d2', t, w('france') - .3); pop('d3', t, w('acquired') - .2, .3, 10);
  });
// 4 Baedeker
scene(ICO('e0', 160, 210, I.book(220, '#a3242b')) + ICO('e1', 440, 250, I.book(220, '#7a2a6a')) + PL('e3', 780, 190, 980, 250, 'BAEDEKER PARIS GUIDE · 1878', '1 paragraph', '#9dbccd', 100) +
  PL('e4', 780, 470, 980, 250, 'BAEDEKER PARIS GUIDE · 1907', '2 sentences', '#ff6b3d', 100) + TX('e5', 160, 800, 96, 'One of many · ' + OR('1,000+ rooms')),
  (t, w, s) => {
    pop('e0', t, s + .05, .35, 60); pop('e3', t, w('paragraph') - .4, .35, 40); pop('e1', t, w('1907') - .3, .35, 60); pop('e4', t, w('two') - .3, .35, 40); sfx('e4', { t: w('sentences'), fx: 'thump' }); glt('e5', t, w('thousand') - .4);
  });
// 5 guards and glass
scene(BIGN('f0', 160, 190, 'GUARDS · FEWER THAN', '#ff6b3d', 150, 660) + BIGN('f1', 880, 190, 'OBJECTS · ROUGHLY', '#7fd6ff', 150, 880) + MO('f2', 160, 480, 26, 'SOURCE: SMITHSONIAN MAGAZINE', 'color:#9dbccd') +
  ICO('f3', 160, 600, I.mail(240)) + TX('f4', 480, 640, 100, '1910: behind ' + OR('glass')) + ICO('f5', 1480, 560, I.glass(230)),
  (t, w, s) => {
    pop('f0', t, s + .05, .3); cnt('f0n', t, w('hundred'), 1, 0, 150); pop('f1', t, w('quarter') - .4, .3); cnt('f1n', t, w('quarter'), 1.2, 0, 250000); pop('f2', t, w('smithsonian') - .2, .3, 10);
    pop('f3', t, w('letter') - .3, .35, 50); glt('f4', t, w('glass') - .5); pop('f5', t, w('glass') - .2, .35, 60);
  });
// 6 Peruggia
scene(DOC('g0', 160, 190, 1040, 560, 'WORKER FILE', 'RECONSTRUCTION', [['NAME   ', 'g0a', 1], ['BORN   ', 'g0b', 1], ['HEIGHT ', 'g0c', 1], ['JOB    ', 'g0d', 1]]) + ICO('g1', 1340, 190, I.person(300)) +
  ICO('g2', 1400, 560, I.glass(170)) + TX('g3', 160, 830, 100, 'He built the ' + OR('glass case')),
  (t, w, s) => {
    pop('g0', t, s + .03, .35, 60); ty('g0a', t, w('vincenzo'), w('vincenzo') + .8, 'VINCENZO PERUGGIA'); ty('g0b', t, w('born'), w('born') + .8, '1881 · NORTH OF MILAN');
    ty('g0c', t, w('five'), w('five') + .6, '≈ 5 FT 3 IN'); ty('g0d', t, w('paris'), w('paris') + .6, 'GLAZING CREW'); pop('g1', t, w('italian') - .3, .35, 60); pop('g2', t, w('glass') - .3, .35, 50); glt('g3', t, w('case') - .4);
  });
// 7 he knew
scene(ROW('h0', 'How it was mounted', 160, 190) + ROW('h1', 'How the case came off', 160, 320) + ROW('h2', 'How the staff dressed', 160, 450) + ICO('h3', 1240, 200, I.smock(400)) +
  TX('h4', 160, 690, 110, 'Nobody looks ' + OR('twice')),
  (t, w, s) => { tk('h0', t, w('mounted')); tk('h1', t, w('case')); tk('h2', t, w('dressed')); pop('h3', t, w('smocks') - .3, .35, 60); glt('h4', t, w('twice') - .5); });
// 8 the morning: accounts differ
scene(CH('i0', 160, 170, '// Monday · closed for cleaning') + CLK('i1', 160, 230) + TILE('i2', 160, 450, 520, 450, I.door(150), 'His account', 'WALKED IN ≈ 7 AM') +
  TILE('i3', 720, 450, 520, 450, I.lock(140), 'Other accounts', 'HID OVERNIGHT') + TILE('i4', 1280, 450, 480, 450, I.people(220), 'Helpers?', 'SOME HISTORIANS') + ST('i5', 1290, 250, 'Disputed', 84),
  (t, w, s) => {
    pop('i0', t, s + .03); pop('i1', t, w('seven') - .4, .3); const m = 55 + Math.floor(5 * p(t, w('seven') - .4, 1)); $('i1t').textContent = m < 60 ? '06:' + m : '07:00'; sfx('i1', { t: w('seven'), fx: 'tick' });
    pop('i2', t, w('account') - .3, .35, 60); pop('i3', t, w('storeroom') - .3, .35, 60); pop('i4', t, w('workmen') - .3, .35, 60); stp('i5', t, w('argued') + .1, -7);
  });
// 9 Salon Carré
scene(CH('j0', 160, 170, '// The Salon Carré') + SVG(`<rect x="760" y="190" width="940" height="780" fill="#0e2232" stroke="#1b3447" stroke-width="4"/><rect x="760" y="900" width="940" height="70" fill="#132a3b"/>` + HOOK('j1h0', 1060, 262) + HOOK('j1h1', 1380, 262) + HOOK('j1h2', 1060, 686) + HOOK('j1h3', 1380, 686)) +
  ICO('j2', 1060, 250, I.mona(320)) + TX('j3', 160, 260, 96, '4 iron pegs') + TX('j4', 160, 400, 96, 'Empty ' + OR('gallery')) + TX('j5', 160, 540, 110, 'Lifted. ' + OR('Gone.')),
  (t, w, s) => {
    pop('j0', t, s + .03); hooks('j1h', t, w('four') - .2); glt('j3', t, w('four') - .2); glt('j4', t, w('empty') - .3);
    pop('j2', t, s + .1, .35, 40); const k = eo(p(t, w('lifted'), .8)); $('j2').style.transform = `translateY(${-70 * k}px)`; if (t > w('lifted')) $('j2').style.opacity = 1 - p(t, w('walked') - .2, .5);
    glt('j5', t, w('lifted') - .2); sfx('j5', { t: w('walked'), fx: 'whoosh', g: .6 });
  });
// 10 staircase: glass and frame left behind
scene(CH('k0', 160, 170, '// A service staircase') + SVG(`<path d="M160 960 H360 V900 H560 V840 H760 V780 H960" fill="none" stroke="#1b3447" stroke-width="10"/>`) + ICO('k1', 160, 230, I.glass(210)) + ICO('k2', 430, 230, I.frame(210)) +
  ST('k6', 190, 470, 'Left behind', 64) + ICO('k3', 1360, 210, I.mona(300, false)) + TX('k4', 160, 640, 100, 'Just a ' + OR('wooden panel')) + MO('k5', 160, 780, 30, '≈ 77 × 53 CM · SMALL ENOUGH TO CARRY', 'color:#9dbccd'),
  (t, w, s) => {
    pop('k0', t, s + .03); pop('k1', t, w('glass') - .3, .35, 60); pop('k2', t, w('frame') - .3, .35, 60); stp('k6', t, w('behind') + .05, -6); pop('k3', t, w('without') - .2, .4, 60);
    $('k3').style.transform += ` rotate(${Math.sin(t * 1.5) * 2}deg)`; glt('k4', t, w('wooden') - .3); pop('k5', t, w('wrap') - .3, .3, 10);
  });
// 11 the plumber
scene(ICO('l0', 160, 210, I.door(320)) + ST('l1', 170, 620, 'Locked', 90) + TX('l3', 720, 210, 100, 'No key<div class="strike" id="l3s"></div>', 'color:#9dbccd') + ICO('l4', 1340, 190, I.wrench(340)) +
  TX('l5', 720, 560, 110, 'A ' + OR('plumber')) + TX('l6', 720, 700, 100, 'Opened it for him'),
  (t, w, s) => {
    pop('l0', t, s + .03, .35, 50); stp('l1', t, w('locked') + .1, -6); glt('l3', t, w('key') - .3); strike('l3s', t, w('key') + .2); pop('l4', t, w('plumber') - .3, .35, 60);
    glt('l5', t, w('plumber') - .2); glt('l6', t, w('opened') - .3); const d = eo(p(t, w('opened'), .6)); $('l0').style.transform += ` perspective(900px) rotateY(${-55 * d}deg)`; $('l0').style.transformOrigin = '0 50%'; sfx('l0', { t: w('opened'), fx: 'thump', g: .6 });
  });
// 12 out into Paris
scene(ICO('m0', 160, 220, I.louvre(560)) + ARW('m1', 780, 330, 1260, 330, '#ff6b3d') + ICO('m2', 1300, 210, I.house(400)) + LBL('m3', 1300, 500, '10TH ARRONDISSEMENT', 30) +
  ROW('m4', 'No alarm', 160, 620, true) + ROW('m5', 'No chase', 160, 750, true) + TX('m6', 900, 690, 110, 'He went ' + OR('home')),
  (t, w, s) => {
    pop('m0', t, s + .03, .35, 50); draw('m1', t, w('streets'), .8); pop('m2', t, w('home') - .4, .35, 60); pop('m3', t, w('tenth') - .2, .3, 10); tk('m4', t, w('alarm'), true); tk('m5', t, w('chase'), true); glt('m6', t, w('home') - .3);
  });
// 13 nobody noticed
scene(CH('n0', 160, 170, '// Inside the museum') + ICO('n1', 160, 240, I.camera(320)) + MO('n2', 160, 530, 34, 'ASSUMED: AT THE PHOTOGRAPHERS', 'color:#ff6b3d') +
  CLK('n3', 1120, 240) + LBL('n5', 1120, 420, 'NOBODY CHECKS', 30) + TX('n4', 160, 680, 110, 'Hours go by. ' + OR('Nothing.')),
  (t, w, s) => {
    pop('n0', t, s + .03); pop('n1', t, w('photographed') - .3, .35, 60); pop('n2', t, w('assumed') - .2, .3, 10); pop('n3', t, w('afternoon') - .4, .3);
    $('n3t').textContent = t < w('night') - .1 ? 'MON 15:00' : t < w('tuesday') - .1 ? 'MON 23:00' : 'TUE 09:00'; sfx('n3a', { t: w('night') - .1, fx: 'tick' }); sfx('n3b', { t: w('tuesday') - .1, fx: 'tick' });
    pop('n5', t, w('night'), .3, 10); glt('n4', t, w('tuesday') + .3);
  });
// 14 discovery
scene(CLK('o0', 160, 190) + TILE('o1', 160, 400, 480, 480, I.brush(170), 'A visiting painter', 'ASKS A GUARD') + TILE('o2', 690, 400, 480, 480, I.camera(200), 'Photographers', "\"WE DON'T HAVE IT\"") +
  TILE('o3', 1220, 400, 540, 480, I.glass(150), 'Empty glass case', 'IN THE STAIRWELL') + ST('o4', 1260, 230, 'Missing', 84),
  (t, w, s) => {
    pop('o0', t, s + .03, .3); $('o0t').textContent = 'TUE 12:00'; pop('o1', t, w('painter') - .3, .35, 60); pop('o2', t, w('photographers') - .3, .35, 60); pop('o3', t, w('empty') - .3, .35, 60); stp('o4', t, w('stairwell') + .1, -7);
  });
// 15 official + manhunt
scene(TX('p0', 160, 190, 120, 'Official: ' + OR('gone')) + RING('p1', 160, 400, '#ff6b3d', 'DAYS CLOSED') + BIGN('p2', 560, 400, 'DETECTIVES · AROUND', '#7fd6ff', 150, 600) +
  ROW('p3', 'Cars checked', 1230, 400, false, 58) + ROW('p4', 'Ship passengers', 1230, 530, false, 58),
  (t, w, s) => {
    glt('p0', t, s + .03); pop('p1', t, w('week') - .4, .3); ringSet('p1', t, w('week') - .3, .8, 7, 7); pop('p2', t, w('sixty') - .4, .3); cnt('p2n', t, w('sixty'), 1, 0, 60); tk('p3', t, w('cars')); tk('p4', t, w('ship'));
  });
// 16 newspapers + theories
scene(ICO('q0', 160, 200, I.news(380)) + Q('q1', 620, 190, 1140, 300, 'THE NEW YORK TIMES · 1911') + ROW('q2', 'A rich American collector', 160, 590, false, 56) + ROW('q3', 'A German plot', 160, 710, false, 56) +
  ROW('q4', 'A museum hoax', 160, 830, false, 56) + ST('q5', 1220, 690, 'Theories', 84),
  (t, w, s) => {
    pop('q0', t, s + .03, .35, 60); pop('q1', t, w('new') - .3, .35, 40); ty('q1t', t, w('amateur') - .1, w('amateur') + 1.4, '"...amateur Sherlock Holmeses"');
    tk('q2', t, w('american')); tk('q3', t, w('german')); tk('q4', t, w('hoax')); stp('q5', t, w('hoax') + .4, -6);
  });
// 17 the poet
scene(CH('r0', 160, 170, '// September 7, 1911') + ST('r1', 170, 240, 'Arrested', 100) + TX('r3', 160, 450, 130, 'Not a thief.') + TX('r4', 160, 610, 150, 'A ' + OR('poet')) +
  ICO('r2', 1300, 220, I.quill(400)) + MO('r5', 160, 820, 34, 'GUILLAUME APOLLINAIRE', 'color:#e6f1f6') + MO('r6', 160, 880, 28, 'HAD ONCE CALLED FOR THE LOUVRE TO BE BURNED', 'color:#9dbccd'),
  (t, w, s) => {
    pop('r0', t, s + .03); stp('r1', t, w('suspect') - .2, -6); glt('r3', t, w('thief') - .3); glt('r4', t, w('poet') - .3); pop('r2', t, w('poet') - .2, .35, 60); pop('r5', t, w('guillaume') - .2, .3, 10); pop('r6', t, w('burned') - .5, .3, 10);
  });
// 18 statuettes, Picasso
scene(ICO('u0', 160, 220, I.statue(170)) + ICO('u1', 370, 260, I.statue(140)) + LBL('u6', 160, 540, 'STOLEN STATUETTES', 30) + ARW('u2', 600, 400, 880, 400, '#ff6b3d') +
  TILE('u3', 920, 190, 500, 440, I.person(200), 'Pablo Picasso', 'QUESTIONED') + TX('u4', 160, 720, 100, 'Nothing to do with it') + ST('u5', 1260, 700, 'Released', 90),
  (t, w, s) => {
    pop('u0', t, w('statues') - .4, .35, 60); pop('u1', t, w('statues') - .2, .35, 60); pop('u6', t, w('statues'), .3, 10); draw('u2', t, w('sold')); pop('u3', t, w('picasso') - .3, .35, 60);
    glt('u4', t, w('neither') - .2); stp('u5', t, w('released') + .1, -6);
  });
// 19 the fingerprint
scene(ICO('v0', 160, 200, I.glass(300)) + ICO('v1', 230, 300, I.fprint(160, '#ff6b3d')) + ARW('v2', 520, 480, 860, 480) +
  DOC('v3', 900, 190, 860, 480, 'POLICE RECORD', 'PARIS · 1908–09', [['NAME   ', 'v3a', 1], ['PRINTS ', 'v3b', 1], ['PHOTO  ', 'v3c', 1]]) + TX('v4', 160, 760, 100, 'Evidence in ' + OR('plain sight')),
  (t, w, s) => {
    pop('v0', t, s + .03, .35, 60); pop('v1', t, w('fingerprint') - .2, .35, 20); draw('v2', t, w('prints') - .3); pop('v3', t, w('prints') - .2, .35, 50);
    ty('v3a', t, w('peruggia'), w('peruggia') + .6, 'PERUGGIA, V.'); ty('v3b', t, w('file'), w('file') + .5, 'ON FILE'); ty('v3c', t, w('arrest'), w('arrest') + .5, 'ON FILE'); glt('v4', t, w('plain') - .4);
  });
// 20 never matched
scene(PL('x0', 160, 190, 820, 270, 'FILED MAINLY BY', 'Body measurements', '#ff6b3d', 80) + PL('x1', 160, 500, 820, 270, 'NOT BY', 'Fingerprints', '#9dbccd', 80) + ICO('x2', 1120, 210, I.ruler(320)) +
  ICO('x3', 1460, 190, I.fprint(200)) + ST('x4', 1120, 560, 'No match', 100) + MO('x5', 160, 840, 26, 'THE BERTILLON SYSTEM · PARIS POLICE IDENTIFICATION', 'color:#9dbccd'),
  (t, w, s) => {
    pop('x2', t, w('bertillon') - .3, .35, 60); pop('x5', t, w('bertillon'), .3, 10); pop('x0', t, w('measurements') - .5, .35, 40); pop('x1', t, w('fingerprints') - .5, .35, 40); pop('x3', t, w('print') - .3, .35, 40); stp('x4', t, w('nowhere') - .1, -7);
  });
// 21 police at his door
scene(ICO('y0', 160, 210, I.door(240)) + Q('y1', 520, 190, 1240, 260, 'HIS STORY · AS REPORTED') + TX('y3', 160, 620, 100, 'They ' + OR('believed') + ' him') + ICO('y2', 1240, 560, I.trunk(460)) +
  MO('y4', 160, 780, 32, 'THE PAINTING: IN THAT ROOM', 'color:#ff6b3d') + SVG(`<circle id="y5" cx="1470" cy="740" r="0" fill="none" stroke="#ff6b3d" stroke-width="6"/>`),
  (t, w, s) => {
    pop('y0', t, s + .03, .35, 60); pop('y1', t, w('overslept') - .5, .35, 30); ty('y1t', t, w('overslept') - .2, w('overslept') + 1, 'Overslept, after a night of drinking');
    glt('y3', t, w('believed') - .3); pop('y2', t, w('painting') - .4, .35, 60); pop('y4', t, w('whole') - .4, .3, 10); pulse('y5', t, w('painting'), 30, 260);
  });
// 22 crowds at the empty wall
scene(CH('z0', 160, 170, '// The Louvre reopens') + SVG(`<rect x="760" y="190" width="940" height="560" fill="#0e2232" stroke="#1b3447" stroke-width="4"/><rect id="z1" x="1070" y="250" width="320" height="440" fill="#132a3b" stroke="#9dbccd" stroke-width="4" stroke-dasharray="16 12"/>` + HOOK('z1h0', 1084, 264) + HOOK('z1h1', 1376, 264) + HOOK('z1h2', 1084, 676) + HOOK('z1h3', 1376, 676)) +
  PEOPLE('z2', 760, 770, 4, 220, 240) + TX('z3', 160, 250, 100, 'Thousands') + TX('z4', 160, 370, 100, 'came to see') + TX('z5', 160, 490, 120, OR('nothing')) + LBL('z6', 160, 680, 'IN THE CROWD: FRANZ KAFKA', 28),
  (t, w, s) => {
    pop('z0', t, s + .03); glt('z3', t, w('thousands') - .2); crowd('z2', t, w('lined') - .2, 4); glt('z4', t, w('stare') - .3); glt('z5', t, w('empty') - .3); hooks('z1h', t, w('hooks') - .4); pop('z6', t, w('kafka') - .3, .3, 10);
  });
// 23 everywhere
scene(TILE('aa0', 160, 200, 370, 380, I.mail(170), 'Postcards') + TILE('aa1', 570, 200, 370, 380, I.news(190), 'Front pages') + TILE('aa2', 980, 200, 370, 380, I.mic(130), 'Cabaret songs') +
  TILE('aa3', 1390, 200, 370, 380, I.film(190), 'A short film') + TX('aa4', 160, 690, 100, 'Everyone knew ' + OR('her face')) + MO('aa5', 160, 830, 30, 'AND MOST HAD NEVER SEEN HER', 'color:#9dbccd'),
  (t, w, s) => {
    pop('aa0', t, w('postcards') - .3, .35, 60); pop('aa1', t, w('front') - .3, .35, 60); pop('aa2', t, w('cabaret') - .3, .35, 60); pop('aa3', t, w('film') - .3, .35, 60); glt('aa4', t, w('exactly') - .4); pop('aa5', t, w('never') - .2, .3, 10);
  });
// 24 28 months in a trunk, the letter
scene(RING('ab0', 160, 230, '#ff6b3d', 'MONTHS HIDDEN') + ICO('ab1', 540, 200, I.trunk(520, true)) + LBL('ab6', 600, 610, 'FALSE BOTTOM', 30, 'color:#ff6b3d') + TX('ab3', 1200, 200, 90, 'Late 1913') +
  ICO('ab2', 1200, 340, I.mail(260)) + LBL('ab4', 1200, 540, 'TO: ALFREDO GERI · FLORENCE', 26) + TX('ab5', 160, 760, 110, 'Signed: ' + OR('"Leonardo"')),
  (t, w, s) => {
    pop('ab0', t, s + .05, .3); ringSet('ab0', t, w('twenty') - .2, 1.2, 28, 28); pop('ab1', t, w('trunk') - .3, .35, 60); pop('ab6', t, w('false') - .2, .3, 10); glt('ab3', t, w('late') - .2);
    pop('ab2', t, w('wrote') - .3, .35, 50); pop('ab4', t, w('geri') - .3, .3, 10); glt('ab5', t, w('signed') - .2); sfx('ab5', { t: w('leonardo'), fx: 'thump' });
  });
// 25 Florence hotel room
scene(SVG(`<path d="M520 560 L580 470 L640 560Z M590 560 L660 440 L730 560Z M670 560 L730 480 L790 560Z" fill="#1b3447"/>` + LINE('ac0', 'M330 330 C 480 420, 700 640, 880 820', '#ff6b3d', 8) + DOT('ac1', [330, 330]) + DOT('ac2', [880, 820])) +
  LBL('ac3', 190, 250, 'PARIS', 34) + LBL('ac4', 800, 860, 'FLORENCE', 34) + ICO('ac5', 300, 300, I.train(180)) + MO('ac9', 470, 580, 24, 'ALPS', 'color:#5d7486') +
  TILE('ac6', 1150, 190, 610, 380, I.trunk(240, true), 'A hotel room', 'FLORENCE · DEC 10, 1913') + TILE('ac7', 1150, 610, 610, 300, I.people(200), 'Geri + Poggi', 'DEALER + UFFIZI DIRECTOR') + MO('ac8', 1150, 950, 30, 'UNWRAPPED FROM RED SILK', 'color:#ff3b47'),
  (t, w, s) => {
    pop('ac1', t, s + .03, .3, 0); pop('ac3', t, s + .05, .3, 10); drawP('ac0', t, w('arrived') - .4, 1.4); const k = eo(p(t, w('arrived') - .4, 1.4)); $('ac5').style.left = lerp(300, 820, k) + 'px'; $('ac5').style.top = lerp(270, 740, k) + 'px';
    pop('ac5', t, w('arrived') - .5, .3, 0); if (t > w('arrived') - .4 && t < w('arrived') + 1) sfx('ac5', { t: w('arrived') - .4, fx: 'rattle', d: 1.4 }); pop('ac2', t, w('florence') - .2, .3, 0); pop('ac4', t, w('florence'), .3, 10);
    pop('ac9', t, s + .2, .3, 0); pop('ac6', t, w('hotel') - .3, .35, 60); pop('ac7', t, w('geri') - .3, .35, 60); pop('ac8', t, w('silk') - .4, .3, 10);
  });
// 26 authenticated, price, arrest
scene(ICO('ad0', 160, 200, I.mona(280)) + ICO('ad1', 160, 200, I.back(280)) + ST('ad7', 190, 440, 'Real', 80) + BIGN('ad2', 560, 190, 'ASKING PRICE · LIRE', '#ff6b3d', 150, 760) +
  ROW('ad3', 'Taken to the Uffizi', 560, 500, false, 56) + ROW('ad4', 'Police called', 560, 620, false, 56) + CH('ad5', 560, 770, '// December 11, 1913') + ST('ad6', 560, 820, 'Arrested', 100) + MO('ad8', 160, 620, 24, "THE LOUVRE'S MARKS", 'color:#9dbccd'),
  (t, w, s) => {
    $('ad0').style.opacity = 1; flip('ad0', 'ad1', t, w('turned')); pop('ad8', t, w('markings') - .2, .3, 10); stp('ad7', t, w('real') + .05, -9); pop('ad2', t, w('asked') - .3, .3); cnt('ad2n', t, w('five'), 1.2, 0, 500000);
    tk('ad3', t, w('uffizi')); tk('ad4', t, w('police')); pop('ad5', t, w('december') - .2, .3, 10); stp('ad6', t, w('arrested') + .1, -6);
  });
// 27 the motive vs the record
scene(TX('ae0', 160, 190, 100, 'His claim: for ' + OR('Italy')) + ROW('ae1', '"Napoleon looted it"', 160, 340, true, 64) + TX('ae2', 160, 520, 90, 'The record:', 'color:#9dbccd') +
  ROW('ae3', 'Leonardo brought it to France', 160, 640, false, 60) + ROW('ae4', 'The French king acquired it', 160, 770, false, 60) + ICO('ae6', 1420, 220, I.mona(300)),
  (t, w, s) => {
    glt('ae0', t, w('italy') - .5); pop('ae6', t, s + .2, .4, 60); tk('ae1', t, w('looted'), true); glt('ae2', t, w('never') - .3); tk('ae3', t, w('brought')); tk('ae4', t, w('acquired'));
  });
// 28 money, the sentence
scene(ICO('af1', 1300, 190, I.mail(220)) + LBL('af2', 1270, 360, 'LETTERS TO HIS FATHER', 28) + MO('af3', 1270, 430, 28, 'HE HOPED FOR MONEY', 'color:#ff6b3d') + ICO('af5', 1300, 560, I.people(300)) + LBL('af6', 1290, 760, 'MANY ITALIANS CHEERED', 28) +
  DOC('af0', 160, 190, 1020, 500, 'TRIBUNAL · FLORENCE', '1914 · RECONSTRUCTION', [['SENTENCE ', 'af0a', 1], ['APPEAL   ', 'af0b', 1], ['RESULT   ', 'af0c', 1]]) + TX('af4', 160, 800, 110, 'He walked ' + OR('free')),
  (t, w, s) => {
    pop('af1', t, w('letters') - .3, .35, 50); pop('af2', t, w('father') - .2, .3, 10); pop('af3', t, w('rich') - .3, .3, 10); pop('af5', t, w('cheered') - .3, .35, 50); pop('af6', t, w('cheered'), .3, 10);
    pop('af0', t, w('sentenced') - .5, .35, 50); ty('af0a', t, w('sentenced'), w('sentenced') + .9, '1 YEAR 15 DAYS'); ty('af0b', t, w('appeal'), w('appeal') + .7, '≈ 7 MONTHS'); ty('af0c', t, w('already'), w('already') + .6, 'RELEASED');
    glt('af4', t, w('free') - .5);
  });
// 29 the Valfierno myth
scene(CH('ag0', 160, 170, '// 1932 · an American magazine story') + [...Array(6)].map((_, i) => ICO('ag' + (10 + i), 160 + i * 170, 240, I.mona(130))).join('') + MO('ag1', 160, 470, 34, '"THE MARQUÉS DE VALFIERNO" · 6 FAKES', 'color:#9dbccd') +
  ST('ag2', 1240, 300, 'No evidence', 84) + TX('ag4', 160, 580, 100, 'A great ' + OR('story')) + ROW('ag3', 'Copies ever found: 0', 160, 740, true, 64),
  (t, w, s) => {
    pop('ag0', t, s + .03); for (let i = 0; i < 6; i++) { pop('ag' + (10 + i), t, w('six') + i * .12, .3, 40); } sfx('ag10', { t: w('six'), fx: 'tick' }); pop('ag1', t, w('marqu') - .2, .3, 10);
    glt('ag4', t, w('great') - .3); stp('ag2', t, w('evidence') + .05, -7); tk('ag3', t, w('none'), true); if (t > w('none')) dim(['ag10', 'ag11', 'ag12', 'ag13', 'ag14', 'ag15'], t, w('none'), .2);
  });
// 30 back to the Louvre
scene(CH('ah0', 160, 170, '// Florence · Rome · Milan') + ICO('ah1', 160, 260, I.louvre(580)) + LBL('ah2', 160, 520, 'BACK: JANUARY 1914', 34) + BIGN('ah3', 820, 190, 'VISITORS · FIRST 2 DAYS', '#ff6b3d', 150, 940) +
  TX('ah4', 820, 540, 90, 'Today: ' + OR('millions') + ' a year') + PEOPLE('ah5', 820, 700, 4, 200, 230),
  (t, w, s) => {
    pop('ah0', t, s + .03); pop('ah1', t, w('returned') - .3, .35, 60); pop('ah2', t, w('january') - .2, .3, 10); pop('ah3', t, w('first') - .4, .3); cnt('ah3n', t, w('hundred'), 1.2, 0, 100000, v => num(v) + '+');
    glt('ah4', t, w('today') - .2); crowd('ah5', t, w('line') - .3, 4);
  });
// 31 what became of him, what is unknown
scene(TILE('ai0', 160, 200, 460, 420, I.helmet(220), 'World War I', 'ITALIAN ARMY') + TILE('ai1', 680, 200, 460, 420, I.brush(170), 'Painter-decorator', 'BACK IN FRANCE') +
  TILE('ai2', 1200, 200, 560, 420, I.cake(180), 'Died 1925', 'ON HIS 44TH BIRTHDAY') + TX('ai3', 160, 700, 100, 'Alone? And why?') + ICO('ai4', 1480, 660, I.qmark(240)) + MO('ai5', 160, 850, 30, 'NEVER FULLY SETTLED', 'color:#ff6b3d'),
  (t, w, s) => {
    pop('ai0', t, w('war') - .4, .35, 60); pop('ai1', t, w('decorator') - .4, .35, 60); pop('ai2', t, w('died') - .3, .35, 60); glt('ai3', t, w('alone') - .3); pop('ai4', t, w('planned') - .3, .35, 40); pop('ai5', t, w('settled') - .3, .3, 10);
  });
// 32 the twist
scene(TX('aj0', 160, 190, 90, 'He wanted to take her home', 'color:#9dbccd') + TX('aj1', 160, 320, 130, 'He gave her to') + TX('aj2', 160, 470, 180, OR('the world')) + ICO('aj3', 1330, 190, I.mona(360)) +
  TX('aj4', 160, 780, 100, 'The most famous painting on ' + OR('Earth')),
  (t, w, s) => {
    glt('aj0', t, s + .03); glt('aj1', t, w('instead') - .2); glt('aj2', t, w('world') - .3); pop('aj3', t, w('world') - .2, .4, 60); $('aj3').style.filter = `drop-shadow(0 0 ${20 + 20 * Math.sin(t * 3)}px rgba(255,107,61,.5))`;
    glt('aj4', t, w('famous') - .4); sfx('aj4', { t: w('earth'), fx: 'thump' });
  });
// 33 CTA
scene(TILE('ak0', 160, 200, 500, 500, I.wrench(190), 'The plumber<br>at the door') + TILE('ak1', 710, 200, 500, 500, I.quill(200), 'The poet<br>arrested') + TILE('ak2', 1260, 200, 500, 500, I.trunk(260), 'The trunk<br>in the room') +
  TX('ak3', 160, 780, 110, 'Tell me in the ' + OR('comments')) + MO('ak4', 160, 930, 30, 'SOURCES IN THE DESCRIPTION', 'color:#9dbccd'),
  (t, w, s) => {
    pop('ak0', t, s + .05, .35, 70); pop('ak1', t, w('poet') - .3, .35, 70); pop('ak2', t, w('trunk') - .3, .35, 70); glt('ak3', t, w('comments') - .4); pop('ak4', t, w('sources') - .2, .3, 10);
  });
