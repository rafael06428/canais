'use strict';
// O filho pródigo (Lucas 15): one long painted road seen from the side, told as continuous narration.
// Left: the father's house with its gold-ground gate, fields and sheep. Middle: the road and the rock spires.
// Right: the far country: a city with a feasting loggia, then the field of swine with a trough of carob pods.

const WW = 9800, WH = 3100, HOR = 1640, GY = 2200;
const HX = 980, GATE = 1500, CX = 6650, LX0 = 6280, LX1 = 7020, PX = 8650, EMB = 2350;
const COLS = [['#5f93b8', '#38668a', '#b7d6ea'], [VERDI, VERDI_D, '#9fd8c0'], [LILAC, LILAC_D, LILAC_L], [ROSE, ROSE_D, '#f4c4b6'], ['#c9a46a', '#8a6a3a', '#ead2a4'], [AZUR, AZUR_D, AZUR_L]];
const HAIR = ['#3a2416', '#5a3418', '#7a4518', '#2a1a10', '#a9a39a'];
const RAG = ['#b8968a', '#7e6052', '#e2cfc6'];
const FATHER = { tun: [LILAC, LILAC_D, LILAC_L], cloak: [ULTRA, ULTRA_D], long: true, hem: -8, hair: '#ddd6ca', beard: '#ddd6ca', legs: '#6c5d92', s: 1.1 };
const ELDER = { tun: [VERDI, VERDI_D, '#9fd8c0'], hair: '#3a2416', beard: '#3a2416', legs: '#5a4a3a', s: 1.08 };
let WD = null, VR = [-1e9, -1e9, 1e9, 1e9];
const vis = (x0, y0, x1, y1) => x1 > VR[0] && x0 < VR[2] && y1 > VR[1] && y0 < VR[3];
function topAt(x) { return x > 400 && x < 1700 ? 900 : x > 5900 && x < 7400 ? 1000 : HOR - 24 - 30 * Math.sin(x / 640); }
const wob = (t, f, p = 0) => Math.sin(t * f + p);

// ---------------------------------------------------------------- the world's data
function buildWorld() {
  const R = mulberry(15), sky = skyBits(R, topAt, 42), far = [], back = [];
  cluster(far, R, 2200, HOR + 20, 380, 260, 4, [PALE.lil, PALE.az, PALE.ro], { pale: true });
  cluster(far, R, 4300, HOR + 24, 330, 240, 3, [PALE.az, PALE.lil], { pale: true, shift: 1 });
  cluster(far, R, 8000, HOR + 20, 360, 250, 3, [PALE.ro, PALE.lil], { pale: true });
  cluster(far, R, -200, HOR + 20, 420, 270, 4, [PALE.lil, PALE.ro], { pale: true, shift: 2 });
  cluster(back, R, 3300, HOR + 40, 640, 320, 4, [MIDP.li, MIDP.az, MIDP.ro]);
  cluster(back, R, 5200, HOR + 50, 470, 260, 3, [MIDP.ro, MIDP.li]);
  cluster(back, R, 9700, HOR + 50, 700, 330, 4, [MIDP.az, MIDP.ro, MIDP.li], { shift: 1 });
  const clouds = [{ x: 600, y: 420, w: 860, s: 1.05 }, { x: 2900, y: 300, w: 720, s: .9 }, { x: 5300, y: 520, w: 820, s: 1 }, { x: 7900, y: 360, w: 860, s: 1.05 }].map(c => ({ ...c, bumps: Array.from({ length: 9 }, () => .6 + R() * .7) }));
  const tufts = []; for (let i = 0; i < 150; i++) { const x = -1200 + R() * 12200, y = HOR + 90 + R() * 640; if (y > GY - 40 && y < GY + 70) continue; if (x > 400 && x < 1700 && y < GY + 40) continue; if (x > 6000 && x < 7300 && y < GY + 30) continue; tufts.push([x, y, R(), R()]); }
  tufts.sort((a, b) => a[1] - b[1]);
  const sheep = []; for (let i = 0; i < 7; i++) sheep.push({ x: 1850 + i * 120 + R() * 50, y: GY - 130 - R() * 90, dir: R() < .5 ? 1 : -1, s: .62 + R() * .1 });
  sheep.sort((a, b) => a.y - b.y);
  const pigs = [{ x: 8440, y: GY + 40, dir: 1, s: 1.05, ph: 0 }, { x: 8560, y: GY - 30, dir: 1, s: .9, ph: 1.3, eat: 1 }, { x: 8920, y: GY - 34, dir: -1, s: .92, ph: 2.1, eat: 1 }, { x: 9120, y: GY + 50, dir: -1, s: 1.08, ph: 3.2 }, { x: 8720, y: GY + 90, dir: 1, s: 1.1, ph: .7 }, { x: 9400, y: GY - 10, dir: -1, s: .95, ph: 4 }];
  const houses = [[5980, 110, 260, 0, 0], [6090, 90, 380, 1, 1], [6230, 120, 300, 2, 0], [6380, 96, 470, 3, 1], [6560, 130, 340, 0, 0], [6720, 104, 520, 1, 1], [6880, 120, 330, 2, 0], [7020, 96, 420, 3, 1], [7170, 120, 280, 0, 0], [7300, 90, 360, 2, 1]];
  const flowers = []; for (let i = 0; i < 46; i++) { const x = 1550 + R() * 1900, y = R() < .5 ? HOR + 160 + R() * 330 : GY + 70 + R() * 190; flowers.push([x, y, 8 + R() * 4, R() * 6]); }
  WD = { ...sky, far, back, clouds, tufts, sheep, pigs, houses, flowers };
}

