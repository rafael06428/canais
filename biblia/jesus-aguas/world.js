'use strict';
// Jesus anda sobre as águas (Mateus 14:22–33): one painted world, 7600 × 3000: the mountain of prayer on the left, the beach,
// the sea of Galilee in section down to its floor, the boat of the twelve in the middle of it, the far shore on the right.

const WW = 7600, WH = 3000, HOR = 1520, SL = 1520, GY = 1520, FLOOR = 2760;
const GRD = [[-3000, 1180], [200, 1150], [420, 1040], [560, 860], [700, 720], [820, 650], [900, 640], [1040, 642], [1120, 690], [1240, 840], [1380, 960], [1520, 1080], [1680, 1240], [1850, 1360], [2050, 1440], [2300, 1482], [2480, 1500], [2600, 1522],
  [2750, 1560], [2950, 1640], [3150, 1780], [3400, 2050], [3650, 2350], [3900, 2560], [4300, 2700], [5000, 2770], [5600, 2750], [6200, 2700], [6550, 2500], [6800, 2150], [7000, 1780], [7150, 1540], [7300, 1470], [7600, 1450], [WW + 3000, 1440]];
const GRDs = catmull(GRD, 3);
function gy(x) { for (let i = 1; i < GRDs.length; i++) if (x <= GRDs[i][0]) { const a = GRDs[i - 1], b = GRDs[i]; return lerp(a[1], b[1], (x - a[0]) / (b[0] - a[0] || 1)); } return 1440; }
const PRAYX = 960, BX = 5400, JX = 4660;      // where he prays; the boat in the storm; where he stands when he speaks
let WD = null;
function topAt(x) { return x < 1700 ? 1120 : 1500; }

function buildWorld() {
  const R = mulberry(77);
  const sky = skyBits(R, topAt, 48);
  const far = [], back = [], reef = [];
  cluster(far, R, 3650, SL + 10, 190, 260, 3, [PALE.lil, PALE.az, PALE.ro], { pale: true });
  cluster(far, R, 6350, SL + 10, 230, 250, 3, [PALE.az, PALE.ro, PALE.lil], { pale: true, shift: 1 });
  cluster(far, R, 7250, SL + 10, 420, 280, 3, [PALE.ro, PALE.lil], { pale: true });
  cluster(back, R, 330, 1240, 760, 300, 4, [MIDP.li, MIDP.ro, MIDP.az]); cluster(back, R, 1560, 1330, 620, 230, 3, [MIDP.ro, MIDP.li, MIDP.ve]);
  cluster(back, R, -420, 1220, 560, 320, 3, [MIDP.az, MIDP.li]); cluster(back, R, 2120, 1470, 250, 170, 3, [PALE.ro, PALE.lil], { pale: true });
  cluster(reef, R, 4080, FLOOR - 60, 420, 260, 4, [MIDP.li, MIDP.ve, MIDP.ro]); cluster(reef, R, 6180, FLOOR - 10, 520, 280, 4, [MIDP.az, MIDP.li, MIDP.ro], { shift: 1 });
  const b9 = () => Array.from({ length: 9 }, () => .6 + R() * .7);
  const clouds = [{ x: 1500, y: 330, w: 620, s: .8 }, { x: 3000, y: 520, w: 700, s: .85 }, { x: 6900, y: 480, w: 700, s: .9 }].map(c => ({ ...c, bumps: b9() }));
  const storm = []; for (let i = 0; i < 9; i++) storm.push({ x: 3000 + i * 560 + R() * 160, y: 380 + (i % 3) * 170 + R() * 60, w: 1100 + R() * 300, s: 1.5 + R() * .5, side: i < 4 ? -1 : 1, bumps: b9() });
  const weeds = []; for (let i = 0; i < 40; i++) { const x = 3900 + R() * 2600; weeds.push({ x, h: 180 + R() * 420, ph: R() * 6, c: i % 3, w: 14 + R() * 11 }); }
  const school = []; for (let i = 0; i < 34; i++) { const k = i % 4; school.push({ x: [4150, 6050, 5250, 5650][k] + (R() - .5) * 560, y: [2150, 2080, 2420, 2240][k] + (R() - .5) * 260, s: .6 + R() * .6, dir: k % 2 ? -1 : 1, ph: R() * 6, c: k }); }
  const bub = []; for (let i = 0; i < 70; i++) bub.push([3700 + R() * 3000, R(), 4 + R() * 8, .5 + R()]);
  const tufts = []; for (let i = 0; i < 130; i++) { const x = -200 + R() * 2700; tufts.push([x, gy(x) + 10 + R() * 240, R(), R()]); }
  for (let i = 0; i < 18; i++) { const x = 7300 + R() * 700; tufts.push([x, gy(x) + 10 + R() * 160, R(), R()]); }
  const gusts = []; for (let i = 0; i < 26; i++) gusts.push({ x: R() * 5200, y: 560 + R() * 820, l: 300 + R() * 420, sp: .8 + R() * .6, c: R() < .5 ? -1 : 1, s: .7 + R() * .7 });
  const tuns = [[LILAC, LILAC_D, LILAC_L], [AZUR_L, AZUR_D, '#b7d6ea'], [ROSE, ROSE_D, '#f4c4cc'], ['#c9a46a', '#8a6a3a', '#ead2a4'], [VERDI, VERDI_D, '#9fd8c0'], ['#d4877c', '#94503f', '#f4c4b6'], ['#e6d6cc', '#b08a7c', '#fff']];
  const hairs = ['#2a1a10', '#7a4518', '#3a2416', '#5a3418', '#1f1410', '#8a5a2a'];
  // the eleven (Peter is drawn apart): a back row and a front row of the boat
  const crew = [[-318, 0, 0, 0], [-196, 0, 1, 1], [-78, 0, 2, 2], [78, 0, 3, 3], [204, 0, 4, 0], [322, 0, 5, 4], [-252, 1, 3, 5], [-130, 1, 4, 2], [128, 1, 0, 1], [256, 1, 2, 3], [6, 1, 1, 4]]
    .map(([x, row, c, h], i) => ({ x, row, y: row ? -44 : -72, s: row ? .92 : .86, tun: tuns[c], long: true, hair: hairs[h], beard: i === 4 ? null : hairs[h], i }));
  const crowd = []; for (let i = 0; i < 17; i++) crowd.push({ x: 1880 + i * 27 + R() * 22, dy: R() * 74, s: .72 + R() * .14, tun: tuns[i % 7], long: true, hair: hairs[(i * 5) % 6], beard: i % 3 ? hairs[(i * 5) % 6] : null, sp: .8 + R() * .5, ph: R() * 6 });
  WD = { ...sky, far, back, reef, clouds, storm, weeds, school, bub, tufts, gusts, crew, crowd };
}
const JES = { tun: [VERM, VERM_D, VERM_L], cloak: [ULTRA, ULTRA_D], long: true, hem: -26, bare: true, hair: '#5a3418', beard: '#5a3418', longhair: true, aureole: true, s: 1.04 };
const PET = { tun: ['#f1e7d4', '#bfa98a', '#fff'], cloak: [VERDI, VERDI_D], long: true, hem: -26, bare: true, hair: '#b9b4aa', beard: '#c9c4ba', s: 1 };

