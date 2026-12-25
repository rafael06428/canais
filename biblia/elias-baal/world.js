'use strict';
// Elias e os profetas de Baal (1 Reis 18:20–39): one painted summit of Mount Carmel seen from the side.
// Left: the altar of Baal (a hewn block) with its bull on the wood and the prophets dancing round it.
// Middle: the people of Israel. Right: the altar of the Lord rebuilt of twelve stones, its trench, the bull on the wood;
// above it the heaven that opens and the fire that falls.

const WW = 8000, WH = 3100, HOR = 1880, GY = 2200;
const BX = 1900, BT = GY - 250, EX = 5900, ET = GY - 202, ELX = 5280, HVX = EX, HVY = 170;
const COLS = [['#5f93b8', '#38668a', '#b7d6ea'], [VERDI, VERDI_D, '#9fd8c0'], [LILAC, LILAC_D, LILAC_L], [ROSE, ROSE_D, '#f4c4b6'], ['#c9a46a', '#8a6a3a', '#ead2a4'], [AZUR, AZUR_D, AZUR_L]];
const HAIR = ['#3a2416', '#5a3418', '#7a4518', '#2a1a10', '#a9a39a'];
// Elijah: vermilion (the hero), the prophet's mantle of hair, white hair and beard, barefoot
const ELIJAH = { tun: [VERM, VERM_D, VERM_L], cloak: ['#9a7448', '#6a4c2a'], long: true, hem: -10, hair: '#ddd6c8', beard: '#ddd6c8', s: 1.14, bare: true, legs: SKIN };
const PCOL = [[ROSE, ROSE_D, '#f4c4b6'], ['#c9a46a', '#8a6a3a', '#ead2a4'], [LILAC, LILAC_D, LILAC_L], ['#d4877c', '#94503f', '#f4c4b6']];
let WD = null, VR = [-1e9, -1e9, 1e9, 1e9];
const vis = (x0, y0, x1, y1) => x1 > VR[0] && x0 < VR[2] && y1 > VR[1] && y0 < VR[3];
function topAt(x) { return Math.abs(x - HVX) < 700 ? 600 : HOR - 24 - 30 * Math.sin(x / 640); }

// ---------------------------------------------------------------- the world's data
function buildWorld() {
  const R = mulberry(47), sky = skyBits(R, topAt, 40), far = [], back = [];
  cluster(far, R, 700, HOR + 20, 400, 260, 4, [PALE.lil, PALE.az, PALE.ro], { pale: true });
  cluster(far, R, 3000, HOR + 24, 330, 240, 3, [PALE.az, PALE.lil], { pale: true, shift: 1 });
  cluster(far, R, 4700, HOR + 20, 300, 230, 3, [PALE.ro, PALE.lil], { pale: true });
  cluster(far, R, 7600, HOR + 20, 420, 270, 4, [PALE.lil, PALE.ro], { pale: true, shift: 2 });
  cluster(back, R, -200, HOR + 40, 720, 330, 4, [MIDP.li, MIDP.az, MIDP.ro]);
  cluster(back, R, 3900, HOR + 50, 420, 240, 3, [MIDP.ro, MIDP.li]);
  cluster(back, R, 8200, HOR + 50, 780, 340, 4, [MIDP.ro, MIDP.li, MIDP.az]);
  const clouds = [{ x: 900, y: 520, w: 860, s: 1.05 }, { x: 2900, y: 320, w: 720, s: .9 }, { x: 4300, y: 560, w: 700, s: .9 }, { x: 7600, y: 380, w: 860, s: 1.05 }].map(c => ({ ...c, bumps: Array.from({ length: 9 }, () => .6 + R() * .7) }));
  const tufts = []; for (let i = 0; i < 130; i++) { const x = -1200 + R() * 10400, y = HOR + 90 + R() * 640; if (Math.abs(x - BX) < 420 && y < GY + 40) continue; if (Math.abs(x - EX) < 520 && y < GY + 110) continue; tufts.push([x, y, R(), R()]); }
  tufts.sort((a, b) => a[1] - b[1]);
  // the people of Israel, three rows between the altars
  const crowd = []; let i = 0;
  for (let row = 0; row < 3; row++) { const y = GY + 40 + row * 64, n = 13 - row; for (let k = 0; k < n; k++) { const x = 2900 + k * (1900 / (n - 1)) + (row % 2) * 70 + (R() - .5) * 40;
    crowd.push({ i, x, y, dir: 1, s: .96 + R() * .1, tun: COLS[(i * 5 + row) % 6], hair: HAIR[(i * 3) % 5], beard: i % 3 ? HAIR[(i * 3) % 5] : null, long: i % 4 === 2, hat: ['turban', null, 'band', 'turban', null][i % 5], hatc: COLS[(i * 7 + 2) % 6], ph: R() * 6, del: (EX - x) / 2900 * 1.5 + R() * .25, look: R() }); i++; } }
  crowd.sort((a, b) => a.y - b.y);
  // the twelve stones: three courses of four, laid from the bottom
  const stones = []; for (let k = 0; k < 12; k++) { const r = Math.floor(k / 4), c = k % 4, w = 150, h = 70, x0 = EX - 300 + c * w, y1 = GY + 8 - r * h, y0 = y1 - h, j = (a) => (h2(k, a) - .5) * 14;
    const x1 = x0 + w, pts = [[x0 + 9 + j(1) * .5, y0 + 3 + j(2) * .4], [x1 - 9 + j(3) * .5, y0 + 2 + j(4) * .4], [x1 - 2 + j(5) * .3, y0 + 8], [x1 - 1, y1 - 7 + j(6) * .3], [x1 - 8 + j(7) * .5, y1 - 1], [x0 + 8 + j(8) * .5, y1 - 1], [x0 + 1, y1 - 7 + j(9) * .3], [x0 + 2 + j(10) * .3, y0 + 8]];
    stones.push({ k, cx: x0 + w / 2, cy: y0 + h / 2, rx: EX - 470 + (k % 6) * 170 + (h2(k, 9) - .5) * 50 + (k > 5 ? 80 : 0), ry: GY + 34 - (k > 5 ? 44 : 0) + h2(k, 10) * 14, rr: (h2(k, 11) - .5) * 1.2, pts, col: [['#cbb6cf', '#8f7aa0', '#e8def0'], ['#d9cdc2', '#a8988a', '#f2ebe2'], ['#c3c0cf', '#8a87a0', '#e6e4ef']][(k * 7 + r) % 3] }); }
  // the prophets of Baal: a ring that dances round the altar and a row on the rise behind it
  const prophets = []; for (let k = 0; k < 16; k++) prophets.push({ k, a0: k / 16 * TAU + (R() - .5) * .15, tun: PCOL[k % 4], hair: HAIR[(k * 2) % 4], beard: k % 3 ? HAIR[(k * 2) % 4] : null, hatc: [COLS[3], COLS[4], COLS[2], COLS[0]][(k * 3) % 4], ph: R() * 6, s: .98 + R() * .08 });
  const rowB = []; for (let k = 0; k < 13; k++) rowB.push({ k, x: BX - 760 + k * 126 + (R() - .5) * 30, y: GY - 70 - (k % 2) * 16, tun: PCOL[(k + 1) % 4], hair: HAIR[(k * 3) % 4], beard: k % 2 ? HAIR[(k * 3) % 4] : null, hatc: [COLS[4], COLS[3], COLS[0]][k % 3], ph: R() * 6, s: .9 });
  WD = { ...sky, far, back, clouds, tufts, crowd, stones, prophets, rowB };
}