// ---------------------------------------------------------------- the land and the road
function drawLand(g, st) {
  const dry = st.famine || 0, gl = x => HOR - 24 - 30 * Math.sin(x / 640), pts = []; for (let x = -3000; x <= WW + 3000; x += 100) pts.push([x, gl(x)]);
  const land = polyPath(pts.concat([[WW + 3000, 9000], [-3000, 9000]]), true); paint(g, land, mixHex('#9fbf8a', '#d6b48a', .35 + .5 * dry), mixHex('#6f9466', '#a8845a', .35 + .5 * dry), 24); ink(g, land, 2.6); hiLine(g, pts.map(q => [q[0], q[1] + 8]), 2.2, .5);
  const R = mulberry(9); g.strokeStyle = 'rgba(70,90,60,.45)'; g.lineWidth = 2.4;
  for (let i = 0; i < 300; i++) { const x = -1500 + R() * 12500, y = HOR + 60 + R() * 900; if (!vis(x - 20, y - 10, x + 20, y + 10)) continue; g.beginPath(); g.moveTo(x - 18, y); g.quadraticCurveTo(x, y - 6, x + 18, y); g.stroke(); }
  // the road: a pale band the figures walk on
  const rt = [], rb = []; for (let x = -3000; x <= WW + 3000; x += 80) { rt.push([x, GY - 34 + 6 * Math.sin(x / 300)]); rb.push([x, GY + 46 + 6 * Math.sin(x / 260 + 1)]); }
  const road = polyPath(rt.concat(rb.slice().reverse()), true); paint(g, road, '#ead8bc', '#c4a982', 10); g.strokeStyle = 'rgba(42,26,16,.8)'; g.lineWidth = 2 * LWK; g.stroke(polyPath(rt)); g.stroke(polyPath(rb));
  g.fillStyle = 'rgba(150,120,90,.7)'; for (let i = 0; i < 260; i++) { const x = -1000 + h2(i, 7) * 11800, y = GY - 20 + h2(i, 8) * 56; if (!vis(x - 6, y - 6, x + 6, y + 6)) continue; g.beginPath(); g.ellipse(x, y, 4, 2.4, 0, 0, TAU); g.fill(); }
  const base = []; for (let x = -3000; x <= WW + 3000; x += 100) base.push([x, GY + 300 + 10 * Math.sin(x / 190)]);
  const earth = polyPath(base.concat([[WW + 3000, 9000], [-3000, 9000]]), true); paint(g, earth, mixHex('#8a7a6a', '#a9706a', .5), '#5a3e3a', 22); ink(g, earth, 3); hiLine(g, base.map(q => [q[0], q[1] + 8]), 2.2, .55);
  g.save(); g.clip(earth);
  for (const [off, col, k] of [[260, '#96606a', 1], [560, '#83557a', 2], [940, '#6c4c80', 3]]) { const q = base.map(([x, y]) => [x, y + off + 40 * Math.sin(x / 310 + k * 2) + 18 * Math.sin(x / 97 + k)]), b = polyPath(q.concat([[WW + 3000, 9000], [-3000, 9000]]), true); g.fillStyle = col; g.fill(b); g.strokeStyle = 'rgba(70,36,44,.7)'; g.lineWidth = 2.4 * LWK; g.stroke(polyPath(q)); hiLine(g, q.map(a => [a[0], a[1] + 12]), 2, .28); }
  for (let i = 0; i < 90; i++) triad(g, -1400 + h2(i, 41) * 11200, GY + 360 + h2(i, 42) * 1500, 2.4, .5, i);
  g.restore();
  if (dry > 0) {   // the famine: the ground of the far country cracks
    g.strokeStyle = `rgba(90,56,30,${.7 * dry})`; g.lineWidth = 2.4 * LWK; const C = mulberry(4);
    for (let i = 0; i < 60; i++) { let x = 5600 + C() * 4300, y = HOR + 120 + C() * 700; if (y > GY - 50 && y < GY + 60) continue; if (!vis(x - 80, y - 40, x + 80, y + 40)) { C(); C(); C(); C(); continue; } g.beginPath(); g.moveTo(x, y); for (let k = 0; k < 4; k++) { x += 20 + C() * 26; y += (C() - .5) * 28; g.lineTo(x, y); } g.stroke(); }
  }
}
function drawTufts(g, st) { const dry = st.famine || 0; for (const [x, y, a, b] of WD.tufts) { if (!vis(x - 20, y - 40, x + 20, y)) continue; const far = x > 5600, h = (16 + a * 18) * (far ? 1 - .55 * dry : 1), p = P2(q => { q.moveTo(x - 12, y); q.quadraticCurveTo(x - 10, y - h * .6, x - 14, y - h); q.quadraticCurveTo(x - 2, y - h * .5, x, y - h * 1.2); q.quadraticCurveTo(x + 4, y - h * .5, x + 14, y - h * .9); q.quadraticCurveTo(x + 8, y - h * .4, x + 12, y); q.closePath(); }); g.fillStyle = far ? mixHex(VERDI, '#a08660', dry) : VERDI; g.fill(p); ink(g, p, 1.4); if (b > .6 && !(far && dry > .5)) triad(g, x, y - h - 4, 2.2, .9, a * 6); } }
function drawPalm(g, x, y, s, t) { if (!vis(x - 200 * s, y - 330 * s, x + 260 * s, y)) return; g.save(); g.translate(x, y); g.scale(s, s); const tr = P2(q => { q.moveTo(-12, 0); q.bezierCurveTo(-4, -80, 4, -140, 26, -220); q.lineTo(38, -216); q.bezierCurveTo(20, -140, 12, -80, 12, 0); q.closePath(); }); paint(g, tr, WOOD, WOOD_D, 4); ink(g, tr, 2);
  for (let k = 0; k < 7; k++) { const a = -Math.PI * (.02 + k * .16) + .03 * Math.sin(t * 1.6 + k), L = 110, ex = 32 + Math.cos(a) * L, ey = -220 + Math.sin(a) * L * .7 + 34, mx = 32 + Math.cos(a) * L * .55, my = -244 + Math.sin(a) * L * .55, nx = -(ey + 220) / L, ny = (ex - 32) / L, p = P2(q => { q.moveTo(32, -220); q.quadraticCurveTo(mx - nx * 16, my - ny * 16, ex, ey); q.quadraticCurveTo(mx + nx * 16, my + ny * 16, 32, -220); q.closePath(); }); paint(g, p, VERDI, VERDI_D, 4); ink(g, p, 1.8); }
  g.restore(); }
function drawOlive(g, x, y, s, leaves = 1, pods = 0, fruit = 0) {
  if (!vis(x - 130 * s, y - 260 * s, x + 130 * s, y)) return; g.save(); g.translate(x, y); g.scale(s, s);
  const tr = P2(q => { q.moveTo(-14, 0); q.bezierCurveTo(-10, -50, -26, -80, -6, -120); q.lineTo(8, -118); q.bezierCurveTo(-4, -80, 14, -40, 16, 0); q.closePath(); }); paint(g, tr, WOOD, WOOD_D, 4); ink(g, tr, 2);
  if (leaves > 0) { const cr = P2(q => { const n = 12; for (let k = 0; k <= n; k++) { const a = k / n * TAU, r = (k % 2 ? 58 : 72); const xx = Math.cos(a) * r * 1.3, yy = -150 + Math.sin(a) * r * .8; k ? q.lineTo(xx, yy) : q.moveTo(xx, yy); } q.closePath(); });
    paint(g, cr, mixHex(VERDI, '#9a8460', 1 - leaves), mixHex(VERDI_D, '#6a5436', 1 - leaves), 10); ink(g, cr, 2.2); const R = mulberry(5); for (let i = 0; i < 9; i++) triad(g, (R() - .5) * 140, -150 + (R() - .5) * 80, 2.4, .85 * leaves, R() * 9); }
  else { g.strokeStyle = INK; g.lineCap = 'round'; for (const [a, l] of [[-2.2, 90], [-1.2, 100], [-.5, 80], [-2.8, 60]]) { g.lineWidth = 9; g.beginPath(); g.moveTo(-2, -116); g.quadraticCurveTo(Math.cos(a) * l * .5, -116 + Math.sin(a) * l * .4 - 20, Math.cos(a) * l, -116 + Math.sin(a) * l); g.stroke(); g.strokeStyle = WOOD; g.lineWidth = 5; g.stroke(); g.strokeStyle = INK; } }
  if (fruit) for (let i = 0; i < 8; i++) { const fx = -70 + h2(i, 13) * 140, fy = -190 + h2(i, 14) * 80, c = P2(q => q.arc(fx, fy, 6, 0, TAU)); leaf(g, c, [fx - 6, fy - 6, 12, 12], { lw: 1.4, rimW: 1.5, scale: .3 }); gpush(x + fx * s, y + fy * s, 30 * s, .9); }
  if (pods > 0) for (let i = 0; i < 9; i++) { const px = -70 + h2(i, 3) * 140, py = -150 + h2(i, 4) * 70; drawPod(g, px, py, 1.3 * (1 - (leaves ? 0 : .2)), .4 + h2(i, 5)); }
  g.restore();
}
function drawPod(g, x, y, s = 1, a = 0) {   // a carob pod: a long dark brown curved bean
  g.save(); g.translate(x, y); g.rotate(a); g.scale(s, s); const p = P2(q => { q.moveTo(0, 0); q.bezierCurveTo(10, 6, 26, 26, 30, 50); q.bezierCurveTo(24, 50, 16, 32, -4, 10); q.closePath(); }); paint(g, p, '#6e3e22', '#3e2010', 3); ink(g, p, 1.6);
  g.fillStyle = 'rgba(255,240,220,.7)'; for (const k of [.3, .55, .8]) { g.beginPath(); g.arc(4 + 22 * k, 6 + 38 * k, 1.6, 0, TAU); g.fill(); } g.restore(); }
