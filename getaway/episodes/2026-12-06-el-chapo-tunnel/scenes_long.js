// ---- El Chapo's tunnel (2015) · all drawn by code
Object.assign(I, {
  prison: (w = 400) => `<svg width="${w}" height="${w * .65}" viewBox="0 0 400 260"><rect x="20" y="120" width="360" height="130" fill="#132a3b" stroke="#e6f1f6" stroke-width="6"/><path d="M20 116 ${[...Array(18)].map((_, i) => `L${30 + i * 20} ${i % 2 ? 116 : 104}`).join(' ')} L380 116" fill="none" stroke="#9dbccd" stroke-width="4"/><rect x="30" y="40" width="50" height="210" fill="#0d2233" stroke="#e6f1f6" stroke-width="6"/><rect x="320" y="40" width="50" height="210" fill="#0d2233" stroke="#e6f1f6" stroke-width="6"/><path d="M22 44 L55 14 L88 44Z M312 44 L345 14 L378 44Z" fill="#ff6b3d"/><rect x="130" y="80" width="140" height="170" fill="#0d2233" stroke="#9dbccd" stroke-width="5"/>${[0, 1, 2].map(r => [0, 1, 2].map(c => `<rect x="${150 + c * 40}" y="${100 + r * 45}" width="22" height="28" fill="#06131f" stroke="#9dbccd" stroke-width="3"/>`).join('')).join('')}</svg>`,
  cam: (w = 240) => `<svg width="${w}" height="${w * .67}" viewBox="0 0 240 160"><rect x="40" y="128" width="60" height="16" fill="#9dbccd"/><line x1="70" y1="128" x2="70" y2="96" stroke="#9dbccd" stroke-width="10"/><g transform="rotate(14 120 70)"><rect x="40" y="40" width="150" height="62" rx="10" fill="#e6f1f6"/><rect x="186" y="50" width="30" height="42" fill="#9dbccd"/><circle cx="201" cy="71" r="13" fill="#06131f"/></g><circle cx="64" cy="58" r="8" fill="#ff3b47"/></svg>`,
  shower: (w = 200) => `<svg width="${w}" height="${w * 1.2}" viewBox="0 0 200 240"><path d="M150 10 V50 Q150 70 130 70 H95" fill="none" stroke="#e6f1f6" stroke-width="10"/><path d="M60 64 H124 L112 88 H72Z" fill="#9dbccd"/>${[0, 1, 2, 3, 4].map(i => `<line x1="${74 + i * 9}" y1="100" x2="${70 + i * 10}" y2="180" stroke="#7fd6ff" stroke-width="4" stroke-dasharray="10 12"/>`).join('')}<rect x="20" y="196" width="160" height="34" fill="#1b3447"/><ellipse cx="100" cy="212" rx="34" ry="10" fill="#000" stroke="#ff6b3d" stroke-width="4"/></svg>`,
  watch: (w = 240) => `<svg width="${w}" height="${w * 1.25}" viewBox="0 0 240 300"><rect x="80" y="0" width="80" height="90" rx="10" fill="#1b3447"/><rect x="80" y="210" width="80" height="90" rx="10" fill="#1b3447"/><circle cx="120" cy="150" r="82" fill="#132a3b" stroke="#e6f1f6" stroke-width="8"/><circle cx="120" cy="150" r="64" fill="#06131f"/>${[...Array(12)].map((_, i) => `<line x1="120" y1="92" x2="120" y2="${i % 3 ? 100 : 106}" stroke="#9dbccd" stroke-width="4" transform="rotate(${i * 30} 120 150)"/>`).join('')}<line x1="120" y1="150" x2="120" y2="112" stroke="#e6f1f6" stroke-width="6"/><line x1="120" y1="150" x2="150" y2="160" stroke="#e6f1f6" stroke-width="5"/><path d="M120 158 a16 16 0 0 1 16 16 c0 13 -16 28 -16 28 c0 0 -16 -15 -16 -28 a16 16 0 0 1 16 -16z" fill="#ff6b3d"/><circle cx="120" cy="174" r="6" fill="#06131f"/><rect x="202" y="140" width="12" height="20" rx="3" fill="#9dbccd"/></svg>`,
  moto: (w = 300) => `<svg width="${w}" height="${w * .5}" viewBox="0 0 300 150"><line x1="0" y1="142" x2="300" y2="142" stroke="#9dbccd" stroke-width="6"/>${[...Array(8)].map((_, i) => `<rect x="${8 + i * 38}" y="136" width="18" height="12" fill="#5d7486"/>`).join('')}<circle cx="70" cy="108" r="28" fill="none" stroke="#e6f1f6" stroke-width="9"/><circle cx="215" cy="108" r="28" fill="none" stroke="#e6f1f6" stroke-width="9"/><path d="M70 108 L118 68 H182 L215 108" fill="none" stroke="#ff6b3d" stroke-width="11" stroke-linejoin="round"/><rect x="118" y="54" width="62" height="15" rx="7" fill="#e6f1f6"/><path d="M182 68 L196 36 H220" fill="none" stroke="#e6f1f6" stroke-width="7"/><rect x="130" y="76" width="44" height="26" rx="5" fill="#9dbccd"/></svg>`,
  ladder: (h = 300) => `<svg width="${h * .4}" height="${h}" viewBox="0 0 120 300"><line x1="20" y1="0" x2="20" y2="300" stroke="#c98a4b" stroke-width="10"/><line x1="100" y1="0" x2="100" y2="300" stroke="#c98a4b" stroke-width="10"/>${[...Array(9)].map((_, i) => `<line x1="20" y1="${20 + i * 33}" x2="100" y2="${20 + i * 33}" stroke="#c98a4b" stroke-width="8"/>`).join('')}</svg>`,
  tv: (w = 240) => `<svg width="${w}" height="${w * .8}" viewBox="0 0 240 192"><line x1="90" y1="4" x2="120" y2="30" stroke="#9dbccd" stroke-width="5"/><line x1="150" y1="4" x2="120" y2="30" stroke="#9dbccd" stroke-width="5"/><rect x="10" y="30" width="220" height="140" rx="14" fill="#132a3b" stroke="#e6f1f6" stroke-width="6"/><rect x="28" y="46" width="184" height="108" rx="6" fill="#7fd6ff" opacity=".35"/><rect x="40" y="60" width="70" height="12" fill="#e6f1f6" opacity=".7"/><rect x="40" y="82" width="120" height="10" fill="#e6f1f6" opacity=".5"/><rect x="80" y="172" width="80" height="14" fill="#9dbccd"/></svg>`,
  radio: (w = 160) => `<svg width="${w}" height="${w * 1.9}" viewBox="0 0 160 304"><rect x="34" y="0" width="16" height="96" rx="6" fill="#9dbccd"/><rect x="15" y="84" width="130" height="214" rx="18" fill="#132a3b" stroke="#e6f1f6" stroke-width="6"/><rect x="35" y="108" width="90" height="46" rx="6" fill="#ff6b3d"/>${[0, 1, 2, 3, 4].map(i => `<line x1="38" y1="${186 + i * 20}" x2="122" y2="${186 + i * 20}" stroke="#9dbccd" stroke-width="6" stroke-linecap="round"/>`).join('')}</svg>`,
  house: (w = 300) => `<svg width="${w}" height="${w * .66}" viewBox="0 0 300 200"><rect x="20" y="60" width="260" height="132" fill="#4a5963" stroke="#e6f1f6" stroke-width="5"/>${[0, 1, 2, 3, 4].map(r => `<line x1="20" y1="${82 + r * 22}" x2="280" y2="${82 + r * 22}" stroke="#2b3840" stroke-width="3"/>` + [...Array(6)].map((_, c) => `<line x1="${(r % 2 ? 42 : 64) + c * 44}" y1="${60 + r * 22}" x2="${(r % 2 ? 42 : 64) + c * 44}" y2="${82 + r * 22}" stroke="#2b3840" stroke-width="3"/>`).join('')).join('')}${[40, 100, 160, 220, 266].map(x => `<line x1="${x}" y1="60" x2="${x}" y2="24" stroke="#c98a4b" stroke-width="5"/>`).join('')}<rect x="120" y="118" width="60" height="74" fill="#06131f"/></svg>`,
  cart: (w = 260) => `<svg width="${w}" height="${w * .77}" viewBox="0 0 260 200"><path d="M30 46 Q60 14 96 40 Q130 8 166 38 Q204 12 232 44" fill="#e6f1f6"/><path d="M20 40 H240 L220 152 H40 Z" fill="#9dbccd" stroke="#e6f1f6" stroke-width="5"/>${[0, 1, 2, 3].map(i => `<line x1="${70 + i * 40}" y1="52" x2="${66 + i * 40}" y2="140" stroke="#5d7486" stroke-width="4"/>`).join('')}<circle cx="62" cy="176" r="18" fill="#132a3b" stroke="#e6f1f6" stroke-width="5"/><circle cx="198" cy="176" r="18" fill="#132a3b" stroke="#e6f1f6" stroke-width="5"/></svg>`,
  car: (w = 260) => `<svg width="${w}" height="${w * .5}" viewBox="0 0 260 130"><path d="M16 92 L48 50 H170 L212 84 H246 V108 H16Z" fill="#e6f1f6"/><path d="M60 58 H112 V82 H42Z M122 58 H166 L194 82 H122Z" fill="#7fd6ff" opacity=".8"/><circle cx="66" cy="108" r="19" fill="#06131f" stroke="#9dbccd" stroke-width="6"/><circle cx="196" cy="108" r="19" fill="#06131f" stroke="#9dbccd" stroke-width="6"/></svg>`,
  gen: (w = 220) => `<svg width="${w}" height="${w * .73}" viewBox="0 0 220 160"><rect x="10" y="30" width="200" height="110" rx="10" fill="#c98a4b" stroke="#e6f1f6" stroke-width="5"/>${[0, 1, 2, 3, 4].map(i => `<line x1="30" y1="${50 + i * 16}" x2="100" y2="${50 + i * 16}" stroke="#7a5236" stroke-width="5"/>`).join('')}<path d="M150 46 L128 92 H148 L138 124 L170 74 H150 L160 46Z" fill="#ffcf3d"/><rect x="20" y="140" width="30" height="14" fill="#5d7486"/><rect x="170" y="140" width="30" height="14" fill="#5d7486"/></svg>`,
  drain: (w = 220) => `<svg width="${w}" height="${w}" viewBox="0 0 220 220"><circle cx="110" cy="110" r="100" fill="#2b4558" stroke="#e6f1f6" stroke-width="6"/><circle cx="110" cy="110" r="78" fill="none" stroke="#9dbccd" stroke-width="4"/>${[-2, -1, 0, 1, 2].map(i => `<line x1="${110 + i * 26}" y1="40" x2="${110 + i * 26}" y2="180" stroke="#5d7486" stroke-width="7"/>`).join('')}<circle cx="110" cy="110" r="20" fill="#06131f"/></svg>`,
  pin: (w = 120) => `<svg width="${w}" height="${w * 1.33}" viewBox="0 0 120 160"><path d="M60 8 a50 50 0 0 1 50 50 c0 40 -50 94 -50 94 c0 0 -50 -54 -50 -94 a50 50 0 0 1 50 -50z" fill="#ff6b3d"/><circle cx="60" cy="58" r="18" fill="#06131f"/></svg>`,
});
const OR = s => `<span style="color:#ff6b3d">${s}</span>`;
const lerp = (a, b, k) => a + (b - a) * k;
// cross-section of the tunnel: building (left) -> prison (right)
const TUN = q => SVG(`<rect x="160" y="330" width="1600" height="500" fill="#0a1822"/>` + [...Array(90)].map((_, i) => `<circle cx="${160 + rnd(i) * 1600}" cy="${345 + rnd(i + 99) * 470}" r="${2 + rnd(i + 7) * 3}" fill="#2b4558" opacity=".5"/>`).join('') +
  `<line x1="160" y1="330" x2="1760" y2="330" stroke="#5d7486" stroke-width="6"/>` +
  `<rect x="220" y="244" width="170" height="86" fill="#4a5963" stroke="#e6f1f6" stroke-width="4"/>${[264, 304, 344].map(x => `<line x1="${x}" y1="244" x2="${x}" y2="222" stroke="#c98a4b" stroke-width="4"/>`).join('')}` +
  `<rect x="1430" y="210" width="320" height="120" fill="#132a3b" stroke="#e6f1f6" stroke-width="5"/><rect x="1440" y="160" width="40" height="170" fill="#0d2233" stroke="#e6f1f6" stroke-width="4"/><rect x="1700" y="160" width="40" height="170" fill="#0d2233" stroke="#e6f1f6" stroke-width="4"/><rect id="${q}c" x="1568" y="276" width="64" height="54" fill="#06131f" stroke="#ff6b3d" stroke-width="4"/>` +
  LINE(q + 't', 'M300 330 V740 H1600 V330', '#22394a', 60) + LINE(q + 'a', 'M330 718 H1570', '#7fd6ff', 4) + LINE(q + 'r', 'M330 766 H1570', '#9dbccd', 5) +
  [...Array(10)].map((_, i) => `<circle id="${q}l${i}" cx="${420 + i * 118}" cy="${730}" r="7" fill="#ffcf3d" opacity="0"/>`).join('') +
  `<rect x="150" y="640" width="110" height="80" fill="#c98a4b" opacity="0" id="${q}g"/>`) +
  `<div class="abs" id="${q}m" style="left:0;top:0;opacity:0">${I.moto(120)}</div>`;