// ---------------------------------------------------------------- the sea in section. S = {K storm 0..1, hush: [[x, r, k]..], hx: [[a, b]..] no crests there, mir 0..1 the stars mirrored}
function seaAmp(x, S) { let a = S.K; for (const [hx, r, k] of S.hush || []) { const d = (x - hx) / r; a *= 1 - k * Math.exp(-d * d); } return a; }
function seaY(x, t, S) { const A = 88 * seaAmp(x, S), q = .35 + .65 * Math.min(1, S.K * 1.6); return SL + A * (.6 * Math.sin(x / 240 + t * 1.8) + .4 * Math.sin(x / 121 + t * 2.7)) + q * (6 * Math.sin(x / 70 + t * 1.8) + 3 * Math.sin(x / 23 - t * 2.6)); }
function seaB(x, t, S) { return SL - 46 - 10 * S.K + 62 * S.K * (.6 * Math.sin(x / 190 + t * 1.5 + 2) + .4 * Math.sin(x / 97 + t * 2.2)) * (seaAmp(x, S) * .6 + .4 * S.K) / Math.max(.01, S.K) + 3 * Math.sin(x / 60 + t * 1.4); }
function drawCrest(g, x, y, s, t, k = 0, big = 0) {   // a curling crest, running to the left with the wind
  const X = d => x - d, body = q => { q.moveTo(X(-s * 2.6), y + s * .7); q.bezierCurveTo(X(-s * 1.2), y - s * .2, X(-s * .9), y - s * 1.7, X(s * .3), y - s * 1.8); q.bezierCurveTo(X(s * 1.4), y - s * 1.8, X(s * 1.6), y - s * .6, X(s * .8), y - s * .4); q.bezierCurveTo(X(s), y - s * 1.1, X(s * .2), y - s * 1.2, X(-s * .1), y - s * .6); q.bezierCurveTo(X(-s * .2), y, X(s * .6), y + s * .5, X(s * 2.2), y + s * .8); };
  const c = P2(q => { body(q); q.closePath(); }); g.fillStyle = AZUR_L; g.fill(c); rimShade(g, c, AZUR, big ? 26 : 7); maskErase(g, c);
  if (big) { g.save(); g.clip(c); g.strokeStyle = 'rgba(255,252,238,.85)'; g.lineCap = 'round'; for (let j = 0; j < 5; j++) { const o = .16 + j * .17; g.lineWidth = (7 - j) * LWH; g.beginPath(); g.moveTo(X(-s * (2.3 - o * 1.2)), y + s * .7); g.bezierCurveTo(X(-s * (1.1 - o)), y - s * .1, X(-s * (.8 - o)), y - s * (1.6 - o), X(s * .34), y - s * (1.72 - o * .9)); g.stroke(); } g.restore(); }
  ink(g, P2(body), 2.4);
  g.fillStyle = 'rgba(255,252,238,.95)'; const n = big ? 14 : 6; for (let j = 0; j < n; j++) { const u = j / (n - 1); g.beginPath(); g.arc(X(-s * .7 + u * s * 1.95), y - s * (1.75 + .35 * Math.sin(u * 3 + t * 5 + k)) + (big ? u * u * s * .5 : 0), (3.4 + 2 * Math.sin(j * 2 + t * 6)) * LWH * (big ? 1.8 : 1), 0, TAU); g.fill(); }
}
function seaTop(t, S) { if (S._top && S._t === t) return S._top; const top = []; for (let x = 2500; x <= 7400; x += 24) top.push([x, seaY(x, t, S)]); S._top = top; S._t = t; return top; }
function drawSeaBack(g, st) {   // the far row of waves, behind the boat and the walkers
  const t = st.t, S = st.sea, top = []; for (let x = 2560; x <= 7300; x += 30) top.push([x, seaB(x, t, S)]);
  const p = polyPath(top.concat([[7300, 1800], [2560, 1800]]), true); g.fillStyle = '#2c6490'; g.fill(p); maskErase(g, p);
  g.save(); g.clip(p); g.strokeStyle = 'rgba(255,252,238,.5)'; g.lineWidth = 2.2 * LWH; g.lineCap = 'round'; g.beginPath(); for (let x = 2560 - ((t * 24) % 110); x < 7300; x += 110) { const y = seaB(x, t, S) + 26; g.moveTo(x - 14, y); g.arc(x, y + 4, 15, Math.PI * 1.1, Math.PI * 1.9); } g.stroke(); g.restore();
  if (S.K > .15) for (let k = 0; k < 17; k++) { const x = 2700 + (((k * 270 + 90 - t * 70) % 4500) + 4500) % 4500, a = S.K; if (S.hb && x > S.hb[0] && x < S.hb[1]) continue; drawCrest(g, x, seaB(x, t, S) + 8, (24 + 22 * h2(k, 8)) * a, t, k); }
  ink(g, polyPath(top), 2.4);
  g.fillStyle = 'rgba(255,252,238,.75)'; for (let i = 0; i < top.length; i += 2) { g.beginPath(); g.arc(top[i][0], top[i][1] + 5, 3 * LWH, 0, TAU); g.fill(); }
}
function drawSea(g, st) {
  const t = st.t, S = st.sea, top = seaTop(t, S), p = polyPath(top.concat([[7400, 6000], [2500, 6000]]), true);
  g.fillStyle = AZUR; g.fill(p); maskErase(g, p);
  g.save(); g.clip(p);
  const gr = g.createLinearGradient(0, SL, 0, FLOOR); gr.addColorStop(0, 'rgba(61,127,166,0)'); gr.addColorStop(.22, 'rgba(38,84,150,.8)'); gr.addColorStop(.55, 'rgba(30,52,140,.96)'); gr.addColorStop(1, 'rgba(18,28,96,1)'); g.fillStyle = gr; g.fillRect(2000, SL - 200, WW, 5000);
  if (!g.__paint) { g.__paint = g.createPattern(PAINTC, 'repeat'); g.__paint.setTransform(new DOMMatrix().scale(1.1)); }
  g.globalAlpha = .34; g.fillStyle = g.__paint; g.fillRect(2000, SL - 300, WW, 5000); g.globalAlpha = 1;
  g.lineCap = 'round';
  for (let r = 0; r < 11; r++) { const y = SL + 60 + r * (58 + r * 5), sc = .9 + r * .07; g.strokeStyle = `rgba(255,252,238,${.72 * (1 - r / 12)})`; g.lineWidth = 2.4 * LWH; g.beginPath();
    for (let x = 2400 + ((r * 37 + t * 34 * (r % 2 ? 1 : -1)) % 130 + 130) % 130; x < 7500; x += 130) { const yy = y + (seaY(x, t, S) - SL) * Math.max(0, 1 - r / 5); g.moveTo(x - 17 * sc * Math.cos(Math.PI * .1), yy - 17 * sc * Math.sin(Math.PI * .1)); g.arc(x, yy, 17 * sc, Math.PI * 1.1, Math.PI * 1.9); } g.stroke(); }
  for (let i = 0; i < 60; i++) triad(g, 3400 + h2(i, 3) * 3600, SL + 600 + h2(i, 9) * 620, 2.4, .38, i);
  if (S.mir > 0) drawMirror(g, st, S.mir);
  g.restore();
  if (S.K > .05) for (let k = 0; k < 21; k++) { const x = 2700 + (((k * 224 - t * 95) % 4600) + 4600) % 4600, a = seaAmp(x, S); if (a < .14 || (S.hx || []).some(h => x > h[0] && x < h[1])) continue; drawCrest(g, x, seaY(x, t, S), (36 + 28 * h2(k, 5)) * a, t, k); }
  ink(g, polyPath(top), 2.8);
  g.fillStyle = 'rgba(255,252,238,.92)'; for (let i = 0; i < top.length; i += 2) { const [x, y] = top[i]; if (x < 2610 || x > 7150) continue; g.beginPath(); g.arc(x, y + 5, (3.6 + 2 * Math.sin(x * .05 + t * 4)) * LWH, 0, TAU); g.fill(); }
}
function drawMirror(g, st, k) {   // the still water holds the stars: leaf laid a second time, upside down
  for (const s of WD.stars) { if (s.x < 3000 || s.x > 6900) continue; const y = SL + 70 + (1200 - s.y) * .62, x = s.x + 5 * Math.sin(st.t * 1.4 + s.x), r = s.r * 1.7 * eo(clamp(k * 1.8 - h2(Math.round(s.x), 3) * .8)); if (r < 2 || y < SL + 60) continue;
    const p = new Path2D(), q = P2(z => star8(z, 0, 0, r, s.n === 6 ? .5 : .42, -s.rot, s.n)); p.addPath(q, new DOMMatrix().translate(x, y).scale(1.15, .5)); leaf(g, p, [x - r * 1.2, y - r, r * 2.4, r * 2], { lw: 1.6, rimW: 2 }); gpush(x, y, r * 2.4, .9);
    g.strokeStyle = `rgba(255,252,238,${.55 * k})`; g.lineWidth = 2 * LWH; g.beginPath(); g.moveTo(x - r * 1.9, y + r * .8); g.quadraticCurveTo(x, y + r * .95, x + r * 1.9, y + r * .8); g.stroke(); }
  if (st.moon) { const n = 11; for (let i = 0; i < n; i++) { const u = i / n, y = SL + 34 + i * 38, w = (84 - u * 50) * (.8 + .2 * Math.sin(st.t * 2 + i)) * clamp(k * 2 - u); if (w < 3) continue; const x = st.moon.x + 10 * Math.sin(i * 2.1 + st.t * 1.2), p = P2(q => q.ellipse(x, y, w, 8, 0, 0, TAU)); g.fillStyle = `rgba(244,242,238,${.9 - u * .4})`; g.fill(p); ink(g, p, 1.4, 'rgba(60,70,120,.7)'); } }
}
// water over what has gone under: tint and a fresh surface line between x0 and x1
function waterOver(g, st, x0, x1, a = .6) {
  const top = seaTop(st.t, st.sea).filter(q => q[0] >= x0 - 24 && q[0] <= x1 + 24); if (top.length < 2) return;
  const p = polyPath(top.concat([[x1, SL + 700], [x0, SL + 700]]), true), cx = (x0 + x1) / 2, rg = g.createRadialGradient(cx, SL + 70, 0, cx, SL + 70, 190); rg.addColorStop(0, `rgba(38,88,152,${a})`); rg.addColorStop(.6, `rgba(36,82,148,${a})`); rg.addColorStop(1, 'rgba(34,76,144,0)'); g.save(); g.clip(p); g.fillStyle = rg; g.fillRect(cx - 200, SL - 130, 400, 400); g.restore();
  ink(g, polyPath(top), 2.8); g.fillStyle = 'rgba(255,252,238,.95)'; for (const q of top) { g.beginPath(); g.arc(q[0], q[1] + 4, 4 * LWH, 0, TAU); g.fill(); }
}
// a footstep on the sea: gold leaf laid on the water. k 0..1 laid, lit 0..1 (it goes dark when faith fails)
function drawRing(g, x, y, k, lit = 1, s = 1) {
  if (k <= 0 || lit <= .02) return; const e = eo2(k), el = (r, ry) => P2(q => q.ellipse(x, y, r, ry, 0, 0, TAU));
  g.save(); g.globalAlpha *= clamp(lit * 1.4);
  if (lit > .45) { const rr = (24 + 20 * e) * s; leafCord(g, el(rr, rr * .25), 4.5 * s, { ink: 2 }); const c = el(23 * s * Math.min(1, k * 2.5), 6.6 * s * Math.min(1, k * 2.5)); leaf(g, c, [x - 28 * s, y - 7 * s, 56 * s, 14 * s], { lw: 1.6, rimW: 1.5, scale: .24, dim: .15 }); gpush(x - 10 * s, y - 2, 40 * s, .75); pearls(g, x, y, 0, 1, .01);
    if (k < 1) { const r2 = (30 + 90 * e) * s; g.globalAlpha *= 1 - k; leafCord(g, el(r2, r2 * .25), 4 * s, { ink: 1.4 }); } }
  else { const rr = (44 + 40 * (1 - lit / .45)) * s; g.strokeStyle = `rgba(20,31,102,.9)`; g.lineWidth = 5 * LWH; g.stroke(el(rr, rr * .25)); }
  g.restore();
}
function drawWind(g, st) {   // the contrary wind: white-lead scrolls running to the left
  const k = st.wind; if (!(k > 0)) return; const t = st.t; g.lineCap = 'round'; g.lineJoin = 'round';
  for (const w of WD.gusts) { const L = w.l, x = 7300 - ((w.x + t * 620 * w.sp) % 5200), r = 26 * w.s, a = k * .8 * Math.min(1, (x - 2100) / 600); if (a <= 0) continue;
    const p = P2(q => { q.moveTo(x + L, w.y + 10 * Math.sin(t * 3 + w.x)); q.bezierCurveTo(x + L * .7, w.y - 18, x + L * .35, w.y + 16, x, w.y); for (let j = 1; j <= 16; j++) { const u = j / 16, an = Math.PI / 2 * w.c + (Math.PI * 1.75 * u) * w.c, rr = r * (1 - .62 * u), cy = w.y - w.c * r; q.lineTo(x + Math.cos(an) * rr * 1.0, cy + Math.sin(an) * rr); } });
    g.strokeStyle = `rgba(20,28,90,${a * .7})`; g.lineWidth = 8 * LWH * w.s; g.stroke(p); g.strokeStyle = `rgba(250,250,255,${a})`; g.lineWidth = 4.2 * LWH * w.s; g.stroke(p); }
}
function drawFullMoon(g, x, y, r, k = 1) { if (k <= 0) return; const p = P2(q => q.arc(x, y, r * k, 0, TAU)); paint(g, p, '#f4f2ee', '#b9bccb', 12); ink(g, p, 2.8); g.fillStyle = 'rgba(160,166,190,.45)'; for (const [a, b, c] of [[-.3, -.2, .2], [.25, .15, .26], [-.1, .45, .14], [.35, -.4, .12]]) { g.beginPath(); g.arc(x + a * r, y + b * r, c * r * k, 0, TAU); g.fill(); } pearls(g, x, y, r * 1.22 * k, 30, 3, .9); }