function drawSun(g, x, y, r, t, k = 1) {
  for (let i = 0; i < 16; i++) { const a = i / 16 * TAU + t * .02, r1 = r * 1.12, r2 = r * (i % 2 ? 1.5 : 1.75), ray = P2(q => { q.moveTo(x + Math.cos(a - .08) * r1, y + Math.sin(a - .08) * r1); q.lineTo(x + Math.cos(a) * r2, y + Math.sin(a) * r2); q.lineTo(x + Math.cos(a + .08) * r1, y + Math.sin(a + .08) * r1); q.closePath(); });
    leaf(g, ray, [x - r2, y - r2, r2 * 2, r2 * 2], { lw: 1.6, rimW: 2 }); }
  const d = P2(q => q.arc(x, y, r, 0, TAU)); leaf(g, d, [x - r, y - r, 2 * r, 2 * r], { lw: 2.4, rimW: 5 }); pearls(g, x, y, r * .86, 22, 2.6, .85); gpush(x, y, r * 3, 1.2 * k);
}
const archQ = (q, x0, x1, yb, yt) => { const m = (x0 + x1) / 2, w = x1 - x0; q.moveTo(x0, yb); q.lineTo(x0, yt + w * .5); q.quadraticCurveTo(x0, yt + w * .05, m, yt); q.quadraticCurveTo(x1, yt + w * .05, x1, yt + w * .5); q.lineTo(x1, yb); q.closePath(); };
function tower(g, x, by, w, h, col, colD, roof, roofD, o = {}) {
  const tw = P2(q => q.rect(x - w / 2, by - h, w, h)); paint(g, tw, col, colD, 7); ink(g, tw, 2.2); hiLine(g, [[x - w / 2 + 7, by - 8], [x - w / 2 + 7, by - h + 8]], 2, .7);
  const rf = P2(q => { if (o.dome) { q.moveTo(x - w / 2 - 6, by - h); q.bezierCurveTo(x - w / 2 - 12, by - h - w * .7, x - 8, by - h - w * .8, x, by - h - w * 1.05); q.bezierCurveTo(x + 8, by - h - w * .8, x + w / 2 + 12, by - h - w * .7, x + w / 2 + 6, by - h); } else { q.moveTo(x - w / 2 - 10, by - h); q.lineTo(x, by - h - w * 1.1); q.lineTo(x + w / 2 + 10, by - h); } q.closePath(); });
  paint(g, rf, roof, roofD, 6); ink(g, rf, 2.2); pearlLine(g, [[x - w / 2, by - h - 4], [x + w / 2, by - h - 4]], 12, 2, .9);
  for (let k = 0; k < (o.win || 2); k++) { const wy = by - h + 34 + k * 62; if (wy > by - 70) break; const wd = P2(q => archQ(q, x - 10, x + 10, wy + 34, wy)); g.fillStyle = o.lit ? '#f0b860' : ULTRA_D; g.fill(wd); ink(g, wd, 1.6); }
  if (o.fin) { const yy = by - h - w * 1.08 - 12, fn = P2(q => q.arc(x, yy, 13, 0, TAU)); leaf(g, fn, [x - 13, yy - 13, 26, 26], { lw: 1.6, rimW: 2 }); gpush(x, yy, 50, .9); }
}

// ---------------------------------------------------------------- the father's house
function drawHouse(g, st) {
  if (!vis(300, GY - 1300, 1800, GY + 80)) return;
  const x0 = 520, x1 = 1440, top = GY - 640;
  // the courtyard wall running to the gate
  const wall = P2(q => q.rect(x0 - 140, GY - 300, GATE - x0 + 220, 300)); paint(g, wall, '#e6d6cc', '#b7a196', 10); ink(g, wall, 2.4);
  g.strokeStyle = 'rgba(150,110,100,.55)'; g.lineWidth = 2.2; for (let y = GY - 240; y < GY; y += 60) { g.beginPath(); g.moveTo(x0 - 130, y); g.lineTo(GATE + 70, y); g.stroke(); }
  pearlLine(g, [[x0 - 130, GY - 286], [GATE + 70, GY - 286]], 18, 2.6, .9);
  // the house: rose walls, an upper storey with a loggia, a vermilion roof
  const base = P2(q => q.rect(x0, top, x1 - x0, GY - 300 - top)); paint(g, base, '#e6c6bd', '#b78c81', 10); ink(g, base, 2.4);
  for (let y = top + 70; y < GY - 300; y += 70) { g.strokeStyle = 'rgba(150,110,100,.55)'; g.lineWidth = 2.2; g.beginPath(); g.moveTo(x0 + 10, y); g.lineTo(x1 - 10, y); g.stroke(); }
  for (const wx of [x0 + 150, x0 + 460, x0 + 770]) { const wd = P2(q => archQ(q, wx - 34, wx + 34, top + 220, top + 70)); g.fillStyle = st.lamps ? '#f0b860' : ULTRA_D; g.fill(wd); ink(g, wd, 2); leafCord(g, P2(q => archQ(q, wx - 42, wx + 42, top + 228, top + 62)), 6, { ink: 1.6 }); }
  const roof = P2(q => { q.moveTo(x0 - 80, top); q.lineTo((x0 + x1) / 2, top - 300); q.lineTo(x1 + 80, top); q.closePath(); }); paint(g, roof, VERM, VERM_D, 10); ink(g, roof, 2.6);
  g.save(); g.clip(roof); g.strokeStyle = rgba(VERM_D, .8); g.lineWidth = 2.6; for (let y = top - 280; y < top; y += 34) { g.beginPath(); g.moveTo(x0 - 100, y); g.lineTo(x1 + 100, y); g.stroke(); for (let x = x0 - 100 + ((y / 34) % 2) * 20; x < x1 + 100; x += 40) { g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + 34); g.stroke(); } } g.restore();
  hiLine(g, [[x0 - 60, top - 6], [(x0 + x1) / 2 - 10, top - 290]], 2.4, .7);
  const fin = P2(q => q.arc((x0 + x1) / 2, top - 318, 20, 0, TAU)); leaf(g, fin, [(x0 + x1) / 2 - 20, top - 338, 40, 40], { lw: 1.6, rimW: 2 }); gpush((x0 + x1) / 2, top - 318, 60, .9);
  // the gate: a gold-ground arch with stars, the doors open
  const gx0 = GATE - 110, gx1 = GATE + 110, gt = GY - 470;
  const pier = P2(q => { q.rect(gx0 - 50, gt - 40, 50, 470); q.rect(gx1, gt - 40, 50, 470); }); paint(g, pier, LILAC, LILAC_D, 8); ink(g, pier, 2.4);
  const op = P2(q => archQ(q, gx0, gx1, GY, gt)); leaf(g, op, [gx0, gt, gx1 - gx0, GY - gt], { lw: 2.4, rimW: 4, dim: st.gdim ?? .45, scale: .8 });
  g.save(); g.clip(op); g.fillStyle = 'rgba(100,54,6,.55)'; for (let y = gt + 40, r = 0; y < GY; y += 46, r++) for (let x = gx0 + 10 + (r % 2) * 23; x < gx1; x += 46) { for (let a = 0; a < 6; a++) { g.beginPath(); g.arc(x + Math.cos(a * TAU / 6) * 7, y + Math.sin(a * TAU / 6) * 7, 1.9, 0, TAU); g.fill(); } } g.restore();
  for (let y = GY - 60; y > gt + 40; y -= 120) gpush(GATE, y, 110, .8);
  const lint = P2(q => { q.moveTo(gx0 - 70, gt - 40); q.lineTo(gx1 + 70, gt - 40); q.lineTo(gx1 + 70, gt - 90); q.quadraticCurveTo(GATE, gt - 170, gx0 - 70, gt - 90); q.closePath(); }); paint(g, lint, ROSE, ROSE_D, 8); ink(g, lint, 2.4); pearlLine(g, [[gx0 - 60, gt - 56], [gx1 + 60, gt - 56]], 15, 2.4, .9);
  for (const sd of [-1, 1]) { const dx = sd < 0 ? gx0 : gx1, dr = P2(q => { q.moveTo(dx, GY); q.lineTo(dx, gt + 110); q.lineTo(dx + sd * 70, gt + 130); q.lineTo(dx + sd * 70, GY + 14); q.closePath(); }); paint(g, dr, WOOD, WOOD_D, 5); ink(g, dr, 2); g.strokeStyle = WOOD_D; g.lineWidth = 2.4; for (let k = 1; k < 3; k++) { g.beginPath(); g.moveTo(dx + sd * k * 23, gt + 116 + k * 7); g.lineTo(dx + sd * k * 23, GY + 6); g.stroke(); } }
}
function drawLamp(g, x, y, t) {   // a hanging oil lamp: gold bowl, a vermilion flame
  g.strokeStyle = INK; g.lineWidth = 2; g.beginPath(); g.moveTo(x, y - 120); g.lineTo(x, y - 14); g.stroke();
  const b = P2(q => { q.moveTo(x - 26, y - 14); q.quadraticCurveTo(x, y + 20, x + 26, y - 14); q.closePath(); }); leaf(g, b, [x - 26, y - 16, 52, 30], { lw: 1.6, rimW: 2, dim: .1 });
  const f = P2(q => { const sw = 4 * Math.sin(t * 9 + x); q.moveTo(x - 8, y - 14); q.quadraticCurveTo(x - 9, y - 34, x + sw, y - 50); q.quadraticCurveTo(x + 9, y - 32, x + 8, y - 14); q.closePath(); }); paint(g, f, VERM_L, VERM, 3); ink(g, f, 1.4); gpush(x, y - 20, 50, 1);
}