function tunMoto(q, t, a, d, rev = false) { const k = eo(p(t, a, d)), x = rev ? lerp(1500, 320, k) : lerp(320, 1500, k); const m = $(q + 'm'); m.style.left = x + 'px'; m.style.top = '712px'; m.style.opacity = t > a - .1 ? 1 : 0; m.style.transform = rev ? 'scaleX(-1)' : ''; if (t > a && t < a + d) sfx(q + 'm', { t: a, fx: 'rattle', d }); }
function tunLights(q, t, a) { for (let i = 0; i < 10; i++) { $(q + 'l' + i).setAttribute('opacity', p(t, a + i * .08, .1)); } sfx(q + 'L', { t: a, fx: 'tick' }); }
// top view of the cell (camera feed)
const FEED = (q, x, y, w, h) => P(q, x, y, w, h, `<div class="lbl26" style="position:absolute;left:30px;top:22px;color:#ff3b47">● REC</div><div class="lbl26" id="${q}ts" style="position:absolute;left:30px;bottom:16px"></div><div class="lbl26" style="position:absolute;right:30px;top:22px">CELL CAMERA · ILLUSTRATION</div>`) +
  SVG(`<rect x="${x + 80}" y="${y + 110}" width="${w - 160}" height="${h - 170}" fill="#0b1a26" stroke="#9dbccd" stroke-width="5"/><rect x="${x + 100}" y="${y + 130}" width="150" height="${(h - 170) * .6}" rx="10" fill="#1b3447" stroke="#5d7486" stroke-width="3"/>` +
    `<rect id="${q}bs" x="${x + w - 280}" y="${y + h - 260}" width="200" height="200" fill="#ff6b3d" opacity=".12"/><line x1="${x + w - 280}" y1="${y + h - 260}" x2="${x + w - 280}" y2="${y + h - 120}" stroke="#e6f1f6" stroke-width="10"/>` +
    `<circle id="${q}d" cx="0" cy="0" r="30" fill="#ff6b3d" stroke="#06131f" stroke-width="5"/>`).replace('<svg class="abs"', `<svg class="abs" id="${q}v"`);