// ---------------------------------------------------------------- the boat (local space: waterline y = 0, bow at +x)
const HULLP = () => P2(q => { q.moveTo(-500, -318); q.bezierCurveTo(-470, -226, -400, -152, -270, -140); q.lineTo(270, -140); q.bezierCurveTo(400, -152, 500, -236, 545, -360); q.bezierCurveTo(560, -150, 470, 50, 300, 92); q.lineTo(-290, 92); q.bezierCurveTo(-430, 56, -520, -120, -500, -318); q.closePath(); });
function boatMatrix(A) { return new DOMMatrix().translate(A.x, A.y).rotate((A.rot || 0) * 180 / Math.PI); }
function boatW(A, p) { const q = new DOMPoint(p[0], p[1]).matrixTransform(boatMatrix(A)); return [q.x, q.y]; }
// A: {x, y, rot, crew: [figs], row: 0..1 rowing, wind 0..1}
function drawBoat(g, A, t) {
  g.save(); g.translate(A.x, A.y); g.rotate(A.rot || 0); const save = GPM; GPM = boatMatrix(A); const w = A.wind || 0;
  const mast = P2(q => { q.moveTo(28, -60); q.lineTo(33, -800); q.lineTo(47, -800); q.lineTo(54, -60); q.closePath(); }); paint(g, mast, WOOD, WOOD_D, 4); ink(g, mast, 2.4);
  g.strokeStyle = '#5a3a1e'; g.lineWidth = 3 * LWH; for (const x of [-430, -200, 290, 470]) { g.beginPath(); g.moveTo(40, -780); g.lineTo(x, Math.abs(x) > 400 ? -200 : -140); g.stroke(); }
  // the sail, furled on its yard; a loose corner beats in the wind
  const yy = -690, n = 9, bot = []; for (let i = 0; i <= n * 4; i++) { const u = i / (n * 4); bot.push([lerp(330, -250, u) - 14 * w, yy + 26 + 34 * Math.abs(Math.sin(u * n * Math.PI)) * (1 + .18 * w * Math.sin(t * 9 + i))]); }
  const loose = P2(q => { const f = 26 * Math.sin(t * 8), f2 = 26 * Math.sin(t * 8 + 1.4); q.moveTo(-250, yy - 12); q.bezierCurveTo(-320 - 60 * w, yy - 10 + f, -350 - 110 * w, yy + 60 - 40 * w + f2, lerp(-262, -470, w), yy + lerp(190, 60, w) + f); q.bezierCurveTo(-300 - 60 * w, yy + 110, -230, yy + 80, -180, yy + 30); q.closePath(); }); paint(g, loose, '#f3ecdc', '#c9b99a', 8); ink(g, loose, 2.4);
  const sail = P2(q => { q.moveTo(-250, yy - 14); q.lineTo(330, yy - 14); bot.forEach(b => q.lineTo(b[0], b[1])); q.closePath(); }); paint(g, sail, '#f3ecdc', '#c9b99a', 9); ink(g, sail, 2.4);
  g.strokeStyle = AZUR; g.lineWidth = 8; for (let i = 1; i < n; i++) { const x = lerp(330, -250, i / n) - 8 * w; g.beginPath(); g.moveTo(x, yy - 12); g.lineTo(x, yy + 30); g.stroke(); }
  const yard = P2(q => q.rect(-290, yy - 24, 660, 16)); paint(g, yard, WOOD, WOOD_D, 3); ink(g, yard, 2.2);
  for (const x of [-290, 370]) { const c = P2(q => q.arc(x, yy - 16, 12, 0, TAU)); leaf(g, c, [x - 12, yy - 28, 24, 24], { lw: 1.6, rimW: 2 }); gpush(x, yy - 16, 40, .8); }
  const pen = P2(q => { const f = 18 * Math.sin(t * 7) * w, L = lerp(34, 190, w), D = lerp(120, 10, w); q.moveTo(36, -800); q.quadraticCurveTo(36 - L * .5, -806 + f + D * .3, 36 - L, -786 - f + D); q.quadraticCurveTo(36 - L * .5, -776 + f + D * .5, 36, -756); q.closePath(); }); paint(g, pen, ROSE, ROSE_D, 4); ink(g, pen, 2);
  const tp = P2(q => q.arc(40, -814, 16, 0, TAU)); leaf(g, tp, [24, -830, 32, 32], { lw: 1.6, rimW: 2 }); gpush(40, -814, 60, 1);
  for (const F of A.crew || []) { const r = drawFig(g, F); if (F.after) F.after(g, r); }
  const hull = HULLP(); paint(g, hull, '#9a603a', '#683a1e', 14); g.save(); g.clip(hull); g.strokeStyle = 'rgba(62,34,16,.55)'; g.lineWidth = 2.6; for (let y = -126; y < 110; y += 36) { g.beginPath(); g.moveTo(-560, y - 70); g.quadraticCurveTo(0, y + 34, 580, y - 84); g.stroke(); }
  const R = mulberry(3); g.fillStyle = 'rgba(40,20,8,.75)'; for (let i = 0; i < 46; i++) { g.beginPath(); g.arc(-480 + R() * 960, -130 + R() * 210, 2.6, 0, TAU); g.fill(); }
  const band = P2(q => { q.moveTo(-520, -270); q.bezierCurveTo(-440, -130, -380, -98, -270, -92); q.lineTo(270, -92); q.bezierCurveTo(380, -98, 480, -150, 560, -290); }); g.strokeStyle = INK; g.lineWidth = 30; g.stroke(band); g.strokeStyle = VERDI; g.lineWidth = 24; g.stroke(band); g.restore();
  pearlLine(g, catmull([[-470, -196], [-400, -124], [-270, -92], [0, -90], [270, -92], [400, -130], [494, -206]], 5), 24, 3, .95);
  ink(g, hull, 2.8);
  leafCord(g, P2(q => { q.moveTo(-498, -318); q.bezierCurveTo(-468, -226, -400, -152, -270, -141); q.lineTo(270, -141); q.bezierCurveTo(400, -152, 498, -236, 543, -358); }), 11, { ink: 2.4 });
  leafCord(g, P2(q => { q.moveTo(543, -358); q.bezierCurveTo(562, -420, 516, -456, 488, -428); q.bezierCurveTo(470, -406, 498, -386, 510, -406); }), 12, { ink: 2.4 });
  leafCord(g, P2(q => { q.moveTo(-498, -318); q.bezierCurveTo(-520, -376, -482, -404, -460, -382); }), 12, { ink: 2.4 });
  gpush(538, -400, 90, 1); for (const x of [-250, 0, 250]) gpush(x, -141, 130, .7); gpush(-494, -350, 80, .9);
  // oars
  const rw = A.row || 0; for (const [i, x] of [[0, -300], [1, -175], [2, 85], [3, 215]]) { const a = t * 3.4 + i * .25, inn = [x + 62 + 22 * Math.cos(a) * rw, -188 + 16 * Math.sin(a) * rw], piv = [x, -140], out = [x - 150 - 60 * Math.cos(a) * rw, 96 - 30 * Math.sin(a) * rw]; if (A.oars === false) break;
    g.lineCap = 'round'; g.strokeStyle = INK; g.lineWidth = 13; g.beginPath(); g.moveTo(...inn); g.lineTo(...piv); g.lineTo(...out); g.stroke(); g.strokeStyle = '#a8714a'; g.lineWidth = 8; g.stroke(); const b = P2(q => q.ellipse(out[0], out[1], 44, 15, Math.atan2(out[1] - piv[1], out[0] - piv[0]), 0, TAU)); paint(g, b, '#a8714a', WOOD_D, 4); ink(g, b, 2); }
  if (A.front) A.front(g);
  GPM = save; g.restore();
}