// ---------------------------------------------------------------- gold: coins, the chest, the purse
function drawCoin(g, x, y, r, spin = 0, dim) {
  const sx = Math.max(.12, Math.abs(Math.cos(spin))), p = P2(q => q.ellipse(x, y, r * sx, r, 0, 0, TAU));
  leaf(g, p, [x - r, y - r, 2 * r, 2 * r], { lw: 1.4, rimW: 1.5, dim, scale: .25 });
  if (sx > .5) { g.fillStyle = 'rgba(100,54,6,.6)'; for (let a = 0; a < TAU; a += TAU / 12) { g.beginPath(); g.arc(x + Math.cos(a) * r * .72 * sx, y + Math.sin(a) * r * .72, Math.max(.8, r * .07), 0, TAU); g.fill(); } }
  gpush(x, y, r * 2.6, .9);
}
function drawChest(g, x, y, open, n, t) {   // a cedar chest bound in gold; open 0..1; n coins heaped in it
  const w = 150, h = 90, body = P2(q => q.rect(x - w / 2, y - h, w, h)); paint(g, body, WOOD, WOOD_D, 7); ink(g, body, 2.2);
  for (const bx of [x - w / 2 + 20, x + w / 2 - 20]) leafCord(g, P2(q => { q.moveTo(bx, y - h); q.lineTo(bx, y); }), 8, { ink: 1.6 });
  for (let i = 0; i < n; i++) drawCoin(g, x - 52 + (i % 7) * 17 + (i > 6 ? 8 : 0), y - h - 4 - (i > 6 ? 10 : 0) + 3 * Math.sin(i), 11, .2 * i);
  const lid = P2(q => { const a = -1.9 * open; q.moveTo(x - w / 2, y - h); q.lineTo(x - w / 2 + Math.cos(a) * w, y - h + Math.sin(a) * w); q.lineTo(x - w / 2 + Math.cos(a) * w + Math.sin(a) * 30, y - h + Math.sin(a) * w - Math.cos(a) * 30); q.lineTo(x - w / 2 + Math.sin(a) * 30, y - h - Math.cos(a) * 30); q.closePath(); });
  paint(g, lid, mixHex(WOOD, '#000000', .1), WOOD_D, 5); ink(g, lid, 2.2);
}
function drawPurse(g, x, y, s = 1, full = 1, open = 0) {   // a leather bag tied with a cord
  g.save(); g.translate(x, y); g.scale(s, s);
  const b = P2(q => { q.moveTo(-10, -26); q.bezierCurveTo(-30 * (.6 + .4 * full), -16, -32 * (.5 + .5 * full), 18, 0, 20); q.bezierCurveTo(32 * (.5 + .5 * full), 18, 30 * (.6 + .4 * full), -16, 10, -26); q.closePath(); });
  paint(g, b, '#8a5a34', '#5a3418', 5); ink(g, b, 2); hiLine(g, [[-16, -8], [-14, 10]], 2, .7);
  if (open > 0) { const m = P2(q => q.ellipse(0, -28, 12 + 6 * open, 5, 0, 0, TAU)); g.fillStyle = '#2a1a10'; g.fill(m); }
  else leafCord(g, P2(q => { q.moveTo(-12, -24); q.quadraticCurveTo(0, -18, 12, -24); }), 4, { ink: 1.4 });
  g.restore();
}