function feedTS(q, t, base) { const s = Math.floor(base + t); $(q + 'ts').textContent = `SAT 11-07-2015 20:${String(Math.floor(s / 60) % 60).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`; }
const PL = (id, x, y, w, h, lab, val, col = '#e6f1f6', fs = 120) => P(id, x, y, w, h, `<div class="lbl26" style="position:absolute;left:36px;top:24px">${lab}</div><div class="abs anton" id="${id}n" style="left:36px;top:62px;font-size:${fs}px;color:${col};line-height:1">${val}</div>`);
const WAVE = (id, x, y, w, h, n = 48) => `<div class="abs" id="${id}" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px">${[...Array(n)].map((_, i) => `<div class="abs" id="${id}b${i}" style="left:${i * (w / n)}px;top:${h / 2 - 4}px;width:${w / n - 6}px;height:8px;background:#7fd6ff;border-radius:4px"></div>`).join('')}</div>`;
function waveSet(id, t, n, h, amp) { for (let i = 0; i < n; i++) { const v = Math.max(6, amp(i) * h); const b = $(id + 'b' + i); b.style.height = v + 'px'; b.style.top = (h / 2 - v / 2) + 'px'; } }

// 0 cold open
scene(TX('a0', 160, 190, 112, 'July 11, 2015') + CLK('a1', 160, 360) + TILE('a2', 160, 560, 560, 400, I.prison(330), 'Maximum security', 'WEST OF MEXICO CITY') +
  FEED('a3', 800, 190, 960, 620) + ST('a4', 820, 850, 'Never comes out', 80),
  (t, w, s) => {
    glt('a0', t, s + .03); pop('a1', t, w('just') - .2, .3); const m = 40 + Math.floor(16 * p(t, w('just'), 6)); $('a1t').textContent = '20:' + m; sfx('a1', { t: w('just') - .2, fx: 'tick' });
    pop('a2', t, w('maximum') - .3, .35, 70); pop('a3', t, w('drug') - .3, .35); $('a3v').style.opacity = $('a3').style.opacity; feedTS('a3', t, 2640);
    const d = $('a3d'), k = eo(p(t, w('steps') - .2, 1.4)); d.setAttribute('cx', lerp(1180, 1570, k)); d.setAttribute('cy', lerp(520, 680, k)); d.style.opacity = t < w('never') ? 1 : 1 - p(t, w('never'), .3);
    stp('a4', t, w('never') + .1, -6);
  });
// 1 what was under the floor
scene(BIGN('b0', 160, 190, 'HOLE IN THE SHOWER FLOOR · ABOUT', '#ff6b3d', 150, 820) + ICO('b6', 200, 560, I.moto(520)) + MO('b7', 200, 880, 34, 'SEATS: 1', 'color:#ff6b3d') +
  ROW('b1', 'A ladder', 1060, 190) + ROW('b2', 'Tunnel: ~1 mile', 1060, 320) + ROW('b3', 'Electric lights', 1060, 450) + ROW('b4', 'Fresh air', 1060, 580) + ROW('b5', 'Motorbike on rails', 1060, 710),
  (t, w, s) => {
    pop('b0', t, s + .03, .3); cnt('b0n', t, w('twenty') - .2, .8, 0, 20, v => Math.round(v) + ' INCHES');
    tk('b1', t, w('ladder')); tk('b2', t, w('tunnel')); tk('b3', t, w('lights')); tk('b4', t, w('air')); tk('b5', t, w('motorcycle'));
    slideX('b6', t, w('motorcycle') - .3, .5, -200); pop('b7', t, w('passenger') - .3, .3, 10);
  });
// 2 the camera heard it
scene(ICO('c0', 160, 200, I.cam(380)) + P('c1', 640, 190, 1120, 380, `<div class="lbl26" style="position:absolute;left:36px;top:26px;color:#ff3b47">● REC · AUDIO TRACK</div>`) + WAVE('c2', 690, 270, 1020, 260) +
  TX('c3', 160, 640, 130, 'Including the ' + OR('sound')) + LBL('c4', 160, 820, 'JULY 2015 → OCTOBER 2015 · NOT SHOWN', 40, 'color:#ff3b47'),
  (t, w, s) => {
    pop('c0', t, s + .03, .35, 60); pop('c1', t, w('recorded') - .3, .35); const a = w('sound') - .1;
    waveSet('c2', t, 48, 260, i => t < a ? .04 + .05 * rnd(i + Math.floor(t * 10)) : .15 + .8 * rnd(i * 3 + Math.floor(t * 12)) * (i % 7 < 3 ? 1 : .5));
    glt('c3', t, w('including') - .2); sfx('c3', { t: a, fx: 'thump', g: .6 }); pop('c4', t, w('three') - .4, .3, 20);
  });
// 3 title
scene(CH('d0', 160, 170, '// This is the case of') + TX('d1', 150, 210, 170, "El Chapo's " + OR('tunnel')) +
  TILE('d2', 160, 500, 500, 420, I.ladder(220), 'How it was dug') + TILE('d3', 710, 500, 500, 420, I.pin(150), 'How it found<br>one shower') + TILE('d4', 1260, 500, 500, 420, I.qmark(190), 'Where it<br>sent him'),
  (t, w, s) => { pop('d0', t, s + .03); glt('d1', t, w('chapo') - .3); pop('d2', t, w('dug') - .3, .35, 70); pop('d3', t, w('found') - .2, .35, 70); pop('d4', t, w('sent') - .2, .35, 70); });
// 4 who he is
scene(DOC('e0', 160, 170, 1040, 560, 'CASE FILE', 'RECONSTRUCTION', [['NAME  ', 'e0a', 1], ['ALIAS ', 'e0b', 1], ['MEANS ', 'e0c', 1], ['ROLE  ', 'e0d', 1]]) +
  RING('e1', 1380, 250, '#ff3b47', 'PRISON ESCAPES') + TX('e2', 160, 800, 90, 'Escaped once ' + OR('already')) + SRC('e3', 'CONVICTED IN THE UNITED STATES IN 2019', 940),
  (t, w, s) => {
    pop('e0', t, s + .03, .4, 60); ty('e0a', t, w('joaq') - .1, w('loera') + .3, 'JOAQUÍN GUZMÁN LOERA'); ty('e0b', t, w('calls') - .1, w('chapo') + .3, 'EL CHAPO');
    ty('e0c', t, w('means'), w('shorty') + .2, '"SHORTY"'); ty('e0d', t, w('leads'), w('cartel') + .3, 'SINALOA CARTEL');
    pop('e1', t, w('escaped') - .3, .3); ringSet('e1', t, w('escaped'), .6, 1, 2); glt('e2', t, w('once') - .2); pop('e3', t, w('once'), .3, 10);
  });
// 5 2001
scene(TX('f0', 160, 180, 150, '2001') + TILE('f1', 160, 380, 500, 540, I.cart(280), 'A laundry cart', 'THE OFFICIAL STORY') +
  RING('f2', 790, 300, '#7fd6ff', 'YEARS FREE') + BIGN('f3', 1140, 300, 'FORBES ESTIMATE · MORE THAN', '#ff6b3d', 140, 620) + MO('f4', 1140, 600, 28, 'HIS FORTUNE', 'color:#9dbccd'),
  (t, w, s) => {
    glt('f0', t, s + .03); pop('f1', t, w('laundry') - .3, .35, 70); pop('f2', t, w('thirteen') - .3, .3); ringSet('f2', t, w('thirteen'), .8, 13, 13);
    pop('f3', t, w('forbes') - .3, .3); cnt('f3n', t, w('billion') - .4, .7, 0, 1, v => v > .99 ? '$1B+' : '$' + v.toFixed(1) + 'B'); pop('f4', t, w('fortune') - .2, .3, 10);
  });