// ---------------------------------------------------------------- the land
function drawLand(g) {
  const gl = x => HOR - 24 - 30 * Math.sin(x / 640), pts = []; for (let x = -3000; x <= WW + 3000; x += 100) pts.push([x, gl(x)]);
  const land = polyPath(pts.concat([[WW + 3000, 9000], [-3000, 9000]]), true); paint(g, land, '#c9a27e', '#9a7258', 24); ink(g, land, 2.6); hiLine(g, pts.map(q => [q[0], q[1] + 8]), 2.2, .5);
  const R = mulberry(9); g.strokeStyle = 'rgba(120,70,52,.5)'; g.lineWidth = 2.4;
  for (let i = 0; i < 260; i++) { const x = -1500 + R() * 11000, y = HOR + 60 + R() * 900; if (!vis(x - 20, y - 10, x + 20, y + 10)) continue; g.beginPath(); g.moveTo(x - 18, y); g.quadraticCurveTo(x, y - 6, x + 18, y); g.stroke(); }
  const base = []; for (let x = -3000; x <= WW + 3000; x += 100) base.push([x, GY + 330 + 10 * Math.sin(x / 190)]);
  const earth = polyPath(base.concat([[WW + 3000, 9000], [-3000, 9000]]), true); paint(g, earth, '#a9706a', '#6a3e3a', 22); ink(g, earth, 3); hiLine(g, base.map(q => [q[0], q[1] + 8]), 2.2, .55);
  g.save(); g.clip(earth);
  for (const [off, col, k] of [[260, '#96606a', 1], [560, '#83557a', 2], [940, '#6c4c80', 3]]) { const q = base.map(([x, y]) => [x, y + off + 40 * Math.sin(x / 310 + k * 2) + 18 * Math.sin(x / 97 + k)]), b = polyPath(q.concat([[WW + 3000, 9000], [-3000, 9000]]), true); g.fillStyle = col; g.fill(b); g.strokeStyle = 'rgba(70,36,44,.7)'; g.lineWidth = 2.4 * LWK; g.stroke(polyPath(q)); hiLine(g, q.map(a => [a[0], a[1] + 12]), 2, .28); }
  for (let i = 0; i < 90; i++) triad(g, -1400 + h2(i, 41) * 10200, GY + 380 + h2(i, 42) * 1500, 2.4, .5, i);
  g.restore();
}
function drawTufts(g) { for (const [x, y, a, b] of WD.tufts) { if (!vis(x - 20, y - 40, x + 20, y)) continue; const h = 16 + a * 18, p = P2(q => { q.moveTo(x - 12, y); q.quadraticCurveTo(x - 10, y - h * .6, x - 14, y - h); q.quadraticCurveTo(x - 2, y - h * .5, x, y - h * 1.2); q.quadraticCurveTo(x + 4, y - h * .5, x + 14, y - h * .9); q.quadraticCurveTo(x + 8, y - h * .4, x + 12, y); q.closePath(); }); g.fillStyle = VERDI; g.fill(p); ink(g, p, 1.4); if (b > .6) triad(g, x, y - h - 4, 2.2, .9, a * 6); } }
function drawOak(g, x, y, s) {   // a Carmel oak: a trunk and a scalloped crown dotted with white lead
  if (!vis(x - 220 * s, y - 420 * s, x + 220 * s, y)) return; g.save(); g.translate(x, y); g.scale(s, s);
  const tr = P2(q => { q.moveTo(-16, 0); q.bezierCurveTo(-10, -80, -14, -160, -30, -220); q.lineTo(-10, -226); q.lineTo(4, -190); q.lineTo(20, -232); q.lineTo(36, -224); q.bezierCurveTo(16, -160, 14, -80, 18, 0); q.closePath(); }); paint(g, tr, WOOD, WOOD_D, 4); ink(g, tr, 2);
  for (const [cx, cy, r, c] of [[-70, -260, 90, 0], [70, -270, 96, 1], [0, -330, 110, 0], [-10, -230, 80, 1]]) { const p = P2(q => { for (let k = 0; k <= 60; k++) { const a = k / 60 * TAU, rr = r * (.9 + .1 * Math.abs(Math.sin(a * 5))); k ? q.lineTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr * .8) : q.moveTo(cx + rr, cy); } q.closePath(); });
    paint(g, p, c ? VERDI : VERD_L, c ? VERDI_D : VERD, 10); ink(g, p, 2); for (let k = 0; k < 4; k++) triad(g, cx + (h2(k, cx) - .5) * r, cy + (h2(k, cy) - .5) * r * .6, 2.4, .85, k); }
  g.restore();
}
function drawSun(g, x, y, r, t) {
  for (let k = 0; k < 16; k++) { const a = k / 16 * TAU + t * .02, r1 = r * 1.12, r2 = r * (k % 2 ? 1.5 : 1.75), ray = P2(q => { q.moveTo(x + Math.cos(a - .08) * r1, y + Math.sin(a - .08) * r1); q.lineTo(x + Math.cos(a) * r2, y + Math.sin(a) * r2); q.lineTo(x + Math.cos(a + .08) * r1, y + Math.sin(a + .08) * r1); q.closePath(); });
    leaf(g, ray, [x - r2, y - r2, r2 * 2, r2 * 2], { lw: 1.6, rimW: 2 }); }
  const d = P2(q => q.arc(x, y, r, 0, TAU)); leaf(g, d, [x - r, y - r, 2 * r, 2 * r], { lw: 2.4, rimW: 5 }); pearls(g, x, y, r * .86, 22, 2.6, .85); gpush(x, y, r * 3, 1.2);
}
function drawHeaven(g, H, t) {   // the heaven opening: rings of cloud and blue round a gold disc, rays going down
  const { x, y, k } = H; if (k <= 0) return; const len = H.len || 1400, n = H.n || 7;
  const rl = len * clamp(k * 1.4 - .3);
  if (rl > 4) for (let i = 0; i < n; i++) { const a = Math.PI / 2 + (i - (n - 1) / 2) * .09, w = .016, ray = P2(q => { q.moveTo(x, y); q.lineTo(x + Math.cos(a - w) * rl, y + Math.sin(a - w) * rl); q.lineTo(x + Math.cos(a) * rl * 1.03, y + Math.sin(a) * rl * 1.03); q.lineTo(x + Math.cos(a + w) * rl, y + Math.sin(a + w) * rl); q.closePath(); });
    leaf(g, ray, [x - rl, y, 2 * rl, rl * 1.04], { lw: 1.4, rimW: 2 }); for (let j = 1; j < 4; j++) gpush(x + Math.cos(a) * rl * j / 4, y + Math.sin(a) * rl * j / 4, 70, .7); }
  const kk = eo(clamp(k * 2)), ring = (r, col, colD, scal) => { const p = P2(q => { const m = 18; for (let j = 0; j <= m * 6; j++) { const a = Math.PI * j / (m * 6), rr = r * kk * (1 + (scal ? .07 * Math.abs(Math.sin(a * m)) : 0)); const X = x + Math.cos(a) * rr * 1.25, Y = y + Math.sin(a) * rr * .82; j ? q.lineTo(X, Y) : q.moveTo(X, Y); } q.lineTo(x - r * kk * 1.25, y - 30); q.lineTo(x + r * kk * 1.25, y - 30); q.closePath(); }); paint(g, p, col, colD, 10); ink(g, p, 2.6); };
  ring(320, '#eef0f8', 'rgba(110,140,210,.65)', 1); ring(250, AZUR, AZUR_D); ring(206, VERM, VERM_D); ring(168, ULTRA, ULTRA_D);
  for (const [r, m] of [[228, 24], [187, 18]]) for (let j = 1; j < m; j++) { const a = Math.PI * j / m; g.fillStyle = 'rgba(255,252,240,.95)'; g.beginPath(); g.arc(x + Math.cos(a) * r * kk * 1.25, y + Math.sin(a) * r * kk * .82, 4 * LWH, 0, TAU); g.fill(); }
  const d = P2(q => { q.ellipse(x, y, 136 * kk * 1.2, 136 * kk * .82, 0, 0, Math.PI); q.lineTo(x - 136 * kk * 1.2, y - 30); q.lineTo(x + 136 * kk * 1.2, y - 30); q.closePath(); }); leaf(g, d, [x - 170, y - 32, 340, 150], { lw: 2.4, rimW: 4 }); gpush(x, y + 40, 200, 1.2);
  const c = { x, y: y - 46, w: 960 * kk, s: 1.25, bumps: [1, .8, 1.2, .9, 1.1, .7, 1, 1.2, .9] }; if (kk > .2) drawCloud(g, c);
}