// ---------------------------------------------------------------- the far country: city, loggia, field of swine
function drawCity(g, st) { for (const [x, w, h, c, d] of WD.houses) if (vis(x - 90, GY - 140 - h - 200, x + 90, GY)) tower(g, x, GY - 150, w, h, (x / 10) % 2 ? '#efe0d6' : '#e6d0c6', '#b7a196', COLS[c * 2 % 6][0], COLS[c * 2 % 6][1], { dome: d, win: 3, fin: d, lit: st.cityLit }); }
function drawLoggia(g, st) {   // columns and a canopy over the feast
  if (!vis(LX0 - 120, GY - 760, LX1 + 120, GY + 40)) return;
  const top = GY - 620;
  const back = P2(q => q.rect(LX0, top, LX1 - LX0, 620)); paint(g, back, st.famine ? '#4a4a6a' : VERDI_D, st.famine ? '#2a2a44' : '#1b4a3d', 12); ink(g, back, 2.4);
  g.save(); g.clip(back); for (let y = top + 50; y < GY; y += 80) for (let x = LX0 + 40 + ((y / 80) % 2) * 40; x < LX1; x += 80) pearls(g, x, y, 10, 4, 2.6, st.famine ? .35 : .75); g.restore();
  for (const cx of [LX0, LX1]) { const c = P2(q => q.rect(cx - 26, top, 52, 620)); paint(g, c, LILAC, LILAC_D, 8); ink(g, c, 2.4); hiLine(g, [[cx - 12, top + 20], [cx - 12, GY - 20]], 2.2, .7);
    const cap = P2(q => { q.moveTo(cx - 44, top); q.lineTo(cx + 44, top); q.lineTo(cx + 30, top + 36); q.lineTo(cx - 30, top + 36); q.closePath(); }); leaf(g, cap, [cx - 44, top - 2, 88, 40], { lw: 1.8, rimW: 2 }); gpush(cx, top + 18, 50, .7); }
  const lint = P2(q => { q.moveTo(LX0 - 60, top); q.lineTo(LX1 + 60, top); q.lineTo(LX1 + 60, top - 70); q.quadraticCurveTo(CX, top - 190, LX0 - 60, top - 70); q.closePath(); }); paint(g, lint, ROSE, ROSE_D, 8); ink(g, lint, 2.4); pearlLine(g, [[LX0 - 50, top - 14], [LX1 + 50, top - 14]], 16, 2.4, .9);
  for (let k = 0; k < 10; k++) { const x = LX0 - 20 + k * ((LX1 - LX0 + 40) / 9), sc = P2(q => { q.moveTo(x - 36, top); q.quadraticCurveTo(x, top + 56, x + 36, top); q.closePath(); }); paint(g, sc, VERM, VERM_D, 3); ink(g, sc, 1.6); }
}
function drawTable(g, x0, x1, y, st, rich = 1) {   // a long table with a white cloth; bread, grapes, cups of gold
  const top = y - 100, cl = P2(q => { q.moveTo(x0, top); q.lineTo(x1, top); q.lineTo(x1 + 10, y); for (let x = x1; x > x0; x -= 40) q.quadraticCurveTo(x - 20, y + 14, x - 40, y); q.lineTo(x0 - 10, y); q.closePath(); });
  paint(g, cl, WHITE, '#c9bfa8', 9); ink(g, cl, 2.2); pearlLine(g, [[x0 + 8, top + 14], [x1 - 8, top + 14]], 14, 2.2, .7); g.strokeStyle = VERM; g.lineWidth = 6; g.beginPath(); g.moveTo(x0 - 4, y - 24); g.lineTo(x1 + 4, y - 24); g.stroke();
  if (rich <= 0) return;
  const R = mulberry(Math.round(x0)); for (let x = x0 + 40; x < x1 - 30; x += 90) { const k = R();
    if (k < .35) { const b = P2(q => q.ellipse(x, top - 12, 26, 14, 0, 0, TAU)); paint(g, b, '#d8a066', '#9a6424', 4); ink(g, b, 1.8); g.strokeStyle = '#9a6424'; g.lineWidth = 2; for (const d of [-10, 0, 10]) { g.beginPath(); g.moveTo(x + d - 4, top - 22); g.lineTo(x + d + 4, top - 4); g.stroke(); } }
    else if (k < .65) { for (let i = 0; i < 9; i++) { const gx = x - 12 + (i % 3) * 12 - (i > 5 ? -6 : 0), gy = top - 30 + Math.floor(i / 3) * 11; const c = P2(q => q.arc(gx, gy, 7, 0, TAU)); paint(g, c, LILAC_D, '#4a3a6a', 2); ink(g, c, 1.2); } }
    else { const cup = P2(q => { q.moveTo(x - 16, top - 50); q.lineTo(x + 16, top - 50); q.quadraticCurveTo(x + 14, top - 24, x + 4, top - 20); q.lineTo(x + 4, top - 8); q.lineTo(x + 12, top); q.lineTo(x - 12, top); q.lineTo(x - 4, top - 8); q.lineTo(x - 4, top - 20); q.quadraticCurveTo(x - 14, top - 24, x - 16, top - 50); q.closePath(); }); leaf(g, cup, [x - 16, top - 52, 32, 54], { lw: 1.6, rimW: 2, scale: .4 }); gpush(x, top - 30, 40, .9); } }
}
function drawFence(g, x0, x1, y) { if (!vis(x0, y - 120, x1, y + 10)) return; for (let x = x0; x <= x1; x += 70) { const p = P2(q => q.rect(x - 6, y - 110, 12, 110)); paint(g, p, WOOD, WOOD_D, 2); ink(g, p, 1.6); }
  for (const yy of [y - 90, y - 50]) { const r = P2(q => { q.moveTo(x0, yy); q.lineTo(x1, yy + 4); }); g.strokeStyle = INK; g.lineWidth = 9; g.stroke(r); g.strokeStyle = '#8a6a44'; g.lineWidth = 6; g.stroke(r); } }
function drawTrough(g, x, y, pods) { const p = P2(q => { q.moveTo(x - 120, y - 56); q.lineTo(x + 120, y - 56); q.lineTo(x + 100, y); q.lineTo(x - 100, y); q.closePath(); }); paint(g, p, '#a9846a', '#6e4e3a', 6); ink(g, p, 2.2);
  for (let i = 0; i < pods; i++) drawPod(g, x - 100 + h2(i, 9) * 190, y - 76 + h2(i, 10) * 18, .9, -1.2 + h2(i, 11) * 2.4); }
function drawPig(g, P, t) {   // a swine in profile: rose body, dark rim, snout, curled tail; eat 0..1 lowers the head
  const { x, y, dir, s } = P, eat = P.eat || 0, ph = P.ph || 0; if (!vis(x - 140 * s, y - 140 * s, x + 140 * s, y + 10)) return;
  g.save(); g.translate(x, y); g.scale(dir * s, s); const C0 = '#e2a69c', C1 = '#a8645c', bob = eat ? 4 * Math.sin(t * 5 + ph) : 0;
  for (const [lx, o] of [[-46, 0], [-28, .5], [30, .25], [48, .75]]) { const a = (P.mv || 0) * Math.sin((t * 1.6 + ph + o) * TAU) * .4, lg = tubePath([[lx, -40], [lx + Math.sin(a) * 10, -20], [lx + Math.sin(a) * 14, -2]], [14, 12, 11]); paint(g, lg, C1, mixHex(C1, '#000000', .2), 3); ink(g, lg, 1.8); g.fillStyle = INK; g.beginPath(); g.ellipse(lx + Math.sin(a) * 14, -1, 7, 3, 0, 0, TAU); g.fill(); }
  const body = P2(q => q.ellipse(0, -62, 74, 40, 0, 0, TAU)); paint(g, body, C0, C1, 9); ink(g, body, 2.2);
  hiLine(g, [[-50, -84], [-10, -98], [30, -94]], 2.2, .7);
  const tl = P2(q => { q.moveTo(-72, -70); q.bezierCurveTo(-96, -76, -96, -100, -82, -100); q.bezierCurveTo(-72, -100, -76, -86, -86, -88); }); g.strokeStyle = INK; g.lineWidth = 5; g.stroke(tl); g.strokeStyle = C1; g.lineWidth = 3; g.stroke(tl);
  g.save(); g.translate(64, -66 + 24 * eat + bob); g.rotate(.5 * eat);
  const hd = P2(q => { q.moveTo(-14, -26); q.bezierCurveTo(10, -34, 34, -20, 42, -4); q.lineTo(42, 14); q.bezierCurveTo(24, 22, 0, 22, -14, 20); q.closePath(); }); paint(g, hd, C0, C1, 6); ink(g, hd, 2);
  const sn = P2(q => q.ellipse(44, 5, 7, 11, 0, 0, TAU)); paint(g, sn, '#d58a82', C1, 2); ink(g, sn, 1.6); g.fillStyle = INK; g.beginPath(); g.arc(44, 1, 1.8, 0, TAU); g.arc(44, 9, 1.8, 0, TAU); g.fill();
  const ear = P2(q => { q.moveTo(2, -26); q.lineTo(-4, -50); q.lineTo(16, -30); q.closePath(); }); paint(g, ear, C0, C1, 3); ink(g, ear, 1.6);
  g.fillStyle = INK; g.beginPath(); g.arc(20, -8, 2.6, 0, TAU); g.fill();
  g.restore(); g.restore();
}
function drawStoneSeat(g, x, y) { const p = P2(q => { q.moveTo(x - 60, y); q.quadraticCurveTo(x - 64, y - 60, x - 10, y - 66); q.quadraticCurveTo(x + 56, y - 64, x + 60, y); q.closePath(); }); paint(g, p, '#cbb6cf', '#8f7aa0', 6); ink(g, p, 2.2); hiLine(g, [[x - 44, y - 30], [x - 20, y - 56]], 2, .7); }