// 6 caught, Altiplano
scene(CH('g0', 160, 170, '// February 2014 · Mazatlán') + TILE('g1', 160, 230, 440, 450, I.villa(250), 'Beach condo', 'MEXICAN MARINES') + ROW('g2', 'No shot fired', 160, 740) +
  ARW('g3', 630, 455, 750, 455, '#ff6b3d') + TILE('g4', 780, 230, 560, 450, I.prison(330), 'Altiplano', 'FEDERAL PRISON NO. 1') +
  TX('g5', 1390, 280, 96, 'Nobody<br>' + OR('leaves')) + LBL('g6', 1390, 560, 'WALLS · WIRE · CAMERAS', 24, 'color:#9dbccd'),
  (t, w, s) => {
    pop('g0', t, s + .03); pop('g1', t, w('condo') - .4, .35, 70); tk('g2', t, w('shot')); draw('g3', t, w('flown') - .2); pop('g4', t, w('altiplano') - .3, .35, 70); glt('g5', t, w('nobody') - .2); pop('g6', t, w('walls') - .3, .3, 10);
  });
// 7 300 or 400 years
scene(TILE('h0', 160, 190, 420, 430, I.gavel(200), 'US courts', 'CHARGES WAITING') + ARW('h1', 600, 405, 700, 405, '#ff6b3d') +
  TILE('h2', 720, 190, 420, 430, I.prison(250), 'Mexico', 'SENTENCE HERE FIRST') + Q('h3', 1180, 190, 580, 430, "MEXICO'S ATTORNEY GENERAL · 2014") +
  BIGN('h4', 160, 690, 'EXTRADITION · HIS ESTIMATE, IN YEARS', '#ff3b47', 150, 980) + SRC('h5', 'AS REPORTED BY INSIGHT CRIME', 975),
  (t, w, s) => {
    pop('h0', t, s + .03, .35, 70); draw('h1', t, w('attorney') - .2); pop('h2', t, w('mexico') - .3, .35, 70);
    pop('h3', t, w('extradition') - .3, .3); ty('h3t', t, w('three') - .2, w('while') + .3, '"About 300 or 400 years later... it will be a while."');
    pop('h4', t, w('three') - .3, .3); cnt('h4n', t, w('three'), 1.4, 0, 400, v => Math.round(v) + ' YEARS'); pop('h5', t, w('while'), .3, 10);
  });
// 8 the blind spot
scene(CH('i0', 160, 170, '// His cell · illustration') + SVG(`<rect x="200" y="240" width="640" height="640" fill="#0b1a26" stroke="#9dbccd" stroke-width="6"/><rect x="220" y="260" width="170" height="380" rx="10" fill="#1b3447" stroke="#5d7486" stroke-width="3"/>` +
  `<polygon id="i1" points="230,270 830,500 830,640 600,870 230,870" fill="#7fd6ff" opacity="0"/><rect id="i2" x="620" y="660" width="210" height="210" fill="#ff6b3d" opacity="0"/><line x1="620" y1="660" x2="620" y2="870" stroke="#e6f1f6" stroke-width="12"/>`) +
  ICO('i3', 196, 236, I.cam(110)) + LBL('i4', 640, 900, 'SHOWER', 34, 'color:#ff6b3d') +
  ROW('i5', 'Cameras: 24/7', 960, 240) + ROW('i6', 'Every corner', 960, 380, true) + TX('i7', 960, 600, 120, 'Blind spot:<br>' + OR('the shower')),
  (t, w, s) => {
    pop('i0', t, s + .03); pop('i3', t, w('cameras') - .3, .3, 20); $('i1').setAttribute('opacity', .18 * p(t, w('cameras'), .5)); tk('i5', t, w('clock'));
    tk('i6', t, w('except'), true); const a = w('shower') - .2; $('i2').setAttribute('opacity', t < a ? 0 : .25 + .2 * Math.sin((t - a) * 6)); pop('i4', t, a, .3, 10); glt('i7', t, a); sfx('i7', { t: a, fx: 'thump', g: .5 });
  });
// 9 planning starts
scene(CH('j0', 160, 170, '// Outside · 2014') + TILE('j1', 160, 240, 480, 500, I.gavel(220), 'A New York courtroom', 'TRIAL TESTIMONY · 2019') +
  LOG('j2', 700, 240, 1060, ['ARREST: FEBRUARY 2014', 'PLANNING: WITHIN MONTHS', 'STEP 1: LAND NEAR PRISON'], 'A FORMER LIEUTENANT · AS REPORTED') +
  MO('j3', 700, 650, 28, 'HE HELPED PLAN, HE SAID · DID NOT DIG', 'color:#9dbccd') + TX('j4', 160, 810, 110, 'Step one: ' + OR('buy land')),
  (t, w, s) => {
    pop('j0', t, s + .03); pop('j1', t, w('testified') - .4, .35, 70); pop('j2', t, w('lieutenant') - .3, .35);
    ['arrest', 'months', 'land'].forEach((k, i) => { slideX('j2r' + i, t, w(k) - .3, .3, -40); sfx('j2r' + i, { t: w(k) - .3, fx: 'tick' }); }); pop('j3', t, w('logistics') - .3, .3, 10);
    glt('j4', t, w('land') - .2);
  });
// 10 the plot
scene(CH('k0', 160, 170, '// The fields near the prison') + ICO('k1', 200, 240, I.house(340)) + LBL('k2', 180, 490, 'CINDER BLOCK BUILDING', 32) + ICO('k3', 1340, 220, I.prison(380)) +
  SVG(`<path d="M570 400 H1320" stroke="#2b4558" stroke-width="6" stroke-dasharray="18 14"/>` + LINE('k4', 'M570 400 H1320', '#ff6b3d', 8)) + LBL('k5', 840, 320, '≈ 1 MILE', 50, 'color:#ff6b3d') +
  ROW('k6', 'Looks like a construction site', 160, 640, false, 58) + TX('k7', 160, 820, 120, 'Underneath: ' + OR('digging')),
  (t, w, s) => {
    pop('k0', t, s + .03); pop('k3', t, s + .2, .35, 60); drawP('k4', t, w('mile') - .4, .8); pop('k5', t, w('mile') - .2, .3, 20);
    pop('k1', t, w('cinder') - .3, .35, 60); pop('k2', t, w('building') - .2, .3, 10); tk('k6', t, w('construction')); glt('k7', t, w('digging') - .3);
  });
// 11 the problem
scene(TX('l0', 160, 190, 110, 'Almost a mile underground') + TX('l1', 160, 320, 110, 'Under walls you never saw', 'color:#9dbccd') + TX('l2', 160, 450, 140, 'Into ' + OR('one shower')) + ICO('l3', 1460, 170, I.qmark(300)) +
  SVG([...Array(32)].map((_, i) => `<rect id="l4c${i}" x="${160 + (i % 16) * 100}" y="${670 + Math.floor(i / 16) * 140}" width="80" height="120" rx="8" fill="#0d2233" stroke="#2b4558" stroke-width="4"/>`).join('')),
  (t, w, s) => {
    glt('l0', t, w('dig') - .3); glt('l1', t, w('walls') - .2); glt('l2', t, w('particular') - .3); pop('l3', t, w('problem') - .2, .35);
    for (let i = 0; i < 32; i++) { const c = $('l4c' + i); c.style.opacity = p(t, w('walls') + i * .02, .2); if (i === 21) { const on = t > w('particular'); c.setAttribute('fill', on ? '#ff6b3d' : '#0d2233'); } }
    sfx('l4', { t: w('particular'), fx: 'thump', g: .5 });
  });