// ---------------------------------------------------------------- fire
function flameShape(q, xc, yb, w, h, sway) { q.moveTo(xc - w / 2, yb); q.bezierCurveTo(xc - w * .55, yb - h * .45, xc - w * .1 + sway * .4, yb - h * .6, xc + sway, yb - h); q.bezierCurveTo(xc + w * .1 + sway * .5, yb - h * .55, xc + w * .58, yb - h * .4, xc + w / 2, yb); q.closePath(); }
function drawFlames(g, x0, x1, yb, h, t, seed, o = {}) {   // a row of tongues: vermilion behind, orange, gold leaf in front
  if (h < 4) return; const n = o.n || 9, dx = (x1 - x0) / n;
  for (const [L, col, colD, hk, wk] of [[0, VERM_D, '#5a1208', 1, 1.6], [1, VERM, VERM_D, .78, 1.35], [2, VERM_L, VERM, .56, 1.15], [3, 'gold', null, .38, 1.0]]) {
    for (let i = 0; i < n + (L % 2); i++) { const ph = h2(i + seed, L * 7 + 3) * 6, xc = x0 + (i + (L % 2 ? 0 : .5)) * dx + 14 * Math.sin(t * 2.3 + ph), hh = h * hk * (.72 + .28 * h2(i + seed, L + 11)) * (.86 + .14 * Math.sin(t * (7 + L) + ph * 2)), w = dx * wk, sw = (16 + 22 * L) * Math.sin(t * (4.5 + L * .7) + ph) * h / 400;
      const p = P2(q => flameShape(q, xc, yb, w, hh, sw));
      if (col === 'gold') { leaf(g, p, [xc - w, yb - hh, w * 2, hh], { lw: 1.8, rimW: 3, dim: o.dim ?? .15, scale: .6 }); gpush(xc + sw * .5, yb - hh * .5, hh * .6, .9); }
      else { g.fillStyle = col; g.fill(p); rimShade(g, p, colD, 6); ink(g, p, 1.8); maskErase(g, p); if (L === 2) { g.strokeStyle = 'rgba(255,236,200,.8)'; g.lineWidth = 2.2 * LWH; g.beginPath(); g.moveTo(xc - w * .18, yb - 10); g.quadraticCurveTo(xc - w * .1, yb - hh * .5, xc + sw * .8, yb - hh * .85); g.stroke(); } } } }
}
function drawFireFall(g, F, t) {   // F: {k: 0..1 the head going down, a: the column fading}: a falling tongue of fire, gold at its heart
  const k = F.k; if (k <= 0) return; const y0 = HVY + 60, yEnd = ET - 40, yh = lerp(y0, yEnd - 50, eo(clamp(k * 1.25))), fade = F.a ?? 1; if (fade <= 0) return;
  for (const [L, col, colD, wk] of [[0, VERM_D, '#5a1208', 1], [1, VERM, VERM_D, .74], [2, VERM_L, VERM, .5], [3, 'gold', null, .3]]) {
    const W0 = 70 * wk, W1 = 360 * wk * (.7 + .3 * fade), N = 16, L_ = [], R_ = [];
    for (let j = 0; j <= N; j++) { const u = j / N, y = lerp(y0, yh, u), w = lerp(W0, W1, Math.pow(u, .8)) * (1 + .12 * Math.sin(u * 13 + t * 9 + L)), sx = 26 * Math.sin(u * 7 - t * 6 + L * 1.3); L_.push([HVX + sx - w / 2, y]); R_.push([HVX + sx + w / 2, y]); }
    const tip = [HVX + 30 * Math.sin(t * 8 + L), yh + 50 * wk], p = polyPath(L_.concat([tip], R_.reverse()), true);
    g.save(); g.globalAlpha = fade;
    if (col === 'gold') { leaf(g, p, [HVX - W1, y0, W1 * 2, yh - y0 + 200], { lw: 1.8, rimW: 3, dim: .05, scale: .6 }); for (let j = 1; j < 6; j++) gpush(HVX, lerp(y0, yh, j / 6), 160, 1.1); }
    else { g.fillStyle = col; g.fill(p); rimShade(g, p, colD, 8); ink(g, p, 2); maskErase(g, p); }
    g.restore(); }
}
function drawSparks(g, S, t) {   // gold sparks rising from what burns
  for (const s of S) { if (s.k <= 0 || s.k >= 1.4) continue; for (let i = 0; i < (s.n || 14); i++) { const u = ((s.k * 1.3 + h2(i, s.seed)) % 1), x = s.x + (h2(i, s.seed + 1) - .5) * (s.w || 90) + 20 * Math.sin(t * 5 + i), y = s.y - 20 - u * (s.h || 260); const r = 7 * (1 - u), p = P2(q => star8(q, x, y, r * 1.6, .4, i, 4)); leaf(g, p, [x - r * 2, y - r * 2, r * 4, r * 4], { lw: 1, rimW: 1, dim: 0 }); gpush(x, y, 26, 1); } }
}
function puff(g, x, y, r, sd, col) { const n = 9, p = P2(q => { for (let k = 0; k <= n * 6; k++) { const a = k / (n * 6) * TAU, rr = r * (.86 + .16 * Math.abs(Math.sin(a * n / 2 + sd))); const X = x + Math.cos(a) * rr * 1.15, Y = y + Math.sin(a) * rr * .86; k ? q.lineTo(X, Y) : q.moveTo(X, Y); } q.closePath(); }); g.fillStyle = col || ['#d9cdd6', '#cbbcc8', '#e4d8da'][sd % 3 | 0]; g.fill(p); rimShade(g, p, 'rgba(110,90,120,.6)', r * .14); ink(g, p, 2.2); maskErase(g, p);
  g.strokeStyle = 'rgba(110,90,120,.6)'; g.lineWidth = 2.6; g.beginPath(); g.arc(x - r * .2, y + r * .05, r * .34, Math.PI * .1, Math.PI * 1.3); g.stroke(); }