// ---------------------------------------------------------------- the two hands (the insert at the heart of the film). Drawn 1:1 around (x, y); k 0 apart .. 1 clasped
function drawHandArm(g, o) {   // local: wrist at 0, reaching toward +x. o: {sleeve:[c,d], gold, curl 0..1, wet, part: 'arm' | 'fingers'}
  const c = o.curl, T = (pts, ws) => { const p = tubePath(pts, ws); paint(g, p, SKIN, SKIN_D, 4); ink(g, p, 2.2); };
  if (o.part !== 'fingers') {
    const fa = tubePath([[-150, 0], [-60, 0], [4, 0]], [54, 48, 44]); paint(g, fa, SKIN, SKIN_D, 7); ink(g, fa, 2.4);
    const sl = P2(q => { q.moveTo(-700, -78); q.bezierCurveTo(-460, -70, -260, -56, -92, -48); q.quadraticCurveTo(-80, 0, -92, 50); q.bezierCurveTo(-200, 66, -330, 120, -700, 170); q.closePath(); }); paint(g, sl, o.sleeve[0], o.sleeve[1], 14); g.save(); g.clip(sl); g.strokeStyle = o.sleeve[1]; g.lineWidth = 5; g.lineCap = 'round'; for (const [a, b, d] of [[-30, -10, 10], [6, 30, 40], [30, 64, 90]]) { g.beginPath(); g.moveTo(-100, a); g.quadraticCurveTo(-260, b, -560, d); g.stroke(); } g.restore(); ink(g, sl, 2.8); hiLine(g, [[-110, -38], [-300, -52], [-600, -64]], 3, .7);
    if (o.gold) { leafCord(g, P2(q => { q.moveTo(-95, -44); q.quadraticCurveTo(-84, 0, -95, 46); }), 15, { ink: 2.6 }); gpush(-88, 0, 90, .9); } else { g.strokeStyle = o.sleeve[1]; g.lineWidth = 6; g.beginPath(); g.moveTo(-104, -44); g.quadraticCurveTo(-94, 0, -104, 46); g.stroke(); }
    pearlLine(g, [[-122, -42], [-112, 0], [-122, 46]], 11, 2.8, .95);
    const pm = P2(q => { q.moveTo(-6, -23); q.bezierCurveTo(14, -32, 44, -38, 66, -32); q.quadraticCurveTo(76, 0, 68, 30); q.bezierCurveTo(44, 38, 14, 32, -6, 23); q.closePath(); }); paint(g, pm, SKIN, SKIN_D, 5); ink(g, pm, 2.4); g.fillStyle = SKIN; g.fillRect(-14, -18, 20, 36);
    T([[10, -22], [34 - 4 * c, lerp(-54, -44, c)], [lerp(66, 70, c), lerp(-66, -40, c)]], [19, 17, 13]);
  }
  if (o.part !== 'arm') for (let i = 3; i >= 0; i--) { const y = -24 + i * 16; T([[62, y], [lerp(98, 92, c), lerp(y * 1.3, y + 8, c)], [lerp(134 - Math.abs(i - 1.4) * 8, 106, c), lerp(y * 1.6, y + 30, c)]], [17, 16, 12]); }
}
function drawGrip(g, G) {
  const { x, y, k } = G, th = .36, gap = lerp(250, 78, k), P = [x + Math.cos(th) * gap / 2, y + Math.sin(th) * gap / 2], Q_ = [x - Math.cos(th) * gap / 2, y - Math.sin(th) * gap / 2], c = ss(seg(k, .7, 1));
  const save = GPM, M1 = [Q_, th], M2 = [P, th + Math.PI];
  const put = (M, flip, o) => { g.save(); g.translate(M[0][0], M[0][1]); g.rotate(M[1]); if (flip) g.scale(1, -1); GPM = new DOMMatrix().translate(M[0][0], M[0][1]).rotate(M[1] * 180 / Math.PI).scale(1, flip ? -1 : 1); drawHandArm(g, o); GPM = save; g.restore(); };
  const J = { sleeve: [VERM, VERM_D], gold: true, curl: c }, R_ = { sleeve: ['#f1e7d4', '#bfa98a'], curl: c };
  put(M2, true, { ...R_, part: 'arm' }); put(M1, false, { ...J, part: 'arm' }); put(M2, true, { ...R_, part: 'fingers' }); put(M1, false, { ...J, part: 'fingers' });
}