// 12 the watch
scene(ICO('m0', 160, 190, I.watch(380)) + SVG(`<circle id="m0p" cx="350" cy="480" r="0" fill="none" stroke="#ff6b3d" stroke-width="6"/>`) +
  DOC('m1', 640, 190, 1120, 420, 'US COURT DOCUMENTS · 2021', 'SUMMARY', [['GIFT   ', 'm1a', 1], ['FROM   ', 'm1b', 1], ['INSIDE ', 'm1c', 1]]) +
  LBL('m2', 640, 650, 'EMMA CORONEL AISPURO', 40) + TX('m3', 640, 770, 110, 'Signal → ' + OR('aim the tunnel')),
  (t, w, s) => {
    pop('m0', t, w('wrist') - .4, .4, 60);
    pop('m1', t, w('us') - .3, .35, 60); ty('m1a', t, w('watch') - .1, w('watch') + .5, 'A WATCH'); ty('m1b', t, w('wife') - .1, w('wife') + .5, 'HIS WIFE'); ty('m1c', t, w('gps') - .1, w('tracking') + .4, 'GPS TRACKER');
    pop('m2', t, w('emma') - .2, .3, 20); pulse('m0p', t, w('gps'), 20, 200); glt('m3', t, w('signal') - .2); sfx('m3', { t: w('signal') - .2, fx: 'thump', g: .5 });
  });
// 13 dead on target
scene(Q('n0', 160, 190, 1000, 300, 'EX-US HOMELAND SECURITY INVESTIGATOR · CBS NEWS') +
  ROW('n1', 'Three stories deep', 160, 560) + ROW('n2', 'Almost a mile long', 160, 690) + ROW('n3', 'Nearly dead on target', 160, 820) +
  SVG([240, 170, 100, 36].map((r, i) => `<circle cx="1470" cy="560" r="${r}" fill="${i % 2 ? '#0d2233' : '#132a3b'}" stroke="#9dbccd" stroke-width="5"/>`).join('') + `<circle id="n4" cx="1480" cy="552" r="16" fill="#ff6b3d" opacity="0"/>`),
  (t, w, s) => {
    pop('n0', t, s + .03, .3); ty('n0t', t, w('minor') - .3, w('all') + .3, 'Strayed only "minor" amounts, if at all.');
    tk('n1', t, w('stories')); tk('n2', t, w('mile')); tk('n3', t, w('target') - .2);
    const a = w('target') - .1; const c = $('n4'); c.setAttribute('opacity', t > a ? 1 : 0); c.setAttribute('r', 16 + 30 * (1 - eo(p(t, a, .3)))); sfx('n4', { t: a, fx: 'thump' });
  });
// 14 the numbers
scene(BIGN('o0', 160, 190, 'LENGTH', '#ff6b3d', 140, 780) + BIGN('o1', 980, 190, 'HEIGHT', '#ff6b3d', 140, 780) + BIGN('o2', 160, 560, 'WIDTH', '#ff6b3d', 140, 780) +
  BIGN('o3', 980, 560, 'SHAFT AT THE PRISON END', '#7fd6ff', 140, 520) + ICO('o4', 1560, 520, I.ladder(330)) + SRC('o5', 'FIGURES: MEXICAN OFFICIALS, JULY 2015 (AS REPORTED BY AL JAZEERA)', 900),
  (t, w, s) => {
    pop('o0', t, s + .03, .3); cnt('o0n', t, w('one') - .1, .8, 0, 1.5, v => v.toFixed(1) + ' KM');
    pop('o1', t, w('height') - .3, .3); cnt('o1n', t, w('one', 1) - .1, .8, 0, 1.7, v => v.toFixed(1) + ' M');
    pop('o2', t, w('width') - .3, .3); cnt('o2n', t, w('eighty') - .1, .8, 0, 80, v => Math.round(v) + ' CM');
    pop('o3', t, w('shaft') - .3, .3); cnt('o3n', t, w('ten') - .1, .6, 0, 10, v => Math.round(v) + ' M'); pop('o4', t, w('ladder') - .3, .35, 60); pop('o5', t, w('released'), .3, 10);
  });
// 15 the tunnel itself
scene(TUN('p') + LBL('p1', 200, 190, 'THE BUILDING', 32) + LBL('p2', 1480, 120, 'ALTIPLANO', 32) + LBL('p3', 540, 610, 'AIR PIPE', 30, 'color:#7fd6ff') + LBL('p4', 900, 790, 'RAILS', 30) +
  LBL('p5', 150, 590, 'GENERATOR', 28, 'color:#ffcf3d') + TX('p6', 160, 870, 100, 'A motorbike ' + OR('on rails')) + MO('p7', 1240, 900, 26, 'CROSS-SECTION · NOT TO SCALE', 'color:#9dbccd') + LBL('p8', 1240, 820, 'LATER: SHOWN TO REPORTERS', 30),
  (t, w, s) => {
    pop('p1', t, s + .03, .3, 10); pop('p2', t, s + .1, .3, 10); drawP('pt', t, s + .1, 1.4); pop('p7', t, s + .3, .3, 10);
    drawP('pr', t, w('rails') - .3, .8); pop('p4', t, w('rails'), .3, 10); tunMoto('p', t, w('motorcycle') - .2, 5); glt('p6', t, w('motorcycle') - .3);
    tunLights('p', t, w('electric') - .2); drawP('pa', t, w('air') - .2, .8); pop('p3', t, w('air'), .3, 10);
    $('pg').setAttribute('opacity', p(t, w('generator') - .3, .3)); pop('p5', t, w('generator') - .2, .3, 10); pop('p8', t, w('tour') - .3, .3, 10);
  });
// 16 high speed
scene(BAR('q0', 240, 300, 300, 600, '#9dbccd') + BAR('q1', 660, 500, 300, 400, '#ff6b3d') + `<div class="abs" style="left:200px;top:900px;width:800px;height:6px;background:#2b4558"></div>` +
  TX('q2', 240, 210, 80, '18–24 MO') + TX('q3', 660, 410, 80, '16 MO', 'color:#ff6b3d') + MO('q4', 240, 925, 26, 'A TYPICAL TUNNEL', 'color:#9dbccd') + MO('q5', 660, 925, 26, 'TIME IN ALTIPLANO', 'color:#ff6b3d') +
  Q('q6', 1100, 240, 660, 460, 'EX-US OFFICIAL · TO CS MONITOR') + ST('q7', 1160, 770, 'High speed', 80),
  (t, w, s) => {
    grow('q0', t, s + .05, 1); pop('q2', t, w('eighteen'), .3, 10); pop('q4', t, w('eighteen'), .3, 10);
    grow('q1', t, w('sixteen') - .3, .8); pop('q3', t, w('sixteen'), .3, 10); pop('q5', t, w('sixteen'), .3, 10);
    pop('q6', t, w('boss') - .5, .3); ty('q6t', t, w('boss') - .3, w('speed') + .3, '"When it\'s for the boss, you probably put that on high speed."'); stp('q7', t, w('speed') + .2, -6);
  });
// 17 the night: pacing
scene(FEED('r0', 160, 190, 1000, 720) + CH('r1', 1220, 190, '// Saturday') + ROW('r2', 'A weekend', 1220, 240) + ROW('r3', 'Fewer staff', 1220, 370) + MO('r4', 1220, 500, 26, 'TRIAL TESTIMONY, AS REPORTED', 'color:#9dbccd') +
  LBL('r5', 1220, 600, 'PACES', 44) + LBL('r6', 1220, 690, 'SITS ON THE BED', 44) + LBL('r7', 1220, 780, 'WALKS TO THE WALL', 44, 'color:#ff6b3d'),
  (t, w, s) => {
    pop('r0', t, s + .03, .35); $('r0v').style.opacity = $('r0').style.opacity; feedTS('r0', t, 2700); pop('r1', t, s + .1); tk('r2', t, w('weekend')); tk('r3', t, w('fewer')); pop('r4', t, w('testimony') - .2, .3, 10);
    const d = $('r0d'); let x = 600, y = 520; const a1 = w('paces'), a2 = w('sits'), a3 = w('walks');
    if (t < a2) { x = 650 + 180 * Math.sin(Math.max(0, t - a1) * 2.2); } else if (t < a3) { const k = eo(p(t, a2 - .2, .6)); x = lerp(650, 330, k); y = lerp(520, 470, k); } else { const k = eo(p(t, a3, 1.6)); x = lerp(330, 900, k); y = lerp(470, 780, k); }
    d.setAttribute('cx', x); d.setAttribute('cy', y); d.style.opacity = t > s + .2 ? 1 : 0;
    pop('r5', t, a1 - .2, .3, 20); pop('r6', t, a2 - .2, .3, 20); pop('r7', t, a3 - .2, .3, 20);
  });