// ---------------------------------------------------------------- the wood and the bull
function drawPyre(g, x, y, w, burn = 0) {   // logs seen end-on, two courses
  const k = 1 - ss(burn); if (k <= .02) return; const n = Math.round(w / 64);
  for (let r = 0; r < 2; r++) for (let i = 0; i < n - r; i++) { const xx = x - w / 2 + 32 + i * 64 + r * 32, yy = y - r * 44, p = P2(q => q.ellipse(xx, yy - 22 * k, 34 * k, 24 * k, 0, 0, TAU)); paint(g, p, burn > .3 ? '#3a2418' : WOOD, WOOD_D, 6); ink(g, p, 2); g.strokeStyle = burn > .3 ? '#7a3a18' : '#c9a57a'; g.lineWidth = 2; g.beginPath(); g.arc(xx, yy - 22 * k, 12 * k, 0, TAU); g.stroke(); }
  const bar = P2(q => q.rect(x - w / 2 + 8, y - 100 * k, w - 16, 20 * k)); paint(g, bar, WOOD, WOOD_D, 4); ink(g, bar, 2);
}
function drawBull(g, B) {   // a young bull, cream with rose muzzle; lying (default) or standing; burn 0..1 consumes it
  const k = 1 - ss(B.burn || 0); if (k <= .02) return; const s = (B.s || 1), stand = B.stand ? 1 : 0, yb = -82 * stand;
  g.save(); g.translate(B.x, B.y); g.scale((B.dir || 1) * s, s * (stand ? 1 : k)); if (!stand) g.globalAlpha = clamp(k * 1.4);
  const C = ['#efe6d6', '#c9bba3', '#fffaf0'];
  if (stand) for (const [lx, ph] of [[-120, 0], [-92, 2], [70, 1], [98, 3]]) { const sw = 8 * Math.sin((B.ph || 0) + ph); const lg = tubePath([[lx, yb - 30], [lx + sw * .5, yb + 40], [lx + sw, -4]], [26, 18, 15]); paint(g, lg, ph % 2 ? C[0] : '#ddd2c0', C[1], 4); ink(g, lg, 2); const hf = P2(q => q.rect(lx + sw - 9, -10, 18, 10)); g.fillStyle = INK; g.fill(hf); }
  const tail = P2(q => { q.moveTo(-150, yb - 92); q.bezierCurveTo(-176, yb - 70, -172, yb - 30, -166, yb - 6); }); g.strokeStyle = INK; g.lineWidth = 8; g.lineCap = 'round'; g.stroke(tail); g.strokeStyle = C[1]; g.lineWidth = 5; g.stroke(tail);
  const tf = P2(q => q.ellipse(-166, yb - 4, 8, 13, .2, 0, TAU)); paint(g, tf, '#8a6a4a', null); ink(g, tf, 1.6);
  const body = P2(q => { q.moveTo(-158, yb - 16); q.bezierCurveTo(-170, yb - 110, -100, yb - 140, -20, yb - 134); q.bezierCurveTo(60, yb - 156, 112, yb - 136, 132, yb - 96); q.bezierCurveTo(144, yb - 56, 124, yb - 8, 92, yb); q.lineTo(-140, yb); q.closePath(); });
  paint(g, body, C[0], C[1], 14); ink(g, body, 2.6); hiLine(g, [[-140, yb - 104], [-70, yb - 130], [20, yb - 136], [90, yb - 136]], 2.4, .8);
  g.save(); g.clip(body); g.fillStyle = 'rgba(160,130,100,.25)'; for (const [x, y, r] of [[-60, yb - 70, 28], [30, yb - 90, 20], [-110, yb - 40, 18]]) { g.beginPath(); g.ellipse(x, y, r * 1.4, r, 0, 0, TAU); g.fill(); } g.restore();
  if (!stand) { const lf = tubePath([[84, yb - 16], [126, yb - 8], [150, yb - 2]], [20, 16, 14]); paint(g, lf, C[0], C[1], 4); ink(g, lf, 2); const hf = P2(q => q.ellipse(156, yb - 4, 10, 6, 0, 0, TAU)); g.fillStyle = INK; g.fill(hf); }
  const head = P2(q => { q.moveTo(108, yb - 124); q.bezierCurveTo(140, yb - 166, 186, yb - 156, 204, yb - 116); q.lineTo(216, yb - 74); q.quadraticCurveTo(206, yb - 56, 188, yb - 60); q.bezierCurveTo(168, yb - 70, 138, yb - 80, 112, yb - 82); q.closePath(); });
  paint(g, head, C[0], C[1], 8); ink(g, head, 2.4); hiLine(g, [[130, yb - 148], [176, yb - 150]], 2, .8);
  const mz = P2(q => q.ellipse(204, yb - 72, 15, 13, -.2, 0, TAU)); paint(g, mz, '#e6b2a6', '#b07a70', 3); ink(g, mz, 1.6); g.fillStyle = INK; g.beginPath(); g.arc(210, yb - 74, 2.6, 0, TAU); g.fill();
  g.fillStyle = INK; g.beginPath(); g.ellipse(172, yb - 118, 4, 5, 0, 0, TAU); g.fill(); g.strokeStyle = INK; g.lineWidth = 1.8; g.beginPath(); g.moveTo(164, yb - 128); g.quadraticCurveTo(172, yb - 132, 180, yb - 127); g.stroke();
  for (const [x0, y0, x1, y1, x2, y2] of [[132, yb - 152, 124, yb - 186, 142, yb - 200], [154, yb - 156, 160, yb - 192, 182, yb - 202]]) { const h = tubePath([[x0, y0], [x1, y1], [x2, y2]], [13, 8, 3]); paint(g, h, '#efe2c4', '#bfa880', 3); ink(g, h, 1.8); }
  const ear = P2(q => q.ellipse(122, yb - 132, 16, 8, -.5, 0, TAU)); paint(g, ear, C[0], C[1], 3); ink(g, ear, 1.8);
  leafCord(g, P2(q => { q.moveTo(104, yb - 142); q.quadraticCurveTo(96, yb - 110, 112, yb - 78); }), 8, { ink: 2, dim: B.gdim });
  pearlLine(g, [[98, yb - 136], [104, yb - 84]], 10, 2.2, .9);
  g.restore();
  gpush(B.x + 104 * (B.dir || 1) * s, B.y + (yb - 110) * s, 50 * s, .8);
}