// ---------------------------------------------------------------- shared props (from Jonas and Noé)
const archQ = (q, x0, x1, yb, yt) => { const m = (x0 + x1) / 2, w = x1 - x0; q.moveTo(x0, yb); q.lineTo(x0, yt + w * .5); q.quadraticCurveTo(x0, yt + w * .05, m, yt); q.quadraticCurveTo(x1, yt + w * .05, x1, yt + w * .5); q.lineTo(x1, yb); q.closePath(); };
function byMid(F, cx, cy) { const s = F.s || 1, a = F.rot || 0; return { ...F, x: cx - 105 * s * Math.sin(a), y: cy + 105 * s * Math.cos(a) }; }
function drawSplash(g, x, y, k, s = 1) {   // tongues of water curling outward, drops; k 0..1
  if (k <= 0 || k >= 1) return; const up = Math.sin(Math.PI * Math.min(1, Math.pow(k, .75)));
  g.save(); g.beginPath(); g.rect(x - 2000, y - 3000, 4000, 3012); g.clip();
  const T5 = [[-1, .55], [1, .55], [-.62, .82], [.62, .82], [-.24, 1], [.26, .94]];
  for (const [u, hh] of T5) { const h = 330 * s * up * hh, bx = x + u * 100 * s, tx = x + u * (170 + 150 * k) * s, ty = y - h, w = 34 * s, d = u < 0 ? -1 : 1;
    const p = P2(q => { q.moveTo(bx - w * 1.3, y + 34); q.bezierCurveTo(bx - w * .7, y - h * .45, tx - d * w * .9 - w * .3, ty - h * .12, tx + d * 10 * s, ty); q.bezierCurveTo(tx + d * w * 1.3, ty + 8 * s, tx + d * w * 1.2, ty + w * 1.2, tx + d * w * .35, ty + w * .9); q.bezierCurveTo(tx - d * w * .1 + w * .3, y - h * .35, bx + w * 1.1, y - h * .2, bx + w * 1.5, y + 34); q.closePath(); });
    paint(g, p, AZUR_L, AZUR, 8); ink(g, p, 2.4); hiLine(g, [[bx - w * .3, y - h * .1], [lerp(bx, tx, .5) - w * .2, y - h * .55]], 2.6, .85); }
  g.fillStyle = 'rgba(255,252,238,.95)'; for (let i = 0; i < 24; i++) { const a = -Math.PI * (.12 + .76 * h2(i, 2)), v = (300 + 420 * h2(i, 4)) * s, xx = x + Math.cos(a) * v * k, yy = y + Math.sin(a) * v * 1.25 * k + 620 * s * k * k; if (yy > y + 20) continue; g.beginPath(); g.arc(xx, yy, (5 + 6 * h2(i, 6)) * s, 0, TAU); g.fill(); g.strokeStyle = INK; g.lineWidth = 1.4 * LWK; g.stroke(); }
  g.restore();
}
function drawBubbles(g, t) { g.strokeStyle = 'rgba(232,240,255,.8)'; g.fillStyle = 'rgba(232,240,255,.22)'; g.lineWidth = 2.2 * LWH;
  for (const [x, u, r, v] of WD.bub) { const y = FLOOR - ((u * 2000 + t * 130 * v) % 1130), xx = x + 12 * Math.sin(t * 2 + u * 9); g.beginPath(); g.arc(xx, y, r, 0, TAU); g.fill(); g.stroke(); } }