// 18 the sound
scene(TILE('s0', 160, 190, 460, 440, I.tv(240), 'Mexican TV', 'OCTOBER 2015') + P('s1', 680, 190, 1080, 440, `<div class="lbl26" style="position:absolute;left:36px;top:26px;color:#ff3b47">AUDIO · LONGER CELL VIDEO</div>`) + WAVE('s2', 720, 280, 1000, 300) +
  TX('s3', 160, 700, 130, 'Bang. Bang. ' + OR('Bang.')) + MO('s4', 160, 880, 32, 'MOST LIKELY: DIGGERS BREAKING THROUGH FROM BELOW', 'color:#9dbccd'),
  (t, w, s) => {
    pop('s0', t, s + .03, .35, 70); pop('s1', t, s + .4, .35); const a = w('banging') - .2;
    const hit = t > a ? Math.max(0, 1 - ((t - a) % .42) / .22) : 0; waveSet('s2', t, 48, 300, i => .04 + .05 * rnd(i + Math.floor(t * 10)) + hit * (.5 + .45 * rnd(i * 5 + Math.floor(t * 8))));
    [0, 1, 2].forEach(k => sfx('s3b' + k, { t: a + k * .42, fx: 'thump', g: .7 })); glt('s3', t, a); rgb('s3', hit > .5 ? 8 : 0); pop('s4', t, w('diggers') - .3, .3, 10);
  });
// 19 out of sight
scene(FEED('t0', 160, 190, 1000, 720) + ROW('t1', 'TV is on', 1220, 240, false, 60) + ROW('t2', 'Noise covered', 1220, 370, true, 60) + ROW('t3', 'Alarm', 1220, 500, true, 60) +
  TX('t4', 1220, 680, 100, 'Out of<br>' + OR('sight')),
  (t, w, s) => {
    pop('t0', t, s + .03, .35); $('t0v').style.opacity = $('t0').style.opacity; feedTS('t0', t, 2800); tk('t1', t, w('television')); tk('t2', t, w('cover'), true); tk('t3', t, w('alarm'), true);
    const d = $('t0d'), a = w('ducks') - .2, k = eo(p(t, a, .8)); d.setAttribute('cx', lerp(880, 1000, k)); d.setAttribute('cy', lerp(780, 790, k));
    const g = w('drops'); d.setAttribute('r', 30 * (1 - .7 * p(t, g - .2, .5))); d.style.opacity = 1 - p(t, g, .5); $('t0bs').setAttribute('opacity', t > g ? .3 : .12);
    glt('t4', t, w('sight') - .3);
  });
// 20 26 minutes + the radio
scene(CLK('u0', 160, 190) + MO('u1', 160, 370, 26, 'BEFORE GUARDS REACH THE CELL · LEAKED FOOTAGE', 'color:#9dbccd') + ICO('u2', 210, 450, I.radio(240)) +
  Q('u3', 620, 470, 1140, 400, 'A VOICE ON THE RADIO · LEAKED AUDIO, OCT 2015'),
  (t, w, s) => {
    pop('u0', t, s + .03, .3); const k = eo(p(t, w('twenty') - .2, 1.6)), sec = Math.round(26 * 60 * k); $('u0t').textContent = String(Math.floor(sec / 60)).padStart(2, '0') + ':' + String(sec % 60).padStart(2, '0') + ' MIN'; sfx('u0', { t: w('twenty') - .2, fx: 'rattle', d: 1.6 });
    pop('u1', t, w('guards') - .3, .3, 10); pop('u2', t, w('radio') - .3, .35, 60); pop('u3', t, w('radio') - .1, .3);
    ty('u3t', t, w('comandante') - .1, w('shower', 0) + .3, '"Comandante, there\'s a hole in the shower."'); $('u3t').style.fontSize = '76px';
  });
// 21 how big
scene(Q('v0', 160, 190, 760, 250, 'THE RADIO') + Q('v1', 1000, 190, 760, 250, 'THE ANSWER') +
  SVG([...Array(9)].map((_, i) => `<line x1="${560 + i * 100}" y1="500" x2="${560 + i * 100}" y2="800" stroke="#1b3447" stroke-width="4"/>`).join('') + `<rect x="520" y="500" width="880" height="300" fill="none" stroke="#2b4558" stroke-width="4"/><ellipse id="v2" cx="960" cy="650" rx="0" ry="0" fill="#000" stroke="#ff6b3d" stroke-width="6"/>`) +
  TX('v3', 160, 860, 100, 'Gone: ' + OR('almost 30 min')),
  (t, w, s) => {
    pop('v0', t, s + .03, .3); ty('v0t', t, s + .1, w('asks'), '"How big?"'); pop('v1', t, w('big', 1) - .3, .3); ty('v1t', t, w('big', 1), w('big', 2) + .3, '"Big... It\'s big."');
    const k = eo(p(t, w('big', 1) - .1, 1.2)); $('v2').setAttribute('rx', 300 * k); $('v2').setAttribute('ry', 120 * k); sfx('v2', { t: w('big', 1), fx: 'thump' });
    $('v0t').style.fontSize = '80px'; $('v1t').style.fontSize = '80px'; glt('v3', t, w('gone') - .3);
  });
// 21b eleven more minutes
scene(CLK('vb0', 160, 190) + MO('vb1', 160, 370, 26, 'MORE MINUTES · SAME FOOTAGE', 'color:#9dbccd') +
  SVG(`<polygon id="vb2" points="1180,170 1060,640 1420,640" fill="#ffcf3d" opacity="0"/><ellipse cx="1240" cy="650" rx="240" ry="70" fill="#000" stroke="#ff6b3d" stroke-width="6"/>`) +
  TX('vb4', 160, 560, 110, 'Flashlights.') + TX('vb5', 160, 760, 130, 'The trail: ' + OR('cold')),
  (t, w, s) => {
    pop('vb0', t, s + .03, .3); const k = eo(p(t, w('eleven') - .2, 1.2)), sec = Math.round(26 * 60 + 11 * 60 * k); $('vb0t').textContent = String(Math.floor(sec / 60)).padStart(2, '0') + ':' + String(sec % 60).padStart(2, '0') + ' MIN';
    sfx('vb0', { t: w('eleven') - .2, fx: 'rattle', d: 1.2 }); pop('vb1', t, w('eleven'), .3, 10); $('vb2').setAttribute('opacity', p(t, w('flashlights') - .2, .3) * (.25 + .08 * Math.sin(t * 9)));
    glt('vb4', t, w('flashlights') - .3); glt('vb5', t, w('cold') - .4); sfx('vb5', { t: w('cold') - .2, fx: 'thump', g: .6 });
  });