// ---------------------------------------------------------------- the altar of Baal (a hewn block with a rose band)
function drawBaalAltar(g, st) {
  if (!vis(BX - 420, BT - 420, BX + 420, GY + 40)) return;
  const blk = P2(q => q.rect(BX - 270, BT, 540, GY + 10 - BT)); paint(g, blk, '#cbb6cf', '#8f7aa0', 12); ink(g, blk, 2.6); pearlLine(g, [[BX - 255, BT + 14], [BX + 255, BT + 14]], 18, 2.6, .9);
  g.save(); g.clip(blk); g.strokeStyle = 'rgba(110,90,130,.6)'; g.lineWidth = 3; for (let y = BT + 80; y < GY; y += 80) { g.beginPath(); g.moveTo(BX - 270, y); g.lineTo(BX + 270, y); g.stroke(); } g.restore();
  const bd = P2(q => q.rect(BX - 270, BT + 36, 540, 26)); paint(g, bd, ROSE, ROSE_D, 4); ink(g, bd, 2); for (let x = BX - 240; x <= BX + 240; x += 60) triad(g, x, BT + 49, 2.4, .9, x);
  for (const sx of [-1, 1]) { const hn = P2(q => { q.moveTo(BX + sx * 270, BT); q.lineTo(BX + sx * 270, BT - 46); q.quadraticCurveTo(BX + sx * 250, BT - 30, BX + sx * 230, BT); q.closePath(); }); paint(g, hn, '#cbb6cf', '#8f7aa0', 4); ink(g, hn, 2.2); }
  hiLine(g, [[BX - 256, BT + 76], [BX - 256, GY - 6]], 2.4, .6);
  drawPyre(g, BX, BT, 420, 0); drawBull(g, { x: BX - 10, y: BT - 104, dir: 1, s: .95, gdim: .5 });
}

// ---------------------------------------------------------------- the altar of the Lord: twelve stones, the trench, the wood, the bull
function trenchRing() { const o = P2(q => q.ellipse(EX, GY + 22, 480, 78, 0, 0, TAU)), i = P2(q => q.ellipse(EX, GY + 18, 380, 50, 0, 0, TAU)), r = new Path2D(); r.addPath(o); r.addPath(i); return r; }
function drawTrench(g, st) {   // dug (st.dig), filled (st.water), licked up (st.dry)
  const dig = st.dig ?? 1; if (dig <= 0) return; const ring = trenchRing(), t = st.t;
  g.save(); if (dig < 1) { const pie = P2(q => { q.moveTo(EX, GY + 22); q.ellipse(EX, GY + 22, 560, 110, 0, Math.PI, Math.PI + dig * TAU); q.closePath(); }); g.clip(pie); }
  g.fillStyle = '#6a3e3a'; g.fill(ring, 'evenodd'); g.save(); g.clip(ring, 'evenodd'); g.strokeStyle = '#4a2a28'; g.lineWidth = 14; g.stroke(P2(q => q.ellipse(EX, GY + 22, 480, 78, 0, 0, TAU))); g.restore();
  const w = (st.water || 0) * (1 - ss(st.dry || 0));
  if (w > .01) { g.save(); g.clip(ring, 'evenodd'); g.globalAlpha = clamp(w * 1.5); const wl = P2(q => q.ellipse(EX, GY + 22 + 6 * (1 - w), 480 - 10 * (1 - w), 78 - 18 * (1 - w), 0, 0, TAU)); g.fillStyle = LAPIS; g.fill(wl); rimShade(g, wl, LAPIS_D, 10);
    g.strokeStyle = 'rgba(255,252,240,.85)'; g.lineWidth = 2.2 * LWH; for (let a = 0; a < TAU; a += .26) { const x = EX + Math.cos(a + .1 * Math.sin(t * 2 + a * 3)) * 430, y = GY + 22 + Math.sin(a) * 64; g.beginPath(); g.moveTo(x - 14, y); g.quadraticCurveTo(x, y - 5, x + 14, y); g.stroke(); }
    g.restore(); maskErase(g, ring); }
  ink(g, P2(q => q.ellipse(EX, GY + 22, 480, 78, 0, 0, TAU)), 2.4); ink(g, P2(q => q.ellipse(EX, GY + 18, 380, 50, 0, 0, TAU)), 2);
  g.restore();
}
function stonePath(P) { return P2(q => { const n = P.length, m = i => [(P[i % n][0] + P[(i + 1) % n][0]) / 2, (P[i % n][1] + P[(i + 1) % n][1]) / 2]; q.moveTo(...m(0)); for (let i = 1; i <= n; i++) q.quadraticCurveTo(P[i % n][0], P[i % n][1], ...m(i)); q.closePath(); }); }
function drawStones(g, st) {   // st.stones: how many laid (float); st.crumble 0..1; st.mdim: the gold marks of the tribes
  const n = st.stones ?? 12, cr = st.crumble || 0;
  for (const S of WD.stones.slice().sort((a, b) => (n - a.k > 0) - (n - b.k > 0))) { const a = clamp(n - S.k), u = eo(clamp(a * 1.6)), c = clamp(cr * 1.7 - S.k / 11 * .7), sc = (1 - ss(c)) * lerp(.78, 1, u); if (sc <= .03) continue;
    if (st.rubble === false && a <= 0) continue;
    const x = lerp(S.rx, S.cx, u), y = lerp(S.ry - 30, S.cy, u) - Math.sin(Math.PI * u) * 120, rot = S.rr * (1 - u);
    g.save(); g.translate(x, y); g.rotate(rot); g.scale(sc, sc); g.translate(-S.cx, -S.cy);
    const p = stonePath(S.pts); paint(g, p, c > .2 ? '#6a5a5a' : S.col[0], S.col[1], 12); ink(g, p, 2.4); hiLine(g, [[S.pts[7][0] + 4, S.pts[7][1] + 6], [S.pts[0][0], S.pts[0][1] + 5], [S.pts[1][0], S.pts[1][1] + 5]], 2.2, .75); triad(g, S.cx - 44 + h2(S.k, 4) * 20, S.cy + 14, 2.2, .7, S.k); triad(g, S.cx + 40, S.cy - 12 + h2(S.k, 5) * 16, 1.8, .6, S.k + 2);
    g.strokeStyle = S.col[1]; g.lineWidth = 2; g.beginPath(); g.moveTo(S.cx + 20 + h2(S.k, 6) * 30, S.cy - 30); g.lineTo(S.cx + 28 + h2(S.k, 7) * 20, S.cy - 8); g.lineTo(S.cx + 50, S.cy + 4); g.stroke();
    if (a >= 1) { const m = P2(q => q.arc(S.cx - 8, S.cy, 11, 0, TAU)); leaf(g, m, [S.cx - 19, S.cy - 11, 22, 22], { lw: 1.4, rimW: 2, dim: st.mdim ?? .4 }); pearls(g, S.cx - 8, S.cy, 16, 10, 1.6, .85); gpush(S.cx - 8, S.cy, 34, .9); }
    g.restore(); }
}
function drawElijahAltar(g, st) {
  if (!vis(EX - 620, ET - 520, EX + 620, GY + 120)) return; const b = st.burn || 0;
  drawTrench(g, st); drawStones(g, st);
  if (st.wood) drawPyre(g, EX, ET, 460, b * 1.6);
  if (st.bull) drawBull(g, { x: EX - 14, y: ET - 104, dir: -1, s: .98, burn: b * 2, gdim: .3 });
  if (st.wet > 0) { g.save(); g.globalAlpha = st.wet * (1 - ss(b * 3)); g.fillStyle = 'rgba(79,116,200,.35)'; for (let i = 0; i < 14; i++) { const x = EX - 280 + i * 42, y = ET + 10 + h2(i, 3) * 220; const d = P2(q => { q.moveTo(x, y - 12); q.quadraticCurveTo(x + 7, y, x, y + 6); q.quadraticCurveTo(x - 7, y, x, y - 12); q.closePath(); }); g.fill(d); g.strokeStyle = 'rgba(255,252,240,.8)'; g.lineWidth = 1.6; g.stroke(d); } g.restore(); }
}
function drawAltarFire(g, st) {   // what burns on the altar, the ashes, the steam from the trench
  const t = st.t, f = st.afire || 0, cr = st.crumble || 0;
  if (f > 0) { const h = 360 * f * (1 - .5 * ss(seg(cr, .6, 1))), yb = lerp(ET + 10, GY + 8, ss(cr)); drawFlames(g, EX - 340, EX + 340, yb, h, t, 3, { n: 9, dim: .05 }); drawFlames(g, EX - 300, EX + 300, yb + 6, h * .5, t + 1.3, 17, { n: 8, dim: .05 }); }
  if (cr > 0) for (let k = 0; k < 7; k++) { const u = seg(cr, k * .08, k * .08 + .5); if (u <= 0 || u >= 1) continue; puff(g, EX - 300 + k * 100, GY - 40 - 140 * u, 22 + 30 * u, k, '#b9aab0'); }
  const d = st.dry || 0; if (d > 0 && d < 1) for (let k = 0; k < 9; k++) { const a = k / 9 * TAU + .3, u = (d * 1.4 + h2(k, 5) * .4) % 1; puff(g, EX + Math.cos(a) * 430, GY + 22 + Math.sin(a) * 60 - 160 * u, 16 + 26 * u, k, '#f2eef4'); }
  if (st.ash) { const p = P2(q => q.ellipse(EX, GY + 10, 330, 34, 0, 0, TAU)); paint(g, p, '#4a3a3a', '#2a1a1a', 8); ink(g, p, 2); for (let k = 0; k < 18; k++) { g.fillStyle = k % 3 ? 'rgba(220,120,60,.8)' : 'rgba(255,220,140,.9)'; g.beginPath(); g.arc(EX - 300 + k * 35, GY + 6 + 10 * Math.sin(k * 2.1), 3 + 2 * Math.sin(t * 5 + k), 0, TAU); g.fill(); } }
}