function trail(g, x, y, t, n = 12, k = 1) { g.strokeStyle = 'rgba(240,246,255,.9)'; g.fillStyle = 'rgba(232,240,255,.3)'; g.lineWidth = 2.2 * LWH; for (let i = 0; i < n; i++) { const u = (t * .7 + i / n) % 1, r = (4 + 9 * h2(i, 12)) * (1 - u * .4); g.beginPath(); g.arc(x + (h2(i, 5) - .5) * 110 + 16 * Math.sin(t * 3 + i), y - 60 - u * 460 * k, r, 0, TAU); g.fill(); g.stroke(); } }
function drawWeed(g, w, t) {
  const n = 9, L = [], R = [], by = gy(w.x) + 30; for (let i = 0; i <= n; i++) { const u = i / n, x = w.x + Math.sin(u * 5 + t * .9 + w.ph) * 38 * u, y = by - u * w.h, ww = w.w * (1 - u * .85) * (i % 2 ? 1.5 : .9); L.push([x - ww, y]); R.push([x + ww, y - 10]); }
  const p = polyPath(L.concat(R.reverse()), true), c = [[VERD_L, VERD], [VERDI, VERDI_D], ['#7fb08a', VERD]][w.c];
  paint(g, p, c[0], c[1], 6); ink(g, p, 2);
}
function drawSmallFish(g, f, t) {
  const x = f.x + f.dir * ((t * 26) % 500) , y = f.y + 12 * Math.sin(t * 1.5 + f.ph), c = [['#e6c6bd', '#b78c81'], ['#abc7db', '#7599b5'], [WHITE, '#c9c0ae'], ['#e8a48e', '#b0604c']][f.c], w = 10 * Math.sin(t * 8 + f.ph);
  g.save(); g.translate(x, y); g.scale(f.dir * f.s, f.s);
  const tl = P2(q => { q.moveTo(-34, 0); q.lineTo(-66, -20 + w); q.lineTo(-58, w * .6); q.lineTo(-66, 20 + w); q.closePath(); }); paint(g, tl, c[1], null); ink(g, tl, 1.6);
  const b = P2(q => { q.moveTo(-40, 0); q.quadraticCurveTo(0, -34, 44, 0); q.quadraticCurveTo(0, 30, -40, 0); q.closePath(); }); paint(g, b, c[0], c[1], 5); ink(g, b, 2);
  g.strokeStyle = c[1]; g.lineWidth = 2; g.beginPath(); g.arc(8, 0, 14, -1, 1); g.stroke(); g.fillStyle = INK; g.beginPath(); g.arc(27, -4, 3, 0, TAU); g.fill(); g.restore();
}
function drawGround(g) {
  const land = polyPath(GRDs.concat([[WW + 3000, 8000], [-3000, 8000]]), true);
  paint(g, land, '#c9987c', '#9c6c58', 24);
  g.save(); g.clip(land); const R = mulberry(9);
  for (const [off, col, k] of [[430, '#bd8a74', 1], [800, '#ab786c', 2], [1230, '#966a78', 3], [1800, '#7d5c7c', 4]]) { const q = []; for (let x = -2900; x <= WW + 2900; x += 60) q.push([x, gy(x) + off + 46 * Math.sin(x / 310 + k * 2) + 20 * Math.sin(x / 97 + k)]); const b = polyPath(q.concat([[WW + 3000, 9000], [-3000, 9000]]), true); g.fillStyle = col; g.fill(b); g.strokeStyle = 'rgba(88,46,44,.7)'; g.lineWidth = 2.4 * LWK; g.stroke(polyPath(q)); hiLine(g, q.map(a => [a[0], a[1] + 12]), 2, .28); }   // the layers of the earth, cut open
  for (let i = 0; i < 70; i++) { const x = -2400 + h2(i, 31) * 10200, y = gy(x) + 520 + h2(i, 32) * 1900, w = 26 + 40 * h2(i, 33), p = P2(q => q.ellipse(x, y, w, w * .55, h2(i, 34) - .5, 0, TAU)); paint(g, p, ['#d4a892', '#b9a2c4', '#8fb0a8'][i % 3], 'rgba(90,60,70,.6)', 6); ink(g, p, 2); }
  const wet = GRDs.filter(q => q[0] > 2600 && q[0] < 7150), band = polyPath(wet.concat(wet.slice().reverse().map(q => { const o = Math.min(150, (q[0] - 2590) * .42); return [q[0] - o, q[1] + o]; })), true); g.fillStyle = 'rgba(92,66,112,.55)'; g.fill(band);   // the wet rock under the sea
  g.strokeStyle = 'rgba(120,70,52,.55)'; g.lineWidth = 2.4;
  for (let i = 0; i < 260; i++) { const x = -800 + R() * 8800, y = gy(x) + 40 + R() * 900; g.beginPath(); g.moveTo(x - 18, y); g.quadraticCurveTo(x, y - 6, x + 18, y); g.stroke(); }
  for (let i = 0; i < 130; i++) { const x = -800 + R() * 8800; triad(g, x, gy(x) + 40 + R() * 500, 2.4, .6, R() * 9); }
  g.restore(); ink(g, land, 2.8);
  hiLine(g, GRDs.filter(q => q[0] < 2600).map(q => [q[0], q[1] + 9]), 2.4, .6);
  for (const [x, y, a, b] of WD.tufts) { const h = 14 + a * 16, p = P2(q => { q.moveTo(x - 12, y); q.quadraticCurveTo(x - 10, y - h * .6, x - 14, y - h); q.quadraticCurveTo(x - 2, y - h * .5, x, y - h * 1.2); q.quadraticCurveTo(x + 4, y - h * .5, x + 14, y - h * .9); q.quadraticCurveTo(x + 8, y - h * .4, x + 12, y); q.closePath(); }); g.fillStyle = VERDI; g.fill(p); ink(g, p, 1.4); if (b > .6) triad(g, x, y - h - 4, 2.2, .9, a * 6); }
}
function tower(g, x, by, w, h, col, colD, roof, roofD, o = {}) {
  const tw = P2(q => q.rect(x - w / 2, by - h, w, h)); paint(g, tw, col, colD, 7); ink(g, tw, 2.2); hiLine(g, [[x - w / 2 + 7, by - 8], [x - w / 2 + 7, by - h + 8]], 2, .7);
  const rf = P2(q => { if (o.dome) { q.moveTo(x - w / 2 - 6, by - h); q.bezierCurveTo(x - w / 2 - 12, by - h - w * .7, x - 8, by - h - w * .8, x, by - h - w * 1.05); q.bezierCurveTo(x + 8, by - h - w * .8, x + w / 2 + 12, by - h - w * .7, x + w / 2 + 6, by - h); } else { q.moveTo(x - w / 2 - 10, by - h); q.lineTo(x, by - h - w * 1.1); q.lineTo(x + w / 2 + 10, by - h); } q.closePath(); });
  paint(g, rf, roof, roofD, 6); ink(g, rf, 2.2); pearlLine(g, [[x - w / 2, by - h - 4], [x + w / 2, by - h - 4]], 12, 2, .9);
  g.fillStyle = INK; for (let k = 0; k < (o.win || 2); k++) { const wy = by - h + 34 + k * 62; if (wy > by - 70) break; const wd = P2(q => archQ(q, x - 10, x + 10, wy + 34, wy)); g.fillStyle = ULTRA_D; g.fill(wd); ink(g, wd, 1.6); }
  if (o.fin) { const yy = by - h - w * 1.08 - 12, fn = P2(q => q.arc(x, yy, 13, 0, TAU)); leaf(g, fn, [x - 13, yy - 13, 26, 26], { lw: 1.6, rimW: 2 }); gpush(x, yy, 50, .9); }
}
function drawStormCloud(g, c, k) {
  const cc = { ...c, x: c.x + c.side * (1 - k) * 2600 };
  const n = 14, pts = []; for (let i = 0; i <= n; i++) { const u = i / n; pts.push([cc.x - cc.w / 2 + u * cc.w, cc.y - Math.sin(u * Math.PI) * 18 * cc.s]); }
  const th = 70 * cc.s, top = [], bot = [], C = catmull(pts, 4);
  for (let i = 0; i < C.length; i++) { const u = i / (C.length - 1), env = Math.sin(u * Math.PI), b = cc.bumps[Math.floor(u * 8.999)], sc = Math.abs(Math.sin(u * Math.PI * 9)) * 22 * cc.s * b;
    top.push([C[i][0], C[i][1] - th * env * .8 - sc * env]); bot.push([C[i][0], C[i][1] + th * env * .45 + Math.abs(Math.sin(u * Math.PI * 7)) * 14 * cc.s]); }
  const p = polyPath(top.concat(bot.reverse()), true);
  g.fillStyle = '#7d7f98'; g.fill(p); rimShade(g, p, '#4c4e66', 18); ink(g, p, 2.6); maskErase(g, p);
  g.strokeStyle = 'rgba(40,42,70,.6)'; g.lineWidth = 2.6; for (let i = 1; i < 6; i++) { const j = Math.floor(i / 6 * (C.length - 1)); g.beginPath(); g.arc(C[j][0], C[j][1] - th * .1, th * .28, Math.PI * .1, Math.PI * 1.3); g.stroke(); }
  pearlLine(g, bot.slice(Math.floor(bot.length * .2), Math.floor(bot.length * .8)).map(q => [q[0], q[1] - 10]), 20 * cc.s, 2.2, .55);
}
function drawSun(g, x, y, r, t) {
  for (let k = 0; k < 16; k++) { const a = k / 16 * TAU + t * .02, r1 = r * 1.12, r2 = r * (k % 2 ? 1.5 : 1.75), ray = P2(q => { q.moveTo(x + Math.cos(a - .08) * r1, y + Math.sin(a - .08) * r1); q.lineTo(x + Math.cos(a) * r2, y + Math.sin(a) * r2); q.lineTo(x + Math.cos(a + .08) * r1, y + Math.sin(a + .08) * r1); q.closePath(); });
    leaf(g, ray, [x - r2, y - r2, r2 * 2, r2 * 2], { lw: 1.6, rimW: 2 }); }
  const d = P2(q => q.arc(x, y, r, 0, TAU)); leaf(g, d, [x - r, y - r, 2 * r, 2 * r], { lw: 2.4, rimW: 5 }); pearls(g, x, y, r * .86, 22, 2.6, .85); gpush(x, y, r * 3, 1.2);
}
function drawOlive(g, x, y, s, leaves = 1) {
  g.save(); g.translate(x, y); g.scale(s, s);
  const tr = P2(q => { q.moveTo(-14, 0); q.bezierCurveTo(-10, -50, -26, -80, -6, -120); q.lineTo(8, -118); q.bezierCurveTo(-4, -80, 14, -40, 16, 0); q.closePath(); }); paint(g, tr, WOOD, WOOD_D, 4); ink(g, tr, 2);
  if (leaves > 0) { const cr = P2(q => { const n = 12; for (let k = 0; k <= n; k++) { const a = k / n * TAU, r = (k % 2 ? 58 : 72) * leaves; const xx = Math.cos(a) * r * 1.3, yy = -150 + Math.sin(a) * r * .8; k ? q.lineTo(xx, yy) : q.moveTo(xx, yy); } q.closePath(); });
    paint(g, cr, VERDI, VERDI_D, 10); ink(g, cr, 2.2); const R = mulberry(5); for (let i = 0; i < 9; i++) triad(g, (R() - .5) * 140 * leaves, -150 + (R() - .5) * 80 * leaves, 2.4, .85, R() * 9); }
  g.restore();
}
// ---------------------------------------------------------------- the world at time t
function drawFigs(g, list) { for (const F of list || []) { const r = drawFig(g, F); if (F.after) F.after(g, r); } }
function drawWorld(g, st) {
  const t = st.t; DIM = st.dim; GP = []; GPM = null;
  drawSky(g); drawStars(g);
  if (st.sun) drawSun(g, st.sun.x, st.sun.y, 120, t);
  if (st.moon) drawFullMoon(g, st.moon.x, st.moon.y, 104, st.moon.k ?? 1);
  for (const c of WD.clouds) drawCloud(g, c);
  if (st.storm > 0) for (const c of WD.storm) drawStormCloud(g, c, st.storm);
  for (const S of WD.far) drawSpire(g, S);
  for (const S of WD.back) drawSpire(g, S);
  drawTown(g);
  drawSeaBack(g, st);
  if (st.wind) drawWind(g, st);
  for (const A of st.boats || []) drawBoat(g, A, t);
  if (st.wave) drawCrest(g, ...st.wave, t, 0, 1);
  drawSea(g, st);
  for (const S of WD.reef) drawSpire(g, S);
  for (let i = 0; i < WD.weeds.length; i += 2) drawWeed(g, WD.weeds[i], t); for (const f of WD.school) drawSmallFish(g, f, t);
  drawGround(g);
  for (let i = 1; i < WD.weeds.length; i += 2) drawWeed(g, WD.weeds[i], t); drawBubbles(g, t);
  drawOlive(g, 1330, gy(1330) + 14, 1.1); drawOlive(g, 1740, gy(1740) + 18, 1.2); drawOlive(g, 620, gy(620) + 14, .9); drawOlive(g, 7420, gy(7420) + 10, 1.1);
  for (const r of st.rings || []) drawRing(g, r.x, r.y, r.k, r.lit ?? 1, r.s ?? 1);
  for (const F of st.under || []) { if (F.bub) trail(g, F.x + 10, F.y - 40, t, 8, .45); const r = drawFig(g, F); if (F.after) F.after(g, r); waterOver(g, st, F.x - 130, F.x + 130, F.tint ?? .58); }
  const figs = (st.figs || []).slice().sort((a, b) => a.y - b.y); drawFigs(g, figs);
  for (const s of st.splash || []) drawSplash(g, s.x, s.y, s.k, s.s);
  if (st.halo) { const h = st.halo, r = 60 + 420 * eo(h.k); g.save(); g.globalAlpha = 1 - h.k; leafCord(g, P2(q => q.arc(h.x, h.y, r, 0, TAU)), 9, { ink: 2 }); leafCord(g, P2(q => q.arc(h.x, h.y, r * .74, 0, TAU)), 5, { ink: 1.6 }); g.restore(); }
  if (st.grip) drawGrip(g, st.grip);
}
function drawTown(g) { const C = [[ROSE, ROSE_D], [AZUR, AZUR_D], [VERDI, VERDI_D], [LILAC, LILAC_D]]; for (const [x, w, h, c, d] of [[7260, 84, 170, 0, 0], [7345, 74, 240, 1, 1], [7430, 96, 150, 2, 0], [7510, 70, 210, 3, 1]]) tower(g, x, gy(x) + 10, w, h, x % 4 ? '#efe0d6' : '#e6d0c6', '#b7a196', C[c][0], C[c][1], { dome: d, win: 2, fin: d }); }