// ---------------------------------------------------------------- people
const lik = (tx, ty, sh = -168) => { tx -= 6; ty -= sh; const d = clamp(Math.hypot(tx, ty), 14, 87.4), phi = Math.atan2(tx, ty), al = Math.acos(clamp((46 * 46 + d * d - 42 * 42) / (92 * d), -1, 1)), a1 = phi - al, e = [Math.sin(a1) * 46, Math.cos(a1) * 46], q = [Math.sin(phi) * d, Math.cos(phi) * d]; return [a1, Math.atan2(q[0] - e[0], q[1] - e[1]) - a1]; };
const withM = (g, r, fn) => { g.save(); g.transform(r.M.a, r.M.b, r.M.c, r.M.d, r.M.e, r.M.f); fn(); g.restore(); };
function hat(g, r, kind, col, dy = 0) {
  withM(g, r, () => { g.translate(0, dy);
    if (kind === 'turban') { const p = P2(q => { q.moveTo(-20, -206); q.bezierCurveTo(-30, -236, -14, -250, 6, -249); q.bezierCurveTo(30, -248, 34, -226, 25, -211); q.quadraticCurveTo(2, -223, -20, -206); q.closePath(); }); paint(g, p, col ? col[2] : '#f4ecdc', col ? col[1] : '#bfa98a', 5); ink(g, p, 2.2); g.strokeStyle = col ? col[1] : '#bfa98a'; g.lineWidth = 2.2; for (const k of [0, 1, 2]) { g.beginPath(); g.moveTo(-20 + k * 6, -212 - k * 10); g.quadraticCurveTo(4, -232 - k * 6, 24 - k * 3, -216 - k * 10); g.stroke(); } }
    else if (kind === 'cap') { const p = P2(q => { q.moveTo(-19, -214); q.lineTo(-14, -262); q.quadraticCurveTo(4, -272, 20, -262); q.lineTo(24, -214); q.quadraticCurveTo(2, -222, -19, -214); q.closePath(); }); paint(g, p, col[0], col[1], 5); ink(g, p, 2.2); pearlLine(g, [[-16, -222], [22, -222]], 7, 1.8, .9); }
    else if (kind === 'band') { leafCord(g, P2(q => { q.moveTo(-17, -222); q.quadraticCurveTo(4, -232, 22, -224); }), 6, { ink: 2 }); }
    else if (kind === 'wreath') { for (let k = 0; k < 7; k++) { const a = -2.8 + k * .42, p = P2(q => q.ellipse(4 + Math.cos(a) * 22, -210 + Math.sin(a) * 18, 8, 4, a + 1.57, 0, TAU)); paint(g, p, VERDI, VERDI_D, 2); ink(g, p, 1.2); } } });
}
function hornShape(g, P, s = 1) {
  const C = catmull(P, 8), n = C.length, W_ = C.map((_, i) => lerp(6, 34, Math.pow(i / (n - 1), 1.5)) * s), p = tubePath(C, W_, true, false);
  paint(g, p, '#d8b98e', '#8a6238', 5 * s); g.save(); g.clip(p); g.strokeStyle = 'rgba(96,60,30,.75)'; g.lineWidth = 2.2 * s; for (let i = 4; i < n - 3; i += 2) { const a = Math.atan2(C[i + 1][1] - C[i - 1][1], C[i + 1][0] - C[i - 1][0]), w = W_[i] * .6; g.beginPath(); g.moveTo(C[i][0] - Math.sin(a) * w, C[i][1] + Math.cos(a) * w); g.lineTo(C[i][0] + Math.sin(a) * w, C[i][1] - Math.cos(a) * w); g.stroke(); } g.restore(); ink(g, p, 2);
  const band = (i0, i1) => { const b = tubePath(C.slice(i0, i1), W_.slice(i0, i1).map(w => w + 4 * s), false, false); leaf(g, b, [P[0][0] - 60 * s, P[3][1] - 60 * s, 260 * s, 260 * s], { lw: 1.6, rimW: 2, scale: .3 * s }); };
  band(0, 4); band(n - 5, n);
  const e = C[n - 1], a = Math.atan2(e[1] - C[n - 2][1], e[0] - C[n - 2][0]), m = P2(q => q.ellipse(e[0], e[1], 7 * s, 19 * s, a, 0, TAU)); g.fillStyle = '#4a2a18'; g.fill(m); ink(g, m, 1.8);
}
const HORNP = [[17, -196], [44, -188], [76, -202], [104, -250]];
function musician(o) {
  const F = { dir: 1, s: 1.02, long: true, hem: -20, ...o }, t = o.t || 0, k = o.k ?? 1;
  if (o.inst === 'horn') { F.armF = lik(54, -186); F.armB = lik(36, -184); F.tilt = -.12 * k; }
  if (o.inst === 'flute') { F.armF = lik(84, -176 + 2 * Math.sin(t * 9)); F.armB = lik(46, -184); F.tilt = .05; }
  if (o.inst === 'harp') { const pl = Math.sin(t * 11) * 10 * k; F.armF = lik(66 + pl, -150 - pl); F.armB = lik(30, -120); }
  F.after = (g, r) => { hat(g, r, o.hat || 'cap', o.hatc || COLS[2]); withM(g, r, () => {
    if (o.inst === 'horn') { hornShape(g, HORNP); for (const dx of [10, -6]) { const h = P2(q => q.arc(44 + dx, -183, 7.5, 0, TAU)); g.fillStyle = SKIN; g.fill(h); ink(g, h, 1.8); } }
    if (o.inst === 'flute') { const p = P2(q => { q.moveTo(16, -194); q.lineTo(128, -168); q.lineTo(126, -160); q.lineTo(14, -186); q.closePath(); }); paint(g, p, '#d8b98e', '#8a6238', 2); ink(g, p, 1.8); g.fillStyle = INK; for (const x of [70, 86, 102]) { g.beginPath(); g.arc(x, -177 + (x - 70) * .23, 2.4, 0, TAU); g.fill(); } for (const [x, y] of [[84, -172], [46, -182]]) { const h = P2(q => q.arc(x, y, 7, 0, TAU)); g.fillStyle = SKIN; g.fill(h); ink(g, h, 1.6); } }
    if (o.inst === 'harp') { g.strokeStyle = INK; g.lineWidth = 1.4; for (let j = 0; j < 8; j++) { const u = j / 8; g.beginPath(); g.moveTo(42 + u * 66, -256 + u * 26); g.lineTo(36 + u * 50, -112 - u * 30 + j * 2); g.stroke(); }
      const neck = tubePath([[34, -104], [40, -262], [112, -228]], [10, 10, 9]); leaf(g, neck, [20, -280, 110, 190], { lw: 1.8, rimW: 2, scale: .4 }); const sb = tubePath([[34, -106], [76, -160], [114, -230]], [14, 12, 8]); paint(g, sb, WOOD, WOOD_D, 3); ink(g, sb, 1.8);
      for (const [x, y] of [[66 + Math.sin(t * 11) * 10 * k, -150 - Math.sin(t * 11) * 10 * k], [30, -120]]) { const h = P2(q => q.arc(x, y, 7, 0, TAU)); g.fillStyle = SKIN; g.fill(h); ink(g, h, 1.6); } } });
    if (o.inst === 'horn') { const q = new DOMPoint(104, -250).matrixTransform(r.M); gpush(q.x, q.y, 44, .8); } };
  return F;
}
function cupIn(g, r) { const h = r.handF; const cup = P2(q => { const x = h[0], y = h[1] - 6; q.moveTo(x - 14, y - 40); q.lineTo(x + 14, y - 40); q.quadraticCurveTo(x + 12, y - 18, x + 3, y - 14); q.lineTo(x + 3, y); q.lineTo(x - 3, y); q.lineTo(x - 3, y - 14); q.quadraticCurveTo(x - 12, y - 18, x - 14, y - 40); q.closePath(); }); leaf(g, cup, [h[0] - 16, h[1] - 50, 32, 50], { lw: 1.6, rimW: 2, scale: .4 }); gpush(h[0], h[1] - 30, 40, .9); }
function rags(g, r) {   // patches and a torn hem on the younger son's tunic
  withM(g, r, () => { for (const [x, y, w, h, c] of [[-14, -150, 16, 20, '#9a7a5a'], [6, -110, 18, 16, '#8a8a7a'], [-20, -78, 14, 16, '#a08a6a']]) { const p = P2(q => q.rect(x, y, w, h)); paint(g, p, c, mixHex(c, '#000000', .3), 2); ink(g, p, 1.4); g.strokeStyle = 'rgba(255,248,232,.7)'; g.lineWidth = 1; for (let k = 2; k < w; k += 5) { g.beginPath(); g.moveTo(x + k, y - 2); g.lineTo(x + k + 2, y + 2); g.stroke(); } }
    g.fillStyle = '#7e6052'; const hz = P2(q => { q.moveTo(-34, -58); for (let k = 0; k <= 8; k++) q.lineTo(-34 + k * 8.5, -58 + (k % 2 ? 12 : 0)); q.lineTo(34, -62); q.closePath(); }); g.fill(hz); ink(g, hz, 1.6); });
}
function robeHem(g, r) { withM(g, r, () => { leafCord(g, P2(q => { q.moveTo(-44, -10); q.quadraticCurveTo(2, -2, 48, -10); }), 7, { ink: 1.8 }); leafCord(g, P2(q => { q.moveTo(-18, -178); q.quadraticCurveTo(4, -168, 22, -178); }), 6, { ink: 1.6 }); }); const q = new DOMPoint(0, -10).matrixTransform(r.M); gpush(q.x, q.y, 70, .9); }
// the younger son, three ways: 'rich' (setting out), 'rag' (the famine), 'robe' (home again)
function son(o = {}) {
  const k = o.look || 'rich', F = { tun: [VERM, VERM_D, VERM_L], hair: '#5a3418', legs: '#8a5a3a', s: 1.02, dir: 1, armF: [.2, .3], armB: [-.15, .3], ...o };
  if (k === 'rich') { F.cloak = F.cloak || [AZUR, AZUR_D]; F.hat = F.hat === undefined ? 'band' : F.hat; }
  if (k === 'rag') { F.tun = RAG; F.bare = true; F.legs = SKIN; F.hair = '#4a2c16'; F.beard = '#4a2c16'; }
  if (k === 'robe') { F.long = true; F.hem = -8; F.cloak = [ROSE, ROSE_D]; F.beard = '#4a2c16'; F.bare = !o.sandals; }
  const prev = o.after; F.after = (g, r) => { if (k === 'rag') rags(g, r); if (k === 'robe') robeHem(g, r); if (o.purse) { const p = new DOMPoint(-20, -96).matrixTransform(r.M); drawPurse(g, p.x, p.y + 20, .8 * (F.s || 1), o.purse); } if (o.cup) cupIn(g, r); if (prev) prev(g, r); };
  return F;
}
const father = (o = {}) => ({ ...FATHER, dir: -1, armF: [.3, .4], armB: [-.15, .3], ...o });
const elder = (o = {}) => ({ ...ELDER, dir: -1, armF: [.2, .3], armB: [-.15, .3], ...o });
function servant(i, o) { return { tun: COLS[(i * 5 + 2) % 6], hair: HAIR[(i * 3 + 1) % 5], beard: i % 2 ? HAIR[(i * 3 + 1) % 5] : null, s: 1, armF: [.4, .6], armB: [-.2, .4], hat: i % 3 === 0 ? 'cap' : null, hatc: COLS[(i + 1) % 6], dir: 1, ...o }; }
function reveler(i, o) { return { tun: COLS[(i * 3 + 1) % 6], cloak: i % 2 ? [COLS[(i + 3) % 6][0], COLS[(i + 3) % 6][1]] : null, hair: HAIR[(i * 2) % 5], beard: i % 3 ? HAIR[(i * 2) % 5] : null, long: i % 3 === 1, hem: -14, s: 1, dir: 1, armF: [.6, 1.0], armB: [-.2, .4], hat: ['turban', 'wreath', null, 'cap'][i % 4], hatc: COLS[(i + 4) % 6], ...o }; }
function citizen(o) { return { tun: [AZUR, AZUR_D, AZUR_L], cloak: [ROSE, ROSE_D], long: true, hem: -12, hair: '#2a1a10', beard: '#2a1a10', s: 1.08, dir: -1, armF: [.4, .5], armB: [-.2, .4], hat: 'turban', hatc: COLS[4], ...o }; }
function drawFigA(g, F) { const r = drawFig(g, F); if (!r) return r; if (F.hat) hat(g, r, F.hat, F.hatc, F.kneel > .5 ? 48 : 0); if (F.after) F.after(g, r); return r; }