// ---------------------------------------------------------------- people
const lik = (tx, ty, sh = -168) => { tx -= 6; ty -= sh; const d = clamp(Math.hypot(tx, ty), 14, 87.4), phi = Math.atan2(tx, ty), al = Math.acos(clamp((46 * 46 + d * d - 42 * 42) / (92 * d), -1, 1)), a1 = phi - al, e = [Math.sin(a1) * 46, Math.cos(a1) * 46], q = [Math.sin(phi) * d, Math.cos(phi) * d]; return [a1, Math.atan2(q[0] - e[0], q[1] - e[1]) - a1]; };
const withM = (g, r, fn) => { g.save(); g.transform(r.M.a, r.M.b, r.M.c, r.M.d, r.M.e, r.M.f); fn(); g.restore(); };
function hat(g, r, kind, col, dy = 0) {   // headwear in the figure's own space (standing head at -208)
  withM(g, r, () => { g.translate(0, dy);
    if (kind === 'turban') { const p = P2(q => { q.moveTo(-20, -206); q.bezierCurveTo(-30, -236, -14, -250, 6, -249); q.bezierCurveTo(30, -248, 34, -226, 25, -211); q.quadraticCurveTo(2, -223, -20, -206); q.closePath(); }); paint(g, p, col ? col[2] : '#f4ecdc', col ? col[1] : '#bfa98a', 5); ink(g, p, 2.2); g.strokeStyle = col ? col[1] : '#bfa98a'; g.lineWidth = 2.2; for (const k of [0, 1, 2]) { g.beginPath(); g.moveTo(-20 + k * 6, -212 - k * 10); g.quadraticCurveTo(4, -232 - k * 6, 24 - k * 3, -216 - k * 10); g.stroke(); } }
    else if (kind === 'cone') { const p = P2(q => { q.moveTo(-20, -214); q.lineTo(-2, -300); q.quadraticCurveTo(4, -304, 8, -298); q.lineTo(25, -214); q.quadraticCurveTo(2, -224, -20, -214); q.closePath(); }); paint(g, p, col[0], col[1], 5); ink(g, p, 2.2); pearlLine(g, [[-16, -224], [22, -224]], 7, 1.8, .9); const tp = P2(q => q.arc(3, -302, 6, 0, TAU)); leaf(g, tp, [-3, -308, 12, 12], { lw: 1.2, rimW: 1.5, dim: .4 }); }
    else if (kind === 'band') { leafCord(g, P2(q => { q.moveTo(-17, -222); q.quadraticCurveTo(4, -232, 22, -224); }), 6, { ink: 2 }); } });
}
function drawJar(g, x, y, a, s = 1) {   // a water jar, tilted by a (0 upright)
  g.save(); g.translate(x, y); g.rotate(a); g.scale(s, s);
  const j = P2(q => { q.moveTo(-10, -44); q.lineTo(10, -44); q.bezierCurveTo(12, -34, 30, -28, 30, 0); q.bezierCurveTo(30, 24, 14, 34, 0, 34); q.bezierCurveTo(-14, 34, -30, 24, -30, 0); q.bezierCurveTo(-30, -28, -12, -34, -10, -44); q.closePath(); });
  paint(g, j, '#c98a6a', '#8e5446', 6); ink(g, j, 2.2); const bd = P2(q => q.rect(-28, -6, 56, 9)); g.save(); g.clip(j); paint(g, bd, VELL, '#c9b386', 2); g.restore(); hiLine(g, [[-20, -20], [-24, 6]], 2, .7);
  const lip = P2(q => q.ellipse(0, -44, 12, 4, 0, 0, TAU)); paint(g, lip, '#8e5446', null); ink(g, lip, 1.6); g.restore();
}
function drawStream(g, x0, y0, x1, y1, k, t) {   // water poured from a jar's mouth: a blue tube with white-lead ripples
  if (k <= 0) return; const n = 12, pts = [], ws = []; for (let i = 0; i <= n; i++) { const u = i / n * k, x = lerp(x0, x1, u) + 8 * Math.sin(u * 9 + t * 12) * u, y = y0 + (y1 - y0) * u * u * .6 + (y1 - y0) * u * .4; pts.push([x, y]); ws.push(9 + 10 * u); }
  const p = tubePath(pts, ws); paint(g, p, LAPIS_L, LAPIS, 4); ink(g, p, 1.8); maskErase(g, p); g.strokeStyle = 'rgba(255,252,240,.85)'; g.lineWidth = 2 * LWH; for (let i = 1; i < n; i += 2) { const q = pts[i]; g.beginPath(); g.moveTo(q[0] - 4, q[1] - 6); g.lineTo(q[0] + 3, q[1] + 6); g.stroke(); }
  if (k >= 1) for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + (i - 2) * .5, r = 16 + 10 * Math.abs(Math.sin(t * 9 + i)); g.fillStyle = 'rgba(160,190,240,.9)'; g.beginPath(); g.arc(x1 + Math.cos(a) * r, y1 + Math.sin(a) * r * .6, 4, 0, TAU); g.fill(); }
}
function servant(i, o) { const F = { tun: COLS[(i * 2 + 1) % 6], hair: HAIR[(i + 1) % 4], beard: i % 2 ? HAIR[(i + 1) % 4] : null, s: 1.0, dir: 1, armF: [.6, .8], armB: [.3, .8], ...o };
  if (o.jar != null) { const pour = o.jar; F.armF = lik(66, -230 + 40 * (1 - pour)); F.armB = lik(52, -250 + 40 * (1 - pour)); F.tilt = -.05;
    F.after = (g, r) => { const h = r.handF, d = F.dir, a = d * lerp(-.2, 1.9, ss(pour)); drawJar(g, h[0] + d * 6, h[1] - 18, a, .95); if (pour > .8 && o.tx != null) { const mx = h[0] + d * 6 + Math.sin(a) * 42, my = h[1] - 18 - Math.cos(a) * 42; drawStream(g, mx, my, o.tx, o.ty, clamp((pour - .8) * 5) * (o.flow ?? 1), o.t || 0); } }; }
  return F; }