// 22 the route out
scene(TUN('w') + ICO('w1', 470, 150, I.car(170)) + ICO('w2', 700, 130, I.plane(130, 0)) + LBL('w3', 960, 250, 'TRIAL TESTIMONY, AS REPORTED', 26, 'color:#9dbccd') +
  LBL('w4', 1240, 400, '1 · DOWN THE LADDER', 30) + LBL('w5', 820, 600, '2 · MOTORBIKE, ~1 MILE', 30, 'color:#ff6b3d') + LBL('w6', 340, 400, '3 · UP A SECOND LADDER', 30) + TX('w7', 160, 870, 100, 'Then north, ' + OR('by air')),
  (t, w, s) => {
    $('wt').style.strokeDashoffset = 0; [...Array(10)].forEach((_, i) => $('wl' + i).setAttribute('opacity', 1)); $('wr').style.strokeDashoffset = 0; $('wa').style.strokeDashoffset = 0; $('wg').setAttribute('opacity', 1);
    pop('w4', t, w('ladder') - .3, .3, 10); pop('w5', t, w('motorcycle') - .3, .3, 10); tunMoto('w', t, w('motorcycle') - .1, w('second') - w('motorcycle'), true); pop('w6', t, w('second') - .3, .3, 10);
    pop('w1', t, w('vehicle') - .3, .3, 30); pop('w3', t, w('testimony') - .2, .3, 10); pop('w2', t, w('plane') - .3, .3, 30); const k = eo(p(t, w('north') - .2, 1.2)); $('w2').style.transform = `translate(${300 * k}px,${-60 * k}px)`; glt('w7', t, w('north') - .3);
  });
// 23 the manhunt
scene(ROW('x0', 'Roadblocks', 160, 190) + ROW('x1', 'Flights suspended', 160, 320) + ROW('x2', 'Nationwide manhunt', 160, 450) +
  RING('x3', 960, 220, '#ff3b47', 'ARRESTED BY OCT.') + TILE('x4', 1340, 190, 420, 420, I.prison(240), 'Prison officials', 'AMONG THEM') +
  TX('x5', 160, 680, 110, 'Government: ' + OR('inside help')) + MO('x6', 160, 820, 28, "MEXICO'S INTERIOR MINISTRY · AS REPORTED BY AP", 'color:#9dbccd'),
  (t, w, s) => {
    pop('x3', t, s + .03, .3); tk('x0', t, w('roadblocks')); tk('x1', t, w('flights')); tk('x2', t, w('manhunt'));
    ringSet('x3', t, w('thirty'), .9, 34, 40); pop('x4', t, w('officials') - .3, .35, 70);
    glt('x5', t, w('inside') - .4); pop('x6', t, w('inside'), .3, 10);
  });
// 24 the request
scene(DOC('y0', 160, 190, 820, 300, 'EXTRADITION REQUEST', 'UNITED STATES', [['DATE  ', 'y0a', 1]]) + TILE('y1', 1040, 190, 720, 300, I.shower(120), 'Left through the shower') +
  SVG(`<line x1="200" y1="660" x2="1720" y2="660" stroke="#2b4558" stroke-width="6"/>` + DOT('y2', [480, 660], '#7fd6ff', 18) + DOT('y3', [1300, 660], '#ff6b3d', 18)) + `<div class="abs" id="y4" style="left:480px;top:640px;width:820px;height:40px;background:#ff3b47;transform-origin:0 50%"></div>` +
  LBL('y5', 380, 700, 'JUNE 16', 40, 'color:#7fd6ff') + LBL('y6', 1220, 700, 'JULY 11', 40, 'color:#ff6b3d') + TX('y7', 160, 820, 110, OR('25 days') + ' later: gone'),
  (t, w, s) => {
    pop('y0', t, s + .03, .35, 60); ty('y0a', t, w('june') - .1, w('june') + 1, 'JUNE 16, 2015'); $('y2').style.opacity = p(t, w('june'), .3); pop('y5', t, w('june'), .3, 10);
    $('y3').style.opacity = p(t, w('month') - .2, .3); pop('y6', t, w('month') - .2, .3, 10); const a = w('less') - .1; $('y4').style.transform = `scaleX(${eo(p(t, a, .3))})`; sfx('y4', { t: a + .3, fx: 'thump' });
    glt('y7', t, w('month')); pop('y1', t, w('shower') - .3, .35, 60);
  });
// 25 six months, Los Mochis
scene(RING('z0', 160, 230, '#7fd6ff', 'MONTHS FREE') + CH('z1', 520, 170, '// January 8, 2016 · Los Mochis') + TILE('z2', 520, 240, 520, 470, I.house(280), 'A house', 'MEXICAN MARINES RAID IT') +
  TILE('z3', 1100, 240, 660, 470, I.drain(230), 'Storm drains', 'THROUGH A HIDDEN PASSAGE') + TX('z4', 160, 790, 120, 'He goes ' + OR('underground')),
  (t, w, s) => {
    pop('z0', t, s + .03, .3); ringSet('z0', t, w('six') - .1, .7, 6, 6); pop('z1', t, w('january') - .3); pop('z2', t, w('raid') - .4, .35, 70);
    glt('z4', t, w('underground') - .3); pop('z3', t, w('drains') - .4, .35, 70);
  });
// 26 the drains + capture
scene(SVG([...Array(7)].map((_, i) => `<line x1="160" y1="${200 + i * 72}" x2="1760" y2="${200 + i * 72}" stroke="#1b3447" stroke-width="4"/>`).join('') + [...Array(12)].map((_, i) => `<line x1="${200 + i * 140}" y1="190" x2="${200 + i * 140}" y2="650" stroke="#1b3447" stroke-width="4"/>`).join('') +
  `<path d="M260 560 H700 V344 H1180 V488 H1500" fill="none" stroke="#2b4558" stroke-width="10" stroke-dasharray="20 14"/>` + LINE('ab0', 'M260 560 H700 V344 H1180 V488 H1500', '#ff6b3d', 10) + DOT('ab1', [260, 560], '#7fd6ff', 18)) +
  LBL('ab2', 180, 600, 'THE HOUSE', 30) + LBL('ab3', 1300, 410, '≈ 1 MILE AWAY', 32, 'color:#ff6b3d') + ICO('ab4', 1500, 440, I.car(200)) + ST('ab5', 1460, 540, 'Stopped', 60) +
  Q('ab6', 160, 700, 1600, 250, "MEXICO'S PRESIDENT · JAN. 8, 2016 · TRANSLATED") + LBL('ab7', 180, 210, 'WITHIN HOURS: BACK IN ALTIPLANO', 36, 'color:#ff6b3d'),
  (t, w, s) => {
    pop('ab2', t, s + .03, .3, 10); drawP('ab0', t, w('crawls') - .2, w('mile') - w('crawls') + .4); pop('ab3', t, w('mile') - .2, .3, 10);
    slideX('ab4', t, w('car') - .3, .4, -120); stp('ab5', t, w('stop') - .05, -8); pop('ab6', t, w('president') - .3, .3);
    ty('ab6t', t, w('mission') - .1, w('him') + .3, '"Mission accomplished: we have him."'); $('ab6t').style.fontSize = '74px'; pop('ab7', t, w('altiplano') - .3, .3, 10);
  });