// ---------------------------------------------------------------- close-ups: the hands and the ring
function drawHandArm(g, o) {   // local: wrist at 0, reaching toward +x. o: {sleeve:[c,d], gold, curl 0..1, part: 'arm' | 'fingers', ring}
  const c = o.curl || 0, T = (pts, ws) => { const p = tubePath(pts, ws); paint(g, p, SKIN, SKIN_D, 4); ink(g, p, 2.2); };
  if (o.part !== 'fingers') {
    const fa = tubePath([[-150, 0], [-60, 0], [4, 0]], [54, 48, 44]); paint(g, fa, SKIN, SKIN_D, 7); ink(g, fa, 2.4);
    const sl = P2(q => { q.moveTo(-700, -78); q.bezierCurveTo(-460, -70, -260, -56, -92, -48); q.quadraticCurveTo(-80, 0, -92, 50); q.bezierCurveTo(-200, 66, -330, 120, -700, 170); q.closePath(); }); paint(g, sl, o.sleeve[0], o.sleeve[1], 14); g.save(); g.clip(sl); g.strokeStyle = o.sleeve[1]; g.lineWidth = 5; g.lineCap = 'round'; for (const [a, b] of [[-30, -10], [6, 30], [30, 64]]) { g.beginPath(); g.moveTo(-640, a * 2); g.quadraticCurveTo(-380, b, -130, a * .5); g.stroke(); } g.restore(); ink(g, sl, 2.6);
    if (o.gold) { leafCord(g, P2(q => { q.moveTo(-95, -44); q.quadraticCurveTo(-84, 0, -95, 46); }), 15, { ink: 2.6 }); gpush(-88, 0, 90, .9); } else { g.strokeStyle = o.sleeve[1]; g.lineWidth = 6; g.beginPath(); g.moveTo(-104, -44); g.quadraticCurveTo(-94, 0, -104, 46); g.stroke(); }
    pearlLine(g, [[-122, -42], [-112, 0], [-122, 46]], 11, 2.8, .95);
    const pm = P2(q => { q.moveTo(-6, -23); q.bezierCurveTo(14, -32, 44, -38, 66, -32); q.quadraticCurveTo(76, 0, 68, 30); q.bezierCurveTo(44, 38, 14, 32, -6, 23); q.closePath(); }); paint(g, pm, SKIN, SKIN_D, 5); ink(g, pm, 2.4); g.fillStyle = SKIN; g.fillRect(-14, -18, 20, 36);
    T([[10, -22], [34 - 4 * c, lerp(-54, -44, c)], [lerp(66, 70, c), lerp(-66, -40, c)]], [19, 17, 13]);
  }
  if (o.part !== 'arm') for (let i = 3; i >= 0; i--) { const y = -24 + i * 16; T([[62, y], [lerp(98, 92, c), lerp(y * 1.3, y + 8, c)], [lerp(134 - Math.abs(i - 1.4) * 8, 106, c), lerp(y * 1.6, y + 30, c)]], [17, 16, 12]);
    if (o.ring !== undefined && i === 2) { const u = clamp(o.ring), rx = lerp(150, 92, eo(u)), ry = lerp(y * 1.4 - 10, y * 1.3, u); const rg = P2(q => { q.ellipse(rx, ry, 8, 13, .1, 0, TAU); q.ellipse(rx, ry, 4, 8.5, .1, 0, TAU); }); leaf(g, rg, [rx - 9, ry - 14, 18, 28], { lw: 1.8, rimW: 2, rule: 'evenodd', scale: .2 }); const gem = P2(q => q.arc(rx, ry - 13, 5, 0, TAU)); paint(g, gem, VERM, VERM_D, 2); ink(g, gem, 1.4); g.fillStyle = 'rgba(255,252,240,.9)'; g.beginPath(); g.arc(rx - 1.5, ry - 14.5, 1.4, 0, TAU); g.fill(); gpush(rx, ry, 40, 1.2); } }
}
function drawRingScene(g, R_) {   // the father's hand puts the ring on the son's hand; local frame at (x, y)
  const { x, y, k } = R_, save = GPM;
  const put = (tx, ty, th, flip, o) => { g.save(); g.translate(tx, ty); g.rotate(th); if (flip) g.scale(1, -1); GPM = new DOMMatrix().translate(tx, ty).rotate(th * 180 / Math.PI).scale(1, flip ? -1 : 1); drawHandArm(g, o); GPM = save; g.restore(); };
  const S = { sleeve: [ROSE, ROSE_D], gold: true, curl: .1, ring: k }, F_ = { sleeve: [ULTRA, ULTRA_D], gold: false, curl: .7 };
  put(x - 60, y + 40, -.08, false, { ...S, part: 'arm' }); put(x - 60, y + 40, -.08, false, { ...S, part: 'fingers' });
  const fx = lerp(x + 240, x + 150, eo(k)), fy = lerp(y - 120, y - 60, eo(k)); put(fx, fy, Math.PI + .5, true, { ...F_, part: 'arm' }); put(fx, fy, Math.PI + .5, true, { ...F_, part: 'fingers' });
}