function prophet(P, o) { return { tun: P.tun, long: true, hem: -16, hair: P.hair, beard: P.beard, hat: 'cone', hatc: P.hatc, s: P.s, dir: 1, armF: [.4, .4], armB: [-.1, .3], ...o }; }
const elijah = (o = {}) => ({ ...ELIJAH, x: ELX, y: GY + 40, dir: -1, armF: [.3, .4], armB: [-.15, .3], ...o });
function drawFigA(g, F) { const r = drawFig(g, F); if (!r) return r; if (F.hat) hat(g, r, F.hat, F.hatc, F.kneel > .5 ? 48 : 0); if (F.after) F.after(g, r); return r; }
function drawBowed(g, F) {   // a man prostrate: knees and forehead on the ground, arms reaching forward
  const s = F.s || 1, T = F.tun; g.save(); g.translate(F.x, F.y); g.scale(F.dir * s, s);
  const ft = P2(q => q.ellipse(-50, -6, 15, 6, 0, 0, TAU)); g.fillStyle = INK; g.fill(ft);
  const armB = tubePath([[20, -58], [62, -30], [104, -12]], [14, 12, 10]); paint(g, armB, mixHex(T[0], '#000000', .15), T[1], 4); ink(g, armB, 2);
  const hb = P2(q => q.arc(108, -12, 7, 0, TAU)); g.fillStyle = SKIN; g.fill(hb); ink(g, hb, 1.4);
  const body = P2(q => { q.moveTo(-58, -2); q.bezierCurveTo(-64, -52, -42, -76, -6, -76); q.bezierCurveTo(24, -76, 42, -60, 46, -34); q.lineTo(40, -6); q.lineTo(-58, -2); q.closePath(); }); paint(g, body, T[0], T[1], 9); ink(g, body, 2.4);
  hiLine(g, [[-48, -26], [-32, -64], [-2, -70]], 2.2, .7); pearlLine(g, [[-52, -10], [34, -10]], 11, 2, .85);
  leafCord(g, P2(q => { q.moveTo(-30, -70); q.quadraticCurveTo(-22, -44, -18, -6); }), 4, { ink: 1.6 });
  const hx = 62, hy = -20, hd = P2(q => q.ellipse(hx, hy, 18, 18, 0, 0, TAU)); paint(g, hd, F.hair || '#3a2416', INK, 3); ink(g, hd, 2.2);
  const ear = P2(q => q.ellipse(hx - 2, hy - 2, 5, 7, 0, 0, TAU)); g.fillStyle = SKIN; g.fill(ear); ink(g, ear, 1.2);
  if (F.hat === 'turban') { const hp = P2(q => { q.moveTo(hx - 14, hy - 12); q.quadraticCurveTo(hx - 8, hy - 32, hx + 14, hy - 26); q.lineTo(hx + 18, hy - 8); q.quadraticCurveTo(hx + 2, hy - 18, hx - 14, hy - 12); q.closePath(); }); paint(g, hp, '#f4ecdc', '#bfa98a', 3); ink(g, hp, 1.8); }
  const armF = tubePath([[24, -64], [74, -30], [118, -8]], [15, 13, 11]); paint(g, armF, T[0], T[1], 4); ink(g, armF, 2); const hn = P2(q => q.arc(124, -8, 7.5, 0, TAU)); g.fillStyle = SKIN; g.fill(hn); ink(g, hn, 1.6);
  g.restore();
}
function drawAny(g, F) {
  if (F.bull) { drawBull(g, { ...F, stand: 1, s: .9 }); return; }
  if (F.bow !== undefined && F.bow > .72) { drawBowed(g, F); return; }
  if (F.bow !== undefined && F.bow > 0) { const b = F.bow; F = { ...F, kneel: b > .4 ? 1 : 0, armF: [lerp(.3, 2.6, clamp(b * 2.2)), .2], armB: [lerp(-.2, 2.3, clamp(b * 2.2)), .2], tilt: -.2 * clamp(b * 2) }; }
  drawFigA(g, F);
}
function drawSound(g, x, y, a, k, o = {}) {   // a cry going up: arcs of gold leaf
  const n = o.n || 3, R0 = o.r0 || 30, R1 = o.r1 || 260, sp = o.sp || .5, w = o.w || 8, u = (k % 1 + 1) % 1, gap = o.gap || (R1 - R0) * .13, en = Math.min(1, Math.sin(Math.PI * clamp(u * .94 + .03)) * 1.7) * (o.a ?? 1);
  for (let i = 0; i < n; i++) { const r = lerp(R0, R1, u) + (i - (n - 1)) * gap; if (r < R0 * .7) continue; const ww = w * en * (1 - .22 * (n - 1 - i)), s_ = sp * (1 - .16 * (n - 1 - i)); if (ww < .8) continue;
    const A_ = Array.from({ length: 13 }, (_, j) => a - s_ + 2 * s_ * j / 12), p = tubePath(A_.map(q => [x + Math.cos(q) * r, y + Math.sin(q) * r]), A_.map((_, j) => ww * (.55 + .45 * Math.sin(Math.PI * j / 12)))); leaf(g, p, [x - r - 20, y - r - 20, r * 2 + 40, r * 2 + 40], { lw: 1.8, rimW: 2, dim: .1 }); if (i === n - 1) gpush(x + Math.cos(a) * r, y + Math.sin(a) * r, o.star || 50, .9); }
}