// 27 extradition, fast
scene(TX('ac0', 160, 190, 110, 'Promised: 300+ years<div class="strike" id="ac0s"></div>', 'color:#9dbccd') + ROW('ac1', 'Proceedings: 2 days later', 160, 340, false, 60) +
  TX('ac2', 160, 520, 120, 'Jan. 19, 2017') + MO('ac3', 160, 680, 28, 'THE DAY BEFORE A NEW US PRESIDENT TAKES OFFICE', 'color:#9dbccd') +
  SVG(`<path d="M1000 900 Q1250 380 1640 520" fill="none" stroke="#2b4558" stroke-width="6" stroke-dasharray="16 14"/>` + LINE('ac4', 'M1000 900 Q1250 380 1640 520', '#ff6b3d', 8) + DOT('ac5', [1000, 900], '#7fd6ff') + DOT('ac6', [1640, 520])) +
  LBL('ac7', 880, 930, 'MEXICO', 34) + LBL('ac8', 1540, 440, 'NEW YORK', 34) + ICO('ac9', 0, 0, I.plane(110, 0)),
  (t, w, s) => {
    pop('ac0', t, s + .03, .3); strike('ac0s', t, w('fast') - .1); tk('ac1', t, w('two')); pop('ac2', t, w('january') - .3, .3); pop('ac3', t, w('president') - .3, .3, 10);
    const a = w('january'), d = Math.max(1.5, w('york') + .5 - a); drawP('ac4', t, a, d); pop('ac7', t, a - .2, .3, 10); pop('ac8', t, w('york') - .3, .3, 10);
    const k = eo(p(t, a, d)), q = (u, A, Bq, C) => (1 - u) * (1 - u) * A + 2 * (1 - u) * u * Bq + u * u * C;
    const x = q(k, 1000, 1250, 1640), y = q(k, 900, 380, 520), dx = q(Math.min(1, k + .01), 1000, 1250, 1640) - x, dy = q(Math.min(1, k + .01), 900, 380, 520) - y;
    const pl = $('ac9'); pl.style.left = (x - 55) + 'px'; pl.style.top = (y - 55) + 'px'; pl.style.opacity = t > a - .2 ? 1 : 0; pl.style.transform = `rotate(${Math.atan2(dy, dx) * 180 / Math.PI + 90}deg)`; sfx('ac9', { t: a, fx: 'whoosh' });
  });
// 28 the math changed
scene(TX('ad0', 160, 190, 110, 'The escape changed ' + OR('the math')) + MO('ad1', 160, 330, 28, 'ANALYSTS, AS REPORTED BY INSIGHT CRIME', 'color:#9dbccd') +
  TILE('ad2', 160, 420, 560, 480, I.prison(280), "Mexico's prisons") + ST('ad3', 190, 480, "Couldn't hold him", 60) + ARW('ad4', 750, 660, 900, 660, '#ff6b3d') +
  TILE('ad5', 930, 420, 830, 480, I.gavel(230), 'The United States', 'THE COUNTRY HE FOUGHT TO AVOID'),
  (t, w, s) => {
    glt('ad0', t, s + .03); pop('ad1', t, w('analysts') + .2, .3, 10); pop('ad2', t, w('prisons') - .4, .35, 70); stp('ad3', t, w('hold') - .1, -6);
    draw('ad4', t, w('handed') - .2); pop('ad5', t, w('country') - .3, .35, 70);
  });
// 29 verdict + sentence
scene(CH('ae0', 160, 170, '// February 12, 2019 · Brooklyn') + RING('ae1', 160, 260, '#ff3b47', 'COUNTS · GUILTY') + ROW('ae2', '3-month trial', 520, 230) +
  P('ae3', 520, 400, 1240, 260, `<div class="lbl26" style="position:absolute;left:36px;top:24px">SENTENCE · JULY 17, 2019</div><div class="abs anton" id="ae3t" style="left:36px;top:70px;font-size:140px;color:#ff6b3d;line-height:1"></div>`) +
  TX('ae4', 520, 720, 84, 'The most secure US federal prison') + LBL('ae5', 520, 850, 'ADX FLORENCE · COLORADO', 44, 'color:#7fd6ff'),
  (t, w, s) => {
    pop('ae0', t, s + .03); tk('ae2', t, w('three')); pop('ae1', t, w('convicts') - .3, .3); ringSet('ae1', t, w('ten') - .1, .8, 10, 10);
    pop('ae3', t, w('sentenced') - .3, .3); ty('ae3t', t, w('life') - .1, w('thirty') + .4, 'LIFE + 30 YEARS'); sfx('ae3', { t: w('thirty') + .4, fx: 'thump' });
    glt('ae4', t, w('secure') - .3); pop('ae5', t, w('colorado') - .3, .3, 20);
  });
// 30 the wife's case
scene(DOC('af0', 160, 190, 1040, 520, 'U.S. v. CORONEL AISPURO', '2021', [['PLEA      ', 'af0a', 1], ['SENTENCE  ', 'af0b', 1], ['FILE SAYS ', 'af0c', 1]]) +
  ICO('af1', 1330, 200, I.watch(340)) + SVG(`<circle id="af2" cx="1500" cy="474" r="0" fill="none" stroke="#ff6b3d" stroke-width="6"/>`) + TX('af3', 160, 780, 110, 'The watch: ' + OR('spelled out')),
  (t, w, s) => {
    pop('af0', t, s + .03, .35, 60); ty('af0a', t, w('guilty') - .1, w('guilty') + .5, 'GUILTY'); ty('af0b', t, w('three') - .1, w('years') + .3, '3 YEARS');
    ty('af0c', t, w('gps') - .1, w('watch', 0) + .4, 'GPS WATCH'); pop('af1', t, w('gps') - .3, .35, 60); pulse('af2', t, w('gps'), 20, 180); glt('af3', t, w('spelled') - .3);
  });
// 31 still unknown
scene(CH('ag0', 160, 170, '// Still unknown') + TX('ag1', 160, 220, 110, 'Who helped inside?') + TX('ag2', 160, 360, 110, 'How high did it go?') + ICO('ag3', 1460, 190, I.qmark(300)) +
  TILE('ag4', 160, 560, 520, 400, I.tv(200), 'A leaked video') + TILE('ag5', 720, 560, 520, 400, I.gavel(190), 'Insider testimony') + TILE('ag6', 1280, 560, 480, 400, I.paper(130), 'Full official<br>account') + ST('ag7', 1330, 740, 'Not public', 70),
  (t, w, s) => {
    pop('ag0', t, s + .03); glt('ag1', t, w('who') - .2); glt('ag2', t, w('high') - .4); pop('ag3', t, w('known') - .3, .35);
    pop('ag4', t, w('leaked') - .3, .35, 70); pop('ag5', t, w('testimony') - .3, .35, 70); pop('ag6', t, w('full') - .3, .35, 70); stp('ag7', t, w('account') + .1, -7);
  });
// 32 the twist
scene(TX('ah0', 160, 190, 90, '2014: "300 or 400 years"', 'color:#9dbccd') + BIGN('ah1', 160, 320, 'ACTUAL TIME TO EXTRADITION', '#ff6b3d', 150, 960) +
  ICO('ah2', 1340, 260, I.bars(400)) + TX('ah3', 160, 680, 110, 'The tunnel built to free him') + TX('ah4', 160, 830, 120, 'Put him in an ' + OR('American cell')),
  (t, w, s) => {
    glt('ah0', t, s + .03); pop('ah1', t, w('took') - .3, .3); cnt('ah1n', t, w('took'), 1.2, 400, 3, v => (v < 3.5 ? 'UNDER 3' : Math.round(v)) + ' YEARS');
    glt('ah3', t, w('tunnel') - .3); glt('ah4', t, w('american') - .4); pop('ah2', t, w('cell') - .3, .4, 60); sfx('ah4', { t: w('cell'), fx: 'thump' });
  });
// 33 CTA
scene(TILE('ai0', 160, 200, 500, 500, I.watch(190), 'The GPS watch') + TILE('ai1', 710, 200, 500, 500, I.moto(300), 'The motorbike<br>on rails') + TILE('ai2', 1260, 200, 500, 500, I.wave(240), 'The banging<br>on the tape') +
  TX('ai3', 160, 780, 110, 'Tell me in the ' + OR('comments')) + MO('ai4', 160, 930, 30, 'SOURCES IN THE DESCRIPTION', 'color:#9dbccd'),
  (t, w, s) => {
    pop('ai0', t, s + .05, .35, 70); pop('ai1', t, w('motorcycle') - .3, .35, 70); pop('ai2', t, w('banging') - .3, .35, 70); glt('ai3', t, w('comments') - .4); pop('ai4', t, w('sources') - .2, .3, 10);
  });