// ---------------------------------------------------------------- the world at time t
function drawWorld(g, st) {
  DIM = st.dim; GP = []; GPM = null; const t = st.t, I = g.getTransform().inverse(), c = [[0, 0], [W, 0], [0, H], [W, H]].map(p => new DOMPoint(p[0], p[1]).matrixTransform(I)); VR = [Math.min(...c.map(p => p.x)), Math.min(...c.map(p => p.y)), Math.max(...c.map(p => p.x)), Math.max(...c.map(p => p.y))];
  drawSky(g); drawStars(g);
  if (st.sun) drawSun(g, st.sun.x, st.sun.y, 120, t, st.sun.k ?? 1);
  if (!st.famine) for (const k of WD.clouds) drawCloud(g, k);
  for (const S of WD.far) drawSpire(g, S); for (const S of WD.back) drawSpire(g, S);
  drawCity(g, st);
  drawLand(g, st); drawTufts(g, st);
  for (const [x, y, s] of [[3000, 2120, 1.4], [3180, 2160, 1.1], [4700, 2100, 1.5], [4880, 2150, 1.15], [5600, 2110, 1.3]]) drawPalm(g, x, y, s, t);
  for (const [x, y, s] of [[200, 2160, 1.5], [1780, 2050, 1.1], [2600, 2080, 1.2], [3800, 2070, 1.3]]) drawOlive(g, x, y, s, 1, 0, x > 1000 && x < 3000);
  for (const [x, y, r, a] of WD.flowers) if (vis(x - r, y - r, x + r, y + r)) { const p = P2(q => star8(q, x, y, r, .5, a, 6)); leaf(g, p, [x - r, y - r, 2 * r, 2 * r], { lw: 1.2, rimW: 1.2, scale: .3 }); g.fillStyle = 'rgba(255,252,240,.9)'; g.beginPath(); g.arc(x, y, 2.2, 0, TAU); g.fill(); gpush(x, y, r * 2.4, .8); }
  drawOlive(g, 9150, GY - 40, 1.6, st.famine ? 0 : 1, 1); drawOlive(g, 7700, GY - 60, 1.3, st.famine ? 0 : 1, 0);
  for (const S of WD.sheep) if (vis(S.x - 60, S.y - 60, S.x + 60, S.y)) drawSheep(g, S.x, S.y, S.dir, 1, 0);
  drawHouse(g, st);
  drawLoggia(g, st);
  drawFence(g, 8300, 9600, GY - 60);
  if (st.lamps) for (const x of [700, 900, 1100, 1300]) if (vis(x - 40, GY - 560, x + 40, GY - 300)) drawLamp(g, x, GY - 330, t);
  // figures in the loggia stand behind the table; pigs and the trough; everyone else in depth order
  if (st.feastFar) { for (const F of st.feastFar) drawFigA(g, F); }
  if (vis(LX0, GY - 200, LX1, GY + 40)) drawTable(g, LX0 + 70, LX1 - 70, GY + 4, st, st.famine ? 0 : 1);
  if (st.feastHome) { for (const F of st.feastHome) drawFigA(g, F); if (vis(620, GY - 140, 1340, GY + 120)) drawTable(g, 660, 1300, GY + 110, st, 1); }
  if (vis(8600, GY - 120, 8840, GY + 10)) drawTrough(g, 8720, GY - 30, st.famine ? 14 : 14);
  const pigs = (st.pigs === false ? [] : WD.pigs.map(P => ({ ...P, pig: true, mv: P.eat ? 0 : .2 })));
  const figs = (st.figs || []).concat(pigs).filter(F => F.pig || vis(F.x - 420, F.y - 560, F.x + 420, F.y + 80)).sort((a, b) => a.y - b.y || (a.z || 0) - (b.z || 0));
  if (st.seat) drawStoneSeat(g, st.seat[0], st.seat[1]);
  for (const F of figs) { if (F.pig) drawPig(g, F, t); else drawFigA(g, F); }
  for (const cn of st.coins || []) drawCoin(g, cn.x, cn.y, cn.r || 12, cn.spin || 0, cn.dim);
  if (st.chest) drawChest(g, st.chest.x, st.chest.y, st.chest.open, st.chest.n, t);
  if (st.purse) drawPurse(g, st.purse.x, st.purse.y, st.purse.s, st.purse.full, st.purse.open);
  if (st.podsF) for (const p of st.podsF) drawPod(g, p[0], p[1], p[2], p[3]);
  if (st.ring) drawRingScene(g, st.ring);
  if (st.tear) { const [x, y, k] = st.tear; g.fillStyle = `rgba(240,248,255,${.9 * k})`; g.beginPath(); g.ellipse(x, y + 18 * k, 3.4, 5, 0, 0, TAU); g.fill(); g.strokeStyle = 'rgba(80,110,190,.8)'; g.lineWidth = 1; g.stroke(); }
}