// ---------------------------------------------------------------- the crowds at time t
const wob = (t, f, p = 0) => Math.sin(t * f + p);
function prophetsAt(st) {   // st.dance: 0 standing round the altar .. 1 leaping; st.tired: 0..1 they sink down
  const t = st.t, d = st.dance ?? 0, tr = st.tired || 0, out = [];
  for (const P of WD.prophets) { const a = P.a0 + t * .55 * d + (st.ring0 || 0), x = BX + 400 * Math.cos(a), y = GY + 24 + 64 * Math.sin(a), mv = -Math.sin(a), hop = d * Math.abs(Math.sin(t * 6.5 + P.ph)), up = d * (1 - tr);
    out.push(prophet(P, { x, y: y - 26 * hop * (1 - tr), dir: d > .1 ? (mv >= 0 ? 1 : -1) : (x < BX ? 1 : -1), step: d * Math.sin(t * 6.5 + P.ph) * (1 - tr), armF: [lerp(.4, 2.7 + .25 * Math.sin(t * 5 + P.ph), up), lerp(.4, .25, up)], armB: [lerp(-.1, 2.4 + .25 * Math.sin(t * 5 + P.ph + 1), up), .2], tilt: -.18 * up, mouth: st.cry ? .25 + .45 * Math.abs(wob(t, 8, P.ph)) : 0, kneel: tr > .5 && P.k % 2 ? 1 : 0, wide: st.cry > 1 })); }
  for (const P of WD.rowB) { const up = clamp(d * 1.2) * (1 - tr * .8); out.push(prophet(P, { x: P.x, y: P.y, dir: P.x < BX ? 1 : -1, armF: [lerp(.4, 2.6 + .2 * Math.sin(t * 4 + P.ph), up), .3], armB: [lerp(-.1, 2.3, up), .2], bob: -8 * up * Math.abs(Math.sin(t * 5 + P.ph)), mouth: st.cry ? .2 + .3 * Math.abs(wob(t, 7, P.ph)) : 0 })); }
  return out;
}
function crowdAt(st) {   // the people; st.bowT0: when the wave of bowing starts; st.waver: heads turn from one side to the other
  const t = st.t; return WD.crowd.map(c => { const b = st.bowT0 == null ? 0 : clamp((t - st.bowT0 - c.del) / .9); let dir = c.dir;
    if (st.waver) dir = Math.sin(t * 2.2 + c.ph * 3) > 0 ? 1 : -1; else if (st.faceL && c.look < st.faceL) dir = -1;
    const F = { x: c.x, y: c.y, dir, s: c.s, tun: c.tun, hair: c.hair, beard: c.beard, long: c.long, hem: c.long ? -12 : undefined, hat: c.hat, hatc: c.hatc, armF: [.3, .4], armB: [-.15, .35], bob: 1.5 * wob(t, 1.3, c.ph), bow: b, wide: st.awe && b === 0 };
    if (st.look === 'up' && b === 0) { F.tilt = -.24; } if (st.down && b === 0) F.tilt = .14; return F; });
}
function drawWorld(g, st) {
  DIM = st.dim; GP = []; GPM = null; const t = st.t, I = g.getTransform().inverse(), c = [[0, 0], [W, 0], [0, H], [W, H]].map(p => new DOMPoint(p[0], p[1]).matrixTransform(I)); VR = [Math.min(...c.map(p => p.x)), Math.min(...c.map(p => p.y)), Math.max(...c.map(p => p.x)), Math.max(...c.map(p => p.y))];
  drawSky(g); drawStars(g);
  if (st.sun) drawSun(g, st.sun.x, st.sun.y, 120, t);
  for (const k of WD.clouds) drawCloud(g, k);
  if (st.heaven) drawHeaven(g, st.heaven, t);
  for (const S of WD.far) drawSpire(g, S); for (const S of WD.back) drawSpire(g, S);
  drawLand(g); drawTufts(g);
  for (const [x, y, s] of [[700, 2130, 1.3], [880, 2170, 1.0], [7000, 2120, 1.35], [7230, 2170, 1.05], [2700, 2100, .9], [-200, 2140, 1.3]]) drawOak(g, x, y, s);
  const pro = st.prophets === false ? [] : prophetsAt(st), figs = st.figs || [];
  const isBack = F => F.y < GY + 20, sortY = (a, b) => a.y - b.y, inV = F => vis(F.x - 360, F.y - 420, F.x + 360, F.y + 60);
  for (const F of pro.concat(figs).filter(F => isBack(F) && inV(F)).sort(sortY)) drawAny(g, F);
  drawBaalAltar(g, st); drawElijahAltar(g, st);
  if (st.fall) drawFireFall(g, st.fall, t);
  drawAltarFire(g, st);
  if (st.sparks) drawSparks(g, st.sparks, t);
  for (const s of st.sound || []) drawSound(g, ...s);
  const crowd = st.crowd === false ? [] : crowdAt(st), all = crowd.concat(pro.filter(F => !isBack(F)), figs.filter(F => !isBack(F))).filter(inV).sort(sortY);
  for (const F of all) drawAny(g, F);
  for (const s of st.soundF || []) drawSound(g, ...s);
}
