'use strict';
// As muralhas de Jericó (Josué 6): two painted places. (A) the plain seen from the side: the camp of Israel on the left, the walled
// city on the right, built stone by stone so that it can fall. (B) st.plan: the same city seen from above, like a medieval map:
// the people stand on the ring of their lap, heads outward, and every lap lays one ring of gold leaf (13 in all).

const WW = 7400, WH = 3100, HOR = 1640, GY = 2260, WB = 2090;      // GY: the path of the procession; WB: the foot of the wall
const BW = 112, BH = 78, WX0 = 3300, WX1 = 6100, GX = 4700, WTOP = WB - 10 * BH;
const GATE = { x0: 4532, x1: 4868, r: 5 }, RAH = { x0: 5428, x1: 5764, roof: WTOP - 260, wx0: 5512, wx1: 5680, wy0: WTOP - 190, wy1: WTOP - 46 };
const JOS = { tun: [VERM, VERM_D, VERM_L], cloak: [ULTRA, ULTRA_D], hem: -44, hair: '#5a3418', beard: '#5a3418', legs: '#8a5a3a', s: 1.1, after: (g, r) => joshGear(g, r) };
const LINEN = ['#f1e7d4', '#bfa98a', '#fff'];
const COLS = [['#5f93b8', '#38668a', '#b7d6ea'], [VERDI, VERDI_D, '#9fd8c0'], [LILAC, LILAC_D, LILAC_L], [ROSE, ROSE_D, '#f4c4b6'], ['#c9a46a', '#8a6a3a', '#ead2a4'], [AZUR, AZUR_D, AZUR_L]];
const HAIR = ['#3a2416', '#5a3418', '#7a4518', '#2a1a10', '#a9a39a'];
function joshGear(g, r) {   // a gold circlet, a baldric and a sheathed sword
  g.save(); g.transform(r.M.a, r.M.b, r.M.c, r.M.d, r.M.e, r.M.f);
  const b = P2(q => { q.moveTo(-15, -217); q.quadraticCurveTo(4, -227, 23, -220); q.lineTo(22, -214.5); q.quadraticCurveTo(4, -221, -15, -211); q.closePath(); }); leaf(g, b, [-16, -228, 40, 22], { lw: 1.6, rimW: 1.5, scale: .3 });
  const sw = tubePath([[-22, -100], [-48, -52], [-62, -18]], [13, 11, 6]); paint(g, sw, WOOD, WOOD_D, 3); ink(g, sw, 2); leafCord(g, P2(q => { q.moveTo(-32, -106); q.lineTo(-12, -95); }), 5, { ink: 2 }); leafCord(g, P2(q => { q.moveTo(-21, -102); q.lineTo(-12, -122); }), 6, { ink: 2 });
  g.restore();
}
let WD = null, VR = [-1e9, -1e9, 1e9, 1e9];
const vis = (x0, y0, x1, y1) => x1 > VR[0] && x0 < VR[2] && y1 > VR[1] && y0 < VR[3];
function topAt(x) { return x > 3200 && x < 6200 ? 1000 : HOR - 24 - 34 * Math.sin(x / 660); }
const archQ = (q, x0, x1, yb, yt) => { const m = (x0 + x1) / 2, w = x1 - x0; q.moveTo(x0, yb); q.lineTo(x0, yt + w * .5); q.quadraticCurveTo(x0, yt + w * .05, m, yt); q.quadraticCurveTo(x1, yt + w * .05, x1, yt + w * .5); q.lineTo(x1, yb); q.closePath(); };
function tower(g, x, by, w, h, col, colD, roof, roofD, o = {}) {
  const tw = P2(q => q.rect(x - w / 2, by - h, w, h)); paint(g, tw, col, colD, 7); ink(g, tw, 2.2); hiLine(g, [[x - w / 2 + 7, by - 8], [x - w / 2 + 7, by - h + 8]], 2, .7);
  const rf = P2(q => { if (o.dome) { q.moveTo(x - w / 2 - 6, by - h); q.bezierCurveTo(x - w / 2 - 12, by - h - w * .7, x - 8, by - h - w * .8, x, by - h - w * 1.05); q.bezierCurveTo(x + 8, by - h - w * .8, x + w / 2 + 12, by - h - w * .7, x + w / 2 + 6, by - h); } else { q.moveTo(x - w / 2 - 10, by - h); q.lineTo(x, by - h - w * 1.1); q.lineTo(x + w / 2 + 10, by - h); } q.closePath(); });
  paint(g, rf, roof, roofD, 6); ink(g, rf, 2.2); pearlLine(g, [[x - w / 2, by - h - 4], [x + w / 2, by - h - 4]], 12, 2, .9);
  g.fillStyle = INK; for (let k = 0; k < (o.win || 2); k++) { const wy = by - h + 34 + k * 62; if (wy > by - 70) break; const wd = P2(q => archQ(q, x - 10, x + 10, wy + 34, wy)); g.fillStyle = ULTRA_D; g.fill(wd); ink(g, wd, 1.6); }
  if (o.fin) { const yy = by - h - w * 1.08 - 12, fn = P2(q => q.arc(x, yy, 13, 0, TAU)); leaf(g, fn, [x - 13, yy - 13, 26, 26], { lw: 1.6, rimW: 2 }); gpush(x, yy, 50, .9); }
}
function drawPalm(g, x, y, s, t) { g.save(); g.translate(x, y); g.scale(s, s); const tr = P2(q => { q.moveTo(-12, 0); q.bezierCurveTo(-4, -80, 4, -140, 26, -220); q.lineTo(38, -216); q.bezierCurveTo(20, -140, 12, -80, 12, 0); q.closePath(); }); paint(g, tr, WOOD, WOOD_D, 4); ink(g, tr, 2);
  for (let k = 0; k < 7; k++) { const a = -Math.PI * (.02 + k * .16) + .03 * Math.sin(t * 1.6 + k), L = 110, ex = 32 + Math.cos(a) * L, ey = -220 + Math.sin(a) * L * .7 + 34, mx = 32 + Math.cos(a) * L * .55, my = -244 + Math.sin(a) * L * .55, nx = -(ey + 220) / L, ny = (ex - 32) / L, p = P2(q => { q.moveTo(32, -220); q.quadraticCurveTo(mx - nx * 16, my - ny * 16, ex, ey); q.quadraticCurveTo(mx + nx * 16, my + ny * 16, 32, -220); q.closePath(); }); paint(g, p, VERDI, VERDI_D, 4); ink(g, p, 1.8); }
  for (const dx of [22, 36, 44]) { const c = P2(q => q.arc(dx, -208, 8, 0, TAU)); leaf(g, c, [dx - 8, -216, 16, 16], { lw: 1.4, rimW: 1.5 }); } g.restore(); }
function drawHeaven(g, H, t) {   // H: {x, y, k, len, ang, n}
  const { x, y, k } = H; if (k <= 0) return; const len = H.len || 900, ang = H.ang ?? Math.PI / 2, n = H.n || 5;
  const rl = len * clamp(k * 1.4 - .3);
  if (rl > 4) for (let i = 0; i < n; i++) { const a = ang + (i - (n - 1) / 2) * (H.spread ?? .085), w = H.rw ?? .018, ray = P2(q => { q.moveTo(x, y); q.lineTo(x + Math.cos(a - w) * rl, y + Math.sin(a - w) * rl); q.lineTo(x + Math.cos(a) * rl * 1.03, y + Math.sin(a) * rl * 1.03); q.lineTo(x + Math.cos(a + w) * rl, y + Math.sin(a + w) * rl); q.closePath(); });
    leaf(g, ray, [x - rl, y, 2 * rl, rl * 1.04], { lw: 1.4, rimW: 2 }); for (let j = 1; j < 4; j++) gpush(x + Math.cos(a) * rl * j / 4, y + Math.sin(a) * rl * j / 4, 70, .7); }
  const kk = eo(clamp(k * 2)), ring = (r, col, colD, scal) => { const p = P2(q => { const m = 18; for (let j = 0; j <= m * 6; j++) { const a = Math.PI * j / (m * 6), rr = r * kk * (1 + (scal ? .07 * Math.abs(Math.sin(a * m / 1)) : 0)); const X = x + Math.cos(a) * rr * 1.25, Y = y + Math.sin(a) * rr * .82; j ? q.lineTo(X, Y) : q.moveTo(X, Y); } q.lineTo(x - r * kk * 1.25, y - 30); q.lineTo(x + r * kk * 1.25, y - 30); q.closePath(); }); paint(g, p, col, colD, 10); ink(g, p, 2.6); };
  ring(300, '#eef0f8', 'rgba(110,140,210,.65)', 1); ring(236, AZUR, AZUR_D); ring(196, VERM, VERM_D); ring(160, ULTRA, ULTRA_D);
  for (const [r, m] of [[216, 24], [178, 18]]) for (let j = 1; j < m; j++) { const a = Math.PI * j / m; g.fillStyle = 'rgba(255,252,240,.95)'; g.beginPath(); g.arc(x + Math.cos(a) * r * kk * 1.25, y + Math.sin(a) * r * kk * .82, 4 * LWH, 0, TAU); g.fill(); }
  const d = P2(q => { q.ellipse(x, y, 130 * kk * 1.2, 130 * kk * .82, 0, 0, Math.PI); q.lineTo(x - 130 * kk * 1.2, y - 30); q.lineTo(x + 130 * kk * 1.2, y - 30); q.closePath(); }); leaf(g, d, [x - 160, y - 32, 320, 150], { lw: 2.4, rimW: 4 }); gpush(x, y + 40, 200, 1.2);
  const c = { x, y: y - 46, w: 900 * kk, s: 1.25, bumps: [1, .8, 1.2, .9, 1.1, .7, 1, 1.2, .9] }; if (kk > .2) drawCloud(g, c);
}
function drawMoon(g, x, y, r) { const p = P2(q => { q.arc(x, y, r, -Math.PI * .62, Math.PI * .62); q.bezierCurveTo(x + r * .55, y + r * .5, x + r * .55, y - r * .5, x + r * Math.cos(-Math.PI * .62), y + r * Math.sin(-Math.PI * .62)); q.closePath(); }); paint(g, p, '#f4f2ee', '#b9bccb', 8); ink(g, p, 2.6); pearls(g, x, y, r * 1.25, 24, 2.6, .8); }
function drawSun(g, x, y, r, t) {
  for (let k = 0; k < 16; k++) { const a = k / 16 * TAU + t * .02, r1 = r * 1.12, r2 = r * (k % 2 ? 1.5 : 1.75), ray = P2(q => { q.moveTo(x + Math.cos(a - .08) * r1, y + Math.sin(a - .08) * r1); q.lineTo(x + Math.cos(a) * r2, y + Math.sin(a) * r2); q.lineTo(x + Math.cos(a + .08) * r1, y + Math.sin(a + .08) * r1); q.closePath(); });
    leaf(g, ray, [x - r2, y - r2, r2 * 2, r2 * 2], { lw: 1.6, rimW: 2 }); }
  const d = P2(q => q.arc(x, y, r, 0, TAU)); leaf(g, d, [x - r, y - r, 2 * r, 2 * r], { lw: 2.4, rimW: 5 }); pearls(g, x, y, r * .86, 22, 2.6, .85); gpush(x, y, r * 3, 1.2);
}

// ---------------------------------------------------------------- the world's data
function buildWorld() {
  const R = mulberry(41), sky = skyBits(R, topAt, 40), far = [], back = [];
  cluster(far, R, 500, HOR + 20, 420, 270, 4, [PALE.lil, PALE.az, PALE.ro], { pale: true });
  cluster(far, R, 2300, HOR + 24, 360, 250, 4, [PALE.az, PALE.lil], { pale: true, shift: 1 });
  cluster(far, R, 6800, HOR + 20, 460, 280, 4, [PALE.ro, PALE.lil], { pale: true });
  cluster(back, R, -500, HOR + 40, 700, 330, 4, [MIDP.li, MIDP.az, MIDP.ro]);
  cluster(back, R, 2850, HOR + 50, 420, 230, 3, [MIDP.ro, MIDP.li]);
  cluster(back, R, 7450, HOR + 50, 820, 360, 4, [MIDP.ro, MIDP.li, MIDP.az], { shift: 1 });
  const clouds = [{ x: 900, y: 560, w: 900, s: 1.1 }, { x: 2750, y: 330, w: 760, s: .9 }, { x: 6750, y: 620, w: 900, s: 1.1 }, { x: 4700, y: 250, w: 820, s: 1 }].map(c => ({ ...c, bumps: Array.from({ length: 9 }, () => .6 + R() * .7) }));
  // the wall, stone by stone
  const secs = [{ a: 3524, b: 4308, n: 10 }, { a: GATE.x0, b: GATE.x1, n: 10, r0: GATE.r }, { a: 5092, b: 5428, n: 10 }, { a: 5764, b: 5876, n: 10 }, { a: RAH.x0, b: RAH.x1, n: 10, stand: 1 },
    { a: 3300, b: 3524, n: 13, tw: 1 }, { a: 4308, b: 4532, n: 13, tw: 1 }, { a: 4868, b: 5092, n: 13, tw: 1 }, { a: 5876, b: 6100, n: 13, tw: 1 }];
  const CW = ['#ead6c4', '#e3cab9', '#efe0d2', '#ddc2b2'], CT = ['#dccbe0', '#d2bfd8', '#e6d8e8', '#cbb6cf'], bricks = [];
  secs.forEach((s, si) => {
    for (let r = s.r0 || 0; r <= s.n; r++) {
      const mer = r === s.n; if (mer && s.stand) continue;
      let xs = [];
      if (mer) { for (let x = s.a; x < s.b - 20; x += BW) xs.push([x + (s.tw ? 0 : 18), x + (s.tw ? 0 : 18) + 70]); }
      else { let x = s.a - (r % 2 ? BW / 2 : 0); while (x < s.b) { xs.push([Math.max(x, s.a), Math.min(x + BW, s.b)]); x += BW; } }
      for (const [a, b] of xs) { const cx = (a + b) / 2, cy = WB - r * BH - (mer ? 28 : BH / 2), q = R(), q2 = R(), q3 = R();
        bricks.push({ cx, cy, w: b - a, h: mer ? 56 : BH, r, mer, tw: !!s.tw, stand: !!s.stand, si, col: (s.tw ? CT : CW)[(q * 4) | 0], q, q2, q3, tri: q3 > .86,
          d: .42 * Math.abs(cx - GX) / 1400 + .16 * q + r * .02 + (s.tw ? .2 : 0), vx: (q2 - .5) * 190, w_: (q3 - .5) * 5.5, rest: Math.max(cy + 6, WB + 84 - r * 13 * (.5 + q) - 50 * q2) }); }
    }
  });
  const CC = [[ROSE, ROSE_D], [AZUR, AZUR_D], [VERDI, VERDI_D], [LILAC, LILAC_D]];
  const houses = [], near = x => x > RAH.x0 - 90 && x < RAH.x1 + 90;
  for (let i = 0; i < 19; i++) { const x = 3420 + i * 142 + (R() - .5) * 30, c = (i * 3 + (i / 4 | 0)) % 4; if (near(x)) continue; houses.push({ x, w: 112 + R() * 44, h: 830 + 230 * R() * (1 - Math.abs(x - GX) / 2600), c, dome: i % 3 === 0, fin: i % 2 === 0, row: 0 }); }
  for (let i = 0; i < 17; i++) { const x = 3410 + i * 162 + (R() - .5) * 40; if (near(x)) continue; houses.push({ x, w: 150 + R() * 50, h: 500 + 190 * R(), c: (i * 3 + 1) % 4, dome: i % 3 === 1, fin: i % 4 === 0, row: 1 }); }
  for (let i = 0; i < 15; i++) { const x = 3390 + i * 186 + (R() - .5) * 50; if (near(x)) continue; houses.push({ x, w: 170 + R() * 50, h: 250 + 150 * R(), c: (i * 3 + (i >> 1)) % 4, dome: i % 4 === 2, fin: 0, row: 2 }); }
  for (const h of houses) h.x = clamp(h.x, WX0 + h.w / 2 + 14, WX1 - h.w / 2 - 14);
  houses.sort((a, b) => a.row - b.row || b.h - a.h);
  const guards = [3400, 3470, 3700, 3960, 4180, 4420, 4620, 4790, 4980, 5200, 5980].map((x, i) => ({ x, top: (x < 3524 || (x > 4308 && x < 4532) || (x > 4868 && x < 5092) || x > 5876) ? WB - 13 * BH : WTOP, i }));
  const tents = [[260, 1990, 420, 330, 0], [760, 1960, 360, 290, 1], [1180, 2000, 440, 350, 2], [1660, 1950, 350, 280, 3], [2060, 1990, 380, 300, 4], [-220, 2010, 400, 310, 3]];
  const tufts = []; for (let i = 0; i < 110; i++) { const x = -1200 + R() * 9600, y = HOR + 90 + R() * 620; if (x > 3150 && x < 6250 && y < WB + 60) continue; if (Math.abs(y - GY) < 60) continue; tufts.push([x, y, R(), R()]); }
  tufts.sort((a, b) => a[1] - b[1]);
  const crowd = []; for (let i = 0; i < 34; i++) { const row = i % 3, L = i < 20, k = L ? i : i - 20; crowd.push({ i, x: L ? 2250 + (k / 3 | 0) * 190 + row * 62 + R() * 24 : 5560 + (k / 3 | 0) * 200 + row * 60 + R() * 24, y: GY + 10 + row * 44, dir: L ? 1 : -1, s: 1 + R() * .08, tun: COLS[[0, 3, 1, 4, 2, 5, 3, 1, 0, 2, 4][i % 11]], hair: HAIR[(i * 3) % 5], beard: i % 3 ? HAIR[(i * 3) % 5] : null, sh: i % 4 === 1, sp: i % 4 === 3, ph: R() * 6 }); }
  WD = { ...sky, far, back, clouds, bricks, houses, guards, tents, tufts, crowd };
}

// ---------------------------------------------------------------- the land, its layers cut open below the path
function drawLand(g) {
  const gl = x => HOR - 24 - 34 * Math.sin(x / 660), pts = []; for (let x = -3000; x <= WW + 3000; x += 100) pts.push([x, gl(x)]);
  const land = polyPath(pts.concat([[WW + 3000, 9000], [-3000, 9000]]), true); paint(g, land, '#c9987c', '#9c6c58', 24); ink(g, land, 2.6); hiLine(g, pts.map(q => [q[0], q[1] + 8]), 2.2, .5);
  const R = mulberry(9); g.strokeStyle = 'rgba(120,70,52,.55)'; g.lineWidth = 2.4;
  for (let i = 0; i < 240; i++) { const x = -1500 + R() * 10400, y = HOR + 60 + R() * 760; g.beginPath(); g.moveTo(x - 18, y); g.quadraticCurveTo(x, y - 6, x + 18, y); g.stroke(); }
  // the mound the city stands on
  const md = P2(q => { q.moveTo(WX0 - 420, WB + 70); q.bezierCurveTo(WX0 - 260, WB - 20, WX0 - 120, WB - 60, WX0 - 20, WB - 70); q.lineTo(WX1 + 20, WB - 70); q.bezierCurveTo(WX1 + 140, WB - 60, WX1 + 280, WB - 10, WX1 + 420, WB + 70); q.closePath(); }); paint(g, md, '#d9ab90', '#a8745e', 12); ink(g, md, 2.4);
  // the trodden path around the wall
  const up = [], dn = []; for (let x = -3000; x <= WW + 3000; x += 120) { up.push([x, GY - 46 + 7 * Math.sin(x / 210)]); dn.push([x, GY + 128 + 8 * Math.sin(x / 170 + 1)]); }
  const path = polyPath(up.concat(dn.slice().reverse()), true); g.fillStyle = '#e0bfa2'; g.fill(path); rimShade(g, path, '#b98a6e', 10);
  g.fillStyle = 'rgba(150,104,80,.6)'; for (let i = 0; i < 200; i++) { const x = -1500 + R() * 10400; g.beginPath(); g.ellipse(x, GY - 26 + R() * 140, 3 + R() * 6, 2 + R() * 3, 0, 0, TAU); g.fill(); }
  const base = []; for (let x = -3000; x <= WW + 3000; x += 100) base.push([x, GY + 210 + 10 * Math.sin(x / 190)]);
  const earth = polyPath(base.concat([[WW + 3000, 9000], [-3000, 9000]]), true); paint(g, earth, '#a9706a', '#6a3e3a', 22); ink(g, earth, 3); hiLine(g, base.map(q => [q[0], q[1] + 8]), 2.2, .55);
  g.save(); g.clip(earth);
  for (const [off, col, k] of [[300, '#96606a', 1], [640, '#83557a', 2], [1060, '#6c4c80', 3], [1560, '#544480', 4]]) { const q = base.map(([x, y]) => [x, y + off + 40 * Math.sin(x / 310 + k * 2) + 18 * Math.sin(x / 97 + k)]), b = polyPath(q.concat([[WW + 3000, 9000], [-3000, 9000]]), true); g.fillStyle = col; g.fill(b); g.strokeStyle = 'rgba(70,36,44,.7)'; g.lineWidth = 2.4 * LWK; g.stroke(polyPath(q)); hiLine(g, q.map(a => [a[0], a[1] + 12]), 2, .28); }
  for (let i = 0; i < 70; i++) { const x = -1400 + h2(i, 31) * 10200, y = GY + 330 + h2(i, 32) * 1900, w = 26 + 40 * h2(i, 33), p = P2(q => q.ellipse(x, y, w, w * .55, h2(i, 34) - .5, 0, TAU)); if (!vis(x - w, y - w, x + w, y + w)) continue; paint(g, p, ['#d4a892', '#b9a2c4', '#8fb0a8'][i % 3], 'rgba(90,60,70,.6)', 6); ink(g, p, 2); }
  for (let i = 0; i < 120; i++) triad(g, -1400 + h2(i, 41) * 10200, GY + 260 + h2(i, 42) * 2000, 2.4, .5, i);
  g.restore();
}
function drawTufts(g) { for (const [x, y, a, b] of WD.tufts) { if (!vis(x - 20, y - 40, x + 20, y)) continue; const h = 16 + a * 18, p = P2(q => { q.moveTo(x - 12, y); q.quadraticCurveTo(x - 10, y - h * .6, x - 14, y - h); q.quadraticCurveTo(x - 2, y - h * .5, x, y - h * 1.2); q.quadraticCurveTo(x + 4, y - h * .5, x + 14, y - h * .9); q.quadraticCurveTo(x + 8, y - h * .4, x + 12, y); q.closePath(); }); g.fillStyle = VERDI; g.fill(p); ink(g, p, 1.4); if (b > .6) triad(g, x, y - h - 4, 2.2, .9, a * 6); } }

// ---------------------------------------------------------------- the city and its wall
const CROOF = [[ROSE, ROSE_D], [AZUR, AZUR_D], [VERDI, VERDI_D], [LILAC, LILAC_D]];
function drawCity(g) { for (const h of WD.houses) if (vis(h.x - 90, WB - h.h - 200, h.x + 90, WB)) tower(g, h.x, WB - 8, h.w, h.h, h.c % 2 ? '#e6d6cc' : '#efe0d6', '#b7a196', CROOF[h.c][0], CROOF[h.c][1], { dome: h.dome, fin: h.fin, win: h.row === 2 ? 2 : 3 }); }
function brickAt(b, t, F) {   // where a stone is: F = {T0} the wall falls; shake 0..1 before it
  if (b.stand || !F) return [b.cx, b.cy, 0];
  const tau = t - F.T0 - b.d; if (tau <= 0) { const k = F.shake || 0; return k ? [b.cx + k * 3.2 * Math.sin(t * 61 + b.q * 40), b.cy + k * 2.2 * Math.sin(t * 73 + b.q2 * 40), k * .012 * Math.sin(t * 50 + b.q3 * 30)] : [b.cx, b.cy, 0]; }
  const G_ = 2300, tf = Math.sqrt(2 * (b.rest - b.cy) / G_), u = Math.min(tau, tf), s = tau - tf;
  return [b.cx + b.vx * u, b.cy + .5 * G_ * u * u - (s > 0 ? 16 * Math.exp(-7 * s) * Math.abs(Math.sin(15 * s)) : 0), b.w_ * u * .5];
}
function drawBrick(g, b, x, y, a) {
  const w = b.w / 2, h = b.h / 2;
  g.save(); g.translate(x, y); if (a) g.rotate(a);
  g.fillStyle = b.col; g.fillRect(-w, -h, w * 2, h * 2);
  g.strokeStyle = b.tw ? 'rgba(120,92,140,.5)' : 'rgba(160,112,92,.5)'; g.lineWidth = 7; g.beginPath(); g.moveTo(-w + 3, h - 4); g.lineTo(w - 4, h - 4); g.lineTo(w - 4, -h + 3); g.stroke();
  g.strokeStyle = 'rgba(255,252,238,.75)'; g.lineWidth = 2.2 * LWH; g.beginPath(); g.moveTo(-w + 7, h - 14); g.lineTo(-w + 7, -h + 7); g.lineTo(w - 16, -h + 7); g.stroke();
  if (b.tri) triad(g, 0, 2, 3, .85, b.q * 9);
  g.strokeStyle = INK; g.lineWidth = 2 * LWK; g.strokeRect(-w, -h, w * 2, h * 2); g.restore();
  if (MK) { const p = P2(q => q.rect(-w, -h, w * 2, h * 2)); g.save(); g.translate(x, y); if (a) g.rotate(a); maskErase(g, p); g.restore(); }
}
function drawGate(g, k) {   // barred doors of wood and iron under a round arch; k 0..1: they fall flat toward us
  const { x0, x1 } = GATE, yt = WB - GATE.r * BH; 
  if (k < 1) { const bk = P2(q => q.rect(x0, yt, x1 - x0, WB - yt)); g.globalAlpha = 1 - clamp(k * 3); paint(g, bk, '#d2bfd8', '#8f7aa0', 10); g.globalAlpha = 1; if (k <= 0) ink(g, bk, 2.2); }
  const a = x0 + 34, b = x1 - 34, kk = ei(k);
  g.save(); g.translate(0, WB + 70 * kk); g.scale(1, 1 - .84 * kk); g.translate(0, -WB);
  const d = P2(q => archQ(q, a, b, WB, yt + 22)); paint(g, d, WOOD, WOOD_D, 10);
  g.save(); g.clip(d); g.strokeStyle = WOOD_D; g.lineWidth = 3; for (let x = a + 22; x < b; x += 24) { g.beginPath(); g.moveTo(x, yt); g.lineTo(x, WB); g.stroke(); }
  for (const y of [WB - 70, WB - 180, WB - 290]) { const s = P2(q => q.rect(a, y - 13, b - a, 26)); paint(g, s, ASH, ASH_D, 5); ink(g, s, 1.8); for (let x = a + 16; x < b; x += 30) { const n = P2(q => q.arc(x, y, 6.5, 0, TAU)); leaf(g, n, [x - 7, y - 7, 14, 14], { lw: 1.2, rimW: 1.4 }); } gpush((a + b) / 2, y, 60, .8); }
  g.restore(); ink(g, d, 3); g.strokeStyle = INK; g.lineWidth = 4 * LWK; g.beginPath(); g.moveTo((a + b) / 2, yt + 24); g.lineTo((a + b) / 2, WB); g.stroke();
  const bar = P2(q => q.rect(a - 10, WB - 246, b - a + 20, 30)); paint(g, bar, '#8a5a34', WOOD_D, 5); ink(g, bar, 2.2);
  if (k <= 0) pearlLine(g, catmull([[a - 14, WB - 180], [a - 14, WB - 250], [a + 20, WB - 340], [(a + b) / 2, yt + 10], [b - 20, WB - 340], [b + 14, WB - 250], [b + 14, WB - 180]], 8), 22, 3, .95);
  g.restore();
}
function drawWall(g, st) {
  const t = st.t, F = st.fall, done = F && t > F.T0 + 4;
  drawGate(g, F ? seg(t, F.T0 + .12, F.T0 + .9) : 0);
  const falling = F && t > F.T0;
  if (!falling) { for (const b of WD.bricks) if (vis(b.cx - 70, b.cy - 50, b.cx + 70, b.cy + 50)) { const p = brickAt(b, t, F); drawBrick(g, b, p[0], p[1], p[2]); } }
  else { const L = WD.bricks.slice().sort((a, b) => a.r - b.r || a.si - b.si); for (const b of L) { const p = brickAt(b, t, F); if (vis(p[0] - 90, p[1] - 90, p[0] + 90, p[1] + 90)) drawBrick(g, b, p[0], p[1], p[2]); } }
  if (st.crack > 0) drawCrack(g, st.crack);
  drawRahab(g, st);
}
function drawCrack(g, k) {   // two cracks running up from beside the gate
  for (const [x0, sd, dl] of [[4250, -1, 0], [5150, 1, .12], [3900, 1, .2]]) { const kk = clamp((k - dl) / (1 - dl)), R = mulberry(x0), pts = [[x0, WB]]; let x = x0, y = WB; while (y > WTOP - 40) { x += (R() - .5) * 90 + sd * 10; y -= 40 + R() * 46; pts.push([x, y]); }
    const n = Math.max(2, Math.ceil(pts.length * kk)); if (kk <= 0) continue; const P = pts.slice(0, n), p = tubePath(P, P.map((_, i) => lerp(20, 3, i / Math.max(1, n - 1)) * (.5 + .5 * kk)), false, false); g.fillStyle = '#1c1430'; g.fill(p); ink(g, p, 1.6); maskErase(g, p);
    g.strokeStyle = '#1c1430'; g.lineWidth = 5; for (let i = 2; i < n - 1; i += 2) { g.beginPath(); g.moveTo(P[i][0], P[i][1]); g.lineTo(P[i][0] + (R() - .5) * 130, P[i][1] - 30 - R() * 40); g.stroke(); } }
}
function drawCord(g, x, y, len, t, k = 1) {   // the scarlet cord
  if (k <= 0) return; const n = 16, pts = []; for (let i = 0; i <= n; i++) { const u = i / n * k; pts.push([x + 13 * u * Math.sin(t * 1.5 + u * 4) + 5 * Math.sin(u * 9), y + len * u]); }
  const p = polyPath(catmull(pts, 3)); g.lineCap = 'round'; g.lineJoin = 'round'; g.strokeStyle = INK; g.lineWidth = 15 + 3 * LWK; g.stroke(p); g.strokeStyle = VERM; g.lineWidth = 15; g.stroke(p);
  const L = arclen(pts); g.strokeStyle = VERM_D; g.lineWidth = 3; for (let s = 8; s < L[L.length - 1]; s += 17) { const q = alongPath(pts, L, s), c = Math.cos(q.a), d = Math.sin(q.a); g.beginPath(); g.moveTo(q.x - d * 7 - c * 4, q.y + c * 7 - d * 4); g.lineTo(q.x + d * 7 + c * 4, q.y - c * 7 + d * 4); g.stroke(); }
  g.strokeStyle = 'rgba(255,220,200,.75)'; g.lineWidth = 2 * LWH; g.beginPath(); pts.forEach((q, i) => i ? g.lineTo(q[0] - 4, q[1]) : g.moveTo(q[0] - 4, q[1])); g.stroke();
  const e = pts[n], ts = P2(q => { q.moveTo(e[0] - 7, e[1]); q.lineTo(e[0] - 17, e[1] + 44); q.lineTo(e[0] + 17, e[1] + 44); q.lineTo(e[0] + 7, e[1]); q.closePath(); }); paint(g, ts, VERM, VERM_D, 4); ink(g, ts, 2); const kn = P2(q => q.arc(e[0], e[1], 11, 0, TAU)); leaf(g, kn, [e[0] - 11, e[1] - 11, 22, 22], { lw: 1.6, rimW: 2 }); gpush(e[0], e[1], 40, .9);
}
function drawFlax(g, x, y, s, lean) { g.save(); g.translate(x, y); g.rotate(lean); g.scale(s, s); for (let k = -4; k <= 4; k++) { const p = P2(q => { q.moveTo(k * 5, 0); q.quadraticCurveTo(k * 3, -60, k * 15, -132 - 10 * Math.cos(k)); }); g.strokeStyle = INK; g.lineWidth = 8 + 2 * LWK; g.lineCap = 'round'; g.stroke(p); g.strokeStyle = k % 2 ? '#b9b06a' : '#d6cc8c'; g.lineWidth = 8; g.stroke(p); g.fillStyle = AZUR_L; g.beginPath(); g.arc(k * 15, -136 - 10 * Math.cos(k), 6, 0, TAU); g.fill(); g.strokeStyle = INK; g.lineWidth = 1.2; g.stroke(); } const bd = P2(q => q.rect(-22, -62, 44, 12)); paint(g, bd, VERD, VERD_D, 2); ink(g, bd, 1.6); g.restore(); }
function drawRahab(g, st) {   // her house, built on the wall
  const { x0, x1, roof, wx0, wx1, wy0, wy1 } = RAH; if (!vis(x0 - 40, roof - 260, x1 + 40, WB)) return; const t = st.t;
  const h = P2(q => q.rect(x0 + 10, roof, x1 - x0 - 20, WTOP - roof)); paint(g, h, '#f0dccb', '#b98f7c', 10); ink(g, h, 2.6); hiLine(g, [[x0 + 20, WTOP - 8], [x0 + 20, roof + 12]], 2.4, .8);
  const ro = P2(q => q.rect(x0 - 12, roof - 26, x1 - x0 + 24, 34)); paint(g, ro, ROSE, ROSE_D, 6); ink(g, ro, 2.4); pearlLine(g, [[x0, roof - 9], [x1, roof - 9]], 17, 3, .95);
  const w = P2(q => archQ(q, wx0, wx1, wy1, wy0)); g.fillStyle = '#141838'; g.fill(w); g.save(); g.clip(w); for (const F of st.window || []) { drawFig(g, F); } g.restore(); ink(g, w, 3);
  const fr = P2(q => { archQ(q, wx0 - 13, wx1 + 13, wy1, wy0 - 13); archQ(q, wx0, wx1, wy1, wy0); }); leaf(g, fr, [wx0 - 14, wy0 - 16, wx1 - wx0 + 28, wy1 - wy0 + 18], { lw: 2, rimW: 3, rule: 'evenodd' }); gpush((wx0 + wx1) / 2, wy0 - 8, 70, 1);
  const sl = P2(q => q.rect(wx0 - 24, wy1 - 4, wx1 - wx0 + 48, 20)); paint(g, sl, '#e3cab9', '#a8745e', 4); ink(g, sl, 2.2);
  if (st.cord !== 0) drawCord(g, wx0 + 34, wy1 + 4, st.cordLen || 470, t, st.cord ?? 1);
  if (st.flax) { for (const F of st.spies) drawFig(g, F); for (const [dx, s, a] of [[44, 1, -.1], [86, 1.06, .05], [128, .98, -.06], [168, 1.04, .1], [206, .96, 0]]) drawFlax(g, x0 + dx, roof - 24, s, a); if (st.rahabRoof) drawFig(g, st.rahabRoof); }
}
function drawGuards(g, st) {
  for (const G_ of WD.guards) { if (!vis(G_.x - 60, G_.top - 160, G_.x + 60, G_.top + 160)) continue; const k = st.duck || 0; if (k >= 1) continue;
    const d = st.look ? (st.look > G_.x ? 1 : -1) : (G_.i % 3 ? -1 : 1);
    drawFig(g, { x: G_.x, y: G_.top + 118 + 200 * k + 2 * Math.sin(st.t * 1.6 + G_.i), dir: d, s: .98, tun: G_.i % 2 ? ['#6c5d92', '#453a66', LILAC_L] : ['#4a6a74', '#2c444c', AZUR_L], hair: '#2a1a10', beard: '#2a1a10', armF: [.5, .5], armB: [-.1, .4], after: null, tilt: .1, brow: k > 0 || st.afraid ? 'fear' : 'angry', wide: !!st.afraid, mouth: st.afraid ? .3 : 0, frown: true });
    const hx = G_.x + 4 * d, hy = G_.top + 118 + 200 * k + 2 * Math.sin(st.t * 1.6 + G_.i) - 204, hm = P2(q => { q.moveTo(hx - 23, hy - 2); q.bezierCurveTo(hx - 24, hy - 30, hx - 8, hy - 34, hx, hy - 56); q.bezierCurveTo(hx + 8, hy - 34, hx + 24, hy - 30, hx + 23, hy - 2); q.closePath(); }); paint(g, hm, ASH, ASH_D, 5); ink(g, hm, 2);
    if (G_.i % 2 === 0) { g.save(); g.translate(G_.x - d * 26, G_.top + 118 + 200 * k); drawSpearShaft(g, [0, -120], { spearLen: 170 }); g.restore(); } }
}
function puff(g, x, y, r, sd) { const n = 9, p = P2(q => { for (let k = 0; k <= n * 6; k++) { const a = k / (n * 6) * TAU, rr = r * (.86 + .16 * Math.abs(Math.sin(a * n / 2 + sd))); const X = x + Math.cos(a) * rr * 1.15, Y = y + Math.sin(a) * rr * .86; k ? q.lineTo(X, Y) : q.moveTo(X, Y); } q.closePath(); }); g.fillStyle = ['#e9ddd8', '#dccdd2', '#f0e6da'][sd % 3 | 0]; g.fill(p); rimShade(g, p, 'rgba(140,108,130,.6)', r * .14); ink(g, p, 2.2); maskErase(g, p);
  g.strokeStyle = 'rgba(130,98,120,.6)'; g.lineWidth = 2.6; g.beginPath(); g.arc(x - r * .2, y + r * .05, r * .34, Math.PI * .1, Math.PI * 1.3); g.stroke(); g.beginPath(); g.arc(x + r * .36, y + r * .16, r * .24, Math.PI * .1, Math.PI * 1.2); g.stroke(); }
function drawDust(g, st) { const F = st.fall; if (!F) return; const s = st.t - F.T0; if (s < 0 || s > 6) return;
  for (let i = 0; i < 30; i++) { const x = WX0 - 60 + (WX1 - WX0 + 120) * ((i * 7) % 30 + h2(i, 3)) / 30, d = .42 * Math.abs(x - GX) / 1400 + .25 + .4 * h2(i, 4), u = s - d; if (u <= 0) continue; const R = (110 + 150 * h2(i, 5)) * eo(u / 1.1) * (1 - ss(seg(u, 1.5 + h2(i, 6), 3.4 + h2(i, 6)))); if (R < 4) continue; if (x > RAH.x0 - 60 && x < RAH.x1 + 60 && h2(i, 8) < .6) continue;
    puff(g, x + (x - GX) * .06 * u, WB + 20 - 120 * h2(i, 7) * eo(u / 1.6) - R * .3, R, i); } }

// ---------------------------------------------------------------- horns, priests, the ark
const lik = (tx, ty) => { tx -= 6; ty += 168; const d = clamp(Math.hypot(tx, ty), 14, 87.4), phi = Math.atan2(tx, ty), al = Math.acos(clamp((46 * 46 + d * d - 42 * 42) / (92 * d), -1, 1)), a1 = phi - al, e = [Math.sin(a1) * 46, Math.cos(a1) * 46], q = [Math.sin(phi) * d, Math.cos(phi) * d]; return [a1, Math.atan2(q[0] - e[0], q[1] - e[1]) - a1]; };   // an arm that reaches a local point
const HBLOW = [[17, -196], [44, -188], [76, -202], [104, -250]], HCARRY = [[26, -132], [50, -116], [80, -124], [102, -166]];
const hornPts = k => HBLOW.map((p, i) => [lerp(HCARRY[i][0], p[0], k), lerp(HCARRY[i][1], p[1], k)]);
function hornShape(g, P, s = 1) {   // a ram's horn: ridged, gold at the mouthpiece and at the bell
  const C = catmull(P, 8), n = C.length, W_ = C.map((_, i) => lerp(6, 34, Math.pow(i / (n - 1), 1.5)) * s), p = tubePath(C, W_, true, false);
  paint(g, p, '#d8b98e', '#8a6238', 5 * s); g.save(); g.clip(p); g.strokeStyle = 'rgba(96,60,30,.75)'; g.lineWidth = 2.2 * s; const L = arclen(C); for (let i = 4; i < n - 3; i += 2) { const a = Math.atan2(C[i + 1][1] - C[i - 1][1], C[i + 1][0] - C[i - 1][0]), w = W_[i] * .6; g.beginPath(); g.moveTo(C[i][0] - Math.sin(a) * w, C[i][1] + Math.cos(a) * w); g.quadraticCurveTo(C[i][0] + Math.cos(a) * 5 * s, C[i][1] + Math.sin(a) * 5 * s, C[i][0] + Math.sin(a) * w, C[i][1] - Math.cos(a) * w); g.stroke(); } g.restore(); ink(g, p, 2);
  const band = (i0, i1) => { const b = tubePath(C.slice(i0, i1), W_.slice(i0, i1).map(w => w + 4 * s), false, false); leaf(g, b, [P[0][0] - 60 * s, P[3][1] - 60 * s, 260 * s, 260 * s], { lw: 1.6, rimW: 2, scale: .3 * s }); const q = C[(i0 + i1) >> 1]; pearls(g, q[0], q[1], 0, 1, 2.2 * s); };
  band(0, 4); band(Math.round(n * .56), Math.round(n * .56) + 4); band(n - 5, n);
  const e = C[n - 1], a = Math.atan2(e[1] - C[n - 2][1], e[0] - C[n - 2][0]), m = P2(q => q.ellipse(e[0], e[1], 7 * s, 19 * s, a, 0, TAU)); g.fillStyle = '#4a2a18'; g.fill(m); ink(g, m, 1.8);
}
function turban(g, r, o = {}) { g.save(); g.transform(r.M.a, r.M.b, r.M.c, r.M.d, r.M.e, r.M.f); const p = P2(q => { q.moveTo(-20, -206); q.bezierCurveTo(-30, -236, -14, -250, 6, -249); q.bezierCurveTo(30, -248, 34, -226, 25, -211); q.quadraticCurveTo(2, -223, -20, -206); q.closePath(); }); paint(g, p, '#f4ecdc', '#bfa98a', 5); ink(g, p, 2.2); g.strokeStyle = '#bfa98a'; g.lineWidth = 2.2; for (const k of [0, 1, 2]) { g.beginPath(); g.moveTo(-20 + k * 6, -212 - k * 10); g.quadraticCurveTo(4, -232 - k * 6, 24 - k * 3, -216 - k * 10); g.stroke(); } g.restore(); }
function priest(o) {   // o: {x, y, dir, s, rot, step, bob, k (0 carry, 1 blow), horn}
  const k = o.k || 0, P = hornPts(k), F = { dir: 1, s: 1.04, tun: LINEN, long: true, hem: -24, hair: '#4a2a16', beard: o.i % 3 === 1 ? '#a9a39a' : o.i % 2 ? '#3a2416' : '#6a3c1c', cloak: o.horn === false ? null : COLS[[0, 1, 2, 5][(o.i || 0) % 4]], ...o };
  if (o.horn !== false) { F.armF = lik(P[1][0] + 10, P[1][1] + 2); F.armB = lik(P[1][0] - 8, P[1][1] + 4); F.mouth = 0; F.tilt = -.12 * k; }
  F.after = (g, r) => { turban(g, r); if (o.horn !== false) { g.save(); g.transform(r.M.a, r.M.b, r.M.c, r.M.d, r.M.e, r.M.f); hornShape(g, P); for (const dx of [10, -6]) { const h = P2(q => q.arc(P[1][0] + dx, P[1][1] + 5, 7.5, 0, TAU)); g.fillStyle = SKIN; g.fill(h); ink(g, h, 1.8); } g.restore(); const q = new DOMPoint(P[3][0], P[3][1]).matrixTransform(r.M); gpush(q.x, q.y, 44 * (o.s || 1), .8); } };
  return F;
}
function bell(F) { const s = F.s || 1, a = F.rot || 0, x = F.dir * s * 104, y = -250 * s; return [F.x + x * Math.cos(a) - y * Math.sin(a), F.y + x * Math.sin(a) + y * Math.cos(a)]; }
function drawCherub(g, d) {   // a small gold angel kneeling at one end of the lid (d = -1 left, 1 right), facing the other, wings spread over the ark
  const o = { lw: 2, rimW: 2, scale: .35, dim: .25 }, bx = [-110, -130, 220, 132];
  const w2 = P2(q => { q.moveTo(d * 60, -60); q.bezierCurveTo(d * 88, -72, d * 102, -44, d * 100, -6); q.bezierCurveTo(d * 92, -20, d * 80, -26, d * 70, -30); q.closePath(); }); leaf(g, w2, bx, o);
  const b = P2(q => { q.moveTo(d * 84, 0); q.bezierCurveTo(d * 90, -24, d * 78, -52, d * 64, -58); q.lineTo(d * 50, -56); q.bezierCurveTo(d * 46, -40, d * 38, -26, d * 28, -22); q.lineTo(d * 26, 0); q.closePath(); }); leaf(g, b, bx, o);
  g.strokeStyle = 'rgba(92,48,4,.8)'; g.lineWidth = 2; for (const k of [0, 1, 2]) { g.beginPath(); g.moveTo(d * (72 - k * 8), -44 + k * 6); g.quadraticCurveTo(d * (74 - k * 12), -20, d * (74 - k * 16), -3); g.stroke(); }
  const w = P2(q => { q.moveTo(d * 70, -42); q.bezierCurveTo(d * 84, -84, d * 62, -122, d * 4, -116); for (let k = 0; k < 4; k++) { const x0 = 4 + k * 13, x1 = 17 + k * 13; q.quadraticCurveTo(d * (x0 + 3), -100 + k * 8, d * x1, -100 + k * 9); } q.quadraticCurveTo(d * 60, -58, d * 70, -42); q.closePath(); }); leaf(g, w, bx, { ...o, dim: .05 });
  for (let k = 0; k < 4; k++) { g.beginPath(); g.moveTo(d * (66 - k * 3), -56 - k * 6); g.quadraticCurveTo(d * (58 - k * 6), -84 - k * 6, d * (17 + k * 11), -108 + k * 4); g.stroke(); }
  const h = P2(q => q.arc(d * 50, -70, 13, 0, TAU)); leaf(g, h, bx, { ...o, dim: .15 }); g.fillStyle = INK; g.beginPath(); g.arc(d * 44, -71, 1.9, 0, TAU); g.fill();
  const ar = tubePath([[d * 56, -46], [d * 38, -42], [d * 26, -56]], [9, 8, 6]); leaf(g, ar, bx, o);
}
function drawArkBox(g) {   // the ark of the covenant; origin: the middle of the poles
  const bx = P2(q => q.rect(-92, -104, 184, 104)); leaf(g, bx, [-92, -104, 184, 104], { lw: 2.4, rimW: 5, scale: .5, dim: .15 });
  g.save(); g.clip(bx); g.fillStyle = 'rgba(100,54,6,.62)'; for (let x = -76; x <= 76; x += 38) for (let a = 0; a < 8; a++) { g.beginPath(); g.arc(x + Math.cos(a * TAU / 8) * 12, -50 + Math.sin(a * TAU / 8) * 12, 2.2, 0, TAU); g.fill(); } g.restore();
  for (const y of [-92, -12]) { const s = P2(q => q.rect(-92, y - 7, 184, 14)); paint(g, s, VERM, VERM_D, 3); ink(g, s, 1.6); pearlLine(g, [[-86, y], [86, y]], 12, 2.4, .95); }
  const lid = P2(q => { q.moveTo(-104, -104); q.lineTo(-98, -120); q.lineTo(98, -120); q.lineTo(104, -104); q.closePath(); }); leaf(g, lid, [-104, -120, 208, 18], { lw: 2.2, rimW: 3, scale: .5 });
  g.save(); g.translate(0, -120); drawCherub(g, -1); drawCherub(g, 1); g.restore();
  gpush(-26, -232, 60, 1.1); gpush(26, -232, 60, 1.1); gpush(0, -60, 110, 1);
}
function drawArk(g, A, t) {   // A: {x, y, rot, s, ph, dir}: carried on poles by four priests
  g.save(); g.translate(A.x, A.y); if (A.rot) g.rotate(A.rot); g.scale((A.dir || 1) * (A.s || 1), A.s || 1); const old = GPM; GPM = new DOMMatrix().translate(A.x, A.y).rotate((A.rot || 0) * 180 / Math.PI).scale((A.dir || 1) * (A.s || 1), A.s || 1);
  const ph = A.ph || 0, mv = A.mv ?? 1, lift = A.lift ?? 1, by = -176 * lift - 20 * (1 - lift) - Math.abs(Math.cos(ph)) * 2.5 * mv, H = (x, dy, i, o) => drawFigA(g, priest({ i, x, y: dy, dir: 1, horn: false, kneel: 1 - lift, step: mv * Math.sin(ph + o), bob: -Math.abs(Math.cos(ph + o)) * 2.5 * mv, armF: lift > .5 ? [1.2, 1.5] : [.9, .2], armB: lift > .5 ? [-.2, .4] : [.6, .2] }));
  H(-176, -16, 0, .4); H(150, -16, 1, 1.1);
  for (const dy of [-8, 8]) { const pl = P2(q => q.rect(-262, by + dy - 5, 524, 10)); if (dy > 0) { g.save(); g.translate(0, by); const o2 = GPM; GPM = GPM.translate(0, by); drawArkBox(g); GPM = o2; g.restore(); } leafCord(g, P2(q => { q.moveTo(-262, by + dy); q.lineTo(262, by + dy); }), 10, { ink: 2.4 }); }
  H(-150, 20, 2, 0); H(176, 20, 3, .8);
  leafCord(g, P2(q => { q.moveTo(-262, by + 8); q.lineTo(-128, by + 8); q.moveTo(128, by + 8); q.lineTo(262, by + 8); }), 10, { ink: 2.4 });
  for (const x of [-146, 180]) { const h = P2(q => q.arc(x, by + 10, 8, 0, TAU)); g.fillStyle = SKIN; if (lift > .5) { g.fill(h); ink(g, h, 1.8); } }
  g.restore(); GPM = old;
}
function drawFigA(g, F) { const r = drawFig(g, F); if (F.after) F.after(g, r); return r; }
function drawSound(g, x, y, a, k, o = {}) {   // the voice of a horn, or of a people: arcs of gold leaf going out
  const n = o.n || 3, R0 = o.r0 || 30, R1 = o.r1 || 260, sp = o.sp || .5, w = o.w || 8, u = (k * (o.rate || 1) % 1 + 1) % 1, gap = o.gap || (R1 - R0) * .13, en = Math.min(1, Math.sin(Math.PI * clamp(u * .94 + .03)) * 1.7);
  for (let i = 0; i < n; i++) { const r = lerp(R0, R1, u) + (i - (n - 1)) * gap; if (r < R0 * .7) continue; const ww = w * en * (1 - .22 * (n - 1 - i)), s_ = sp * (1 - .16 * (n - 1 - i)); if (ww < .8) continue;
    const A_ = Array.from({ length: 13 }, (_, j) => a - s_ + 2 * s_ * j / 12), p = tubePath(A_.map(q => [x + Math.cos(q) * r, y + Math.sin(q) * r]), A_.map((_, j) => ww * (.55 + .45 * Math.sin(Math.PI * j / 12)))); leaf(g, p, [x + Math.min(0, Math.cos(a)) * r - 20, y - r * 1.02, r * 1.2, r * 2.04], { lw: 1.8, rimW: 2, dim: .1 }); if (i === n - 1) gpush(x + Math.cos(a) * r, y + Math.sin(a) * r, o.star || 50, .9); }
}
// ---------------------------------------------------------------- the city in the hollow of a hand
function drawHandCity(g, H, t) {
  const { x, y, k } = H; g.save(); g.translate(x, y);
  const sl = P2(q => { q.moveTo(-900, 420); q.lineTo(-640, 560); q.lineTo(-236, 196); q.lineTo(-322, 40); q.closePath(); }); 
  const ck = P2(q => { q.moveTo(-1000, 300); q.lineTo(-420, 60); q.quadraticCurveTo(-330, 190, -380, 420); q.lineTo(-560, 900); q.lineTo(-1100, 900); q.closePath(); }); paint(g, ck, ULTRA, ULTRA_D, 16); ink(g, ck, 3); pearlLine(g, [[-412, 80], [-360, 210], [-396, 420], [-560, 880]], 26, 4, .9);
  paint(g, sl, VERM, VERM_D, 14); ink(g, sl, 3);
  const palm = P2(q => { q.moveTo(-300, 66); q.bezierCurveTo(-210, 10, -120, 24, -40, 30); q.bezierCurveTo(90, 44, 220, 26, 356, -44); q.bezierCurveTo(392, -58, 408, -24, 380, 0); q.bezierCurveTo(300, 66, 220, 104, 160, 122); q.bezierCurveTo(60, 176, -90, 206, -220, 186); q.closePath(); }); paint(g, palm, SKIN, SKIN_D, 14); ink(g, palm, 3.2);
  g.strokeStyle = SKIN_D; g.lineWidth = 5; g.lineCap = 'round'; for (const [a, b, c, d] of [[150, 64, 340, 4], [130, 90, 300, 50], [110, 116, 240, 92]]) { g.beginPath(); g.moveTo(a, b); g.quadraticCurveTo((a + c) / 2, b, c, d); g.stroke(); }
  // the little city, all of it
  g.save(); g.translate(40, 34); const kk = eo(clamp(k)); g.scale(kk, kk);
  for (const [dx, h, c, dm] of [[-96, 190, 0, 0], [-52, 250, 1, 1], [-2, 320, 2, 0], [48, 240, 3, 1], [94, 200, 0, 0]]) { g.save(); g.translate(dx, 0); tower(g, 0, 0, 46, h, c % 2 ? '#e6d6cc' : '#efe0d6', '#b7a196', CROOF[c][0], CROOF[c][1], { dome: dm, fin: 1, win: 2 }); g.restore(); }
  const wl = P2(q => { q.moveTo(-140, 6); q.lineTo(-140, -96); for (let i = 0; i < 10; i++) { const a = -140 + i * 28; q.lineTo(a, -112); q.lineTo(a + 15, -112); q.lineTo(a + 15, -94); q.lineTo(a + 28, -94); } q.lineTo(140, 6); q.quadraticCurveTo(0, 20, -140, 6); q.closePath(); }); paint(g, wl, '#ead6c4', '#b08f80', 7); g.save(); g.clip(wl); g.strokeStyle = 'rgba(140,96,80,.7)'; g.lineWidth = 2; for (let r = 0; r < 5; r++) { const yy = -10 - r * 18; g.beginPath(); g.moveTo(-140, yy); g.lineTo(140, yy); for (let xx = -140 + (r % 2) * 14; xx < 140; xx += 28) { g.moveTo(xx, yy); g.lineTo(xx, yy - 18); } g.stroke(); } g.restore(); ink(g, wl, 2.4);
  const gt = P2(q => archQ(q, -20, 20, 8, -62)); leaf(g, gt, [-20, -62, 40, 72], { lw: 2, rimW: 3, scale: .4 }); gpush(x + 40, y - 20, 60, 1);
  g.restore();
  const th = P2(q => { q.moveTo(-230, 70); q.bezierCurveTo(-190, 0, -150, -50, -112, -66); q.bezierCurveTo(-84, -72, -76, -44, -92, -22); q.bezierCurveTo(-112, 10, -110, 60, -150, 110); q.closePath(); }); paint(g, th, SKIN, SKIN_D, 10); ink(g, th, 3);
  const cf = P2(q => { q.moveTo(-340, 46); q.lineTo(-306, 22); q.lineTo(-212, 192); q.lineTo(-246, 218); q.closePath(); }); leaf(g, cf, [-340, 20, 130, 200], { lw: 2.4, rimW: 4, scale: .6 }); gpush(x - 280, y + 110, 80, 1);
  g.restore();
}

// ---------------------------------------------------------------- the same city from above: a map, a clock
const PR0 = 742, PRG = 37, ringR = i => PR0 + i * PRG, PA0 = Math.PI * .98;
function drawPlan(g, st) {
  const t = st.t, polar = (a, r) => [Math.cos(a) * r, Math.sin(a) * r];
  g.fillStyle = '#c9987c'; g.fillRect(-9000, -9000, 18000, 18000); const R = mulberry(77);
  g.strokeStyle = 'rgba(120,70,52,.5)'; g.lineWidth = 2.6; for (let i = 0; i < 420; i++) { const x = (R() - .5) * 5600, y = (R() - .5) * 6400; g.beginPath(); g.moveTo(x - 20, y); g.quadraticCurveTo(x, y - 7, x + 20, y); g.stroke(); }
  for (let i = 0; i < 170; i++) triad(g, (R() - .5) * 5600, (R() - .5) * 6400, 3.2, .6, R() * 9);
  // the field around the wall
  const fd = P2(q => { const n = 240; for (let k = 0; k <= n; k++) { const a = k / n * TAU, r = 1430 + 22 * Math.sin(a * 9) + 12 * Math.sin(a * 17 + 1); const p = polar(a, r); k ? q.lineTo(...p) : q.moveTo(...p); } q.closePath(); }); paint(g, fd, '#2c6a58', '#1b463a', 26); ink(g, fd, 3); pearls(g, 0, 0, 1392, 130, 4.2, .8);
  for (let i = 0; i < 90; i++) { const p = polar(R() * TAU, 700 + R() * 640); triad(g, p[0], p[1], 3, .3, R() * 9); }
  // palms and tents, standing outward
  for (let i = 0; i < 22; i++) { const a = i / 22 * TAU + .1; if (Math.abs(((a - PA0 + Math.PI * 3) % TAU) - Math.PI) < .5) continue; g.save(); g.rotate(a + Math.PI / 2); g.translate(0, -1500 - 60 * (i % 2)); drawPalm(g, 0, 0, 1.05 + .2 * (i % 3), t); g.restore(); }
  for (let i = 0; i < 16; i++) { const a = i / 16 * TAU + .3; if (Math.abs(((a - PA0 + Math.PI * 3) % TAU) - Math.PI) < .5) continue; g.save(); g.rotate(a + Math.PI / 2); g.translate(0, -2050 - 80 * (i % 2)); drawPalm(g, 0, 0, 1.35, t); g.restore(); }
  for (const [da, r, c] of [[-.34, 1620, 0], [-.11, 1560, 1], [.12, 1570, 2], [.35, 1630, 3], [-.2, 2010, 4], [.02, 1990, 5], [.23, 2020, 0]]) { const T_ = COLS[c]; g.save(); g.rotate(PA0 + da + Math.PI / 2); g.translate(0, -r); const o = GPM; GPM = new DOMMatrix().rotate((PA0 + da + Math.PI / 2) * 180 / Math.PI).translate(0, -r); drawTent(g, { x: 0, y: 0, w: 320, h: 260 }, T_[0], T_[1]); GPM = o; g.restore(); }
  // the rings of gold, one for every lap
  for (const L of st.rings || []) { if (L.p <= 0) continue; const r = ringR(L.i); leafCord(g, P2(q => q.arc(0, 0, r, PA0, PA0 + TAU * Math.min(L.p, .99999))), L.w || 15, { ink: 3.4 }); for (let k = 0; k < 10; k++) { const a = PA0 + (k + .5 * (L.i % 2)) / 10 * TAU; if (a < PA0 + TAU * L.p) gpush(...polar(a, r), 46, .62); } }
  // the wall
  const ringP = (a, b) => P2(q => { q.arc(0, 0, b, 0, TAU); q.moveTo(a, 0); q.arc(0, 0, a, 0, TAU, true); });
  const inside = P2(q => q.arc(0, 0, 606, 0, TAU)); paint(g, inside, '#b9879a', '#7d5068', 16);
  for (let i = 0; i < 22; i++) { const a = i / 22 * TAU, c = CROOF[(i * 3) % 4]; g.save(); g.rotate(a + Math.PI / 2); const o = GPM; GPM = new DOMMatrix().rotate((a + Math.PI / 2) * 180 / Math.PI); tower(g, 0, -396, 88, 96 + 26 * (i % 3), i % 2 ? '#e6d6cc' : '#efe0d6', '#b7a196', c[0], c[1], { dome: i % 2, win: 1, fin: i % 4 === 0 }); GPM = o; g.restore(); }
  const st2 = P2(q => q.arc(0, 0, 372, 0, TAU)); paint(g, st2, '#e0bfa2', '#b98a6e', 12); ink(g, st2, 2.4);
  for (let i = 0; i < 12; i++) { const a = i / 12 * TAU + .2, c = CROOF[(i + 1) % 4]; g.save(); g.rotate(a + Math.PI / 2); const o = GPM; GPM = new DOMMatrix().rotate((a + Math.PI / 2) * 180 / Math.PI); tower(g, 0, -196, 78, 84 + 20 * (i % 2), i % 2 ? '#efe0d6' : '#e6d6cc', '#b7a196', c[0], c[1], { dome: i % 3 === 0, win: 1, fin: 0 }); GPM = o; g.restore(); }
  const pl = P2(q => q.arc(0, 0, 168, 0, TAU)); paint(g, pl, '#e6d0b8', '#b98a6e', 10); ink(g, pl, 2.4);
  for (const [dx, h, c] of [[-70, 130, 0], [70, 130, 2], [0, 190, 1]]) tower(g, dx, 92, 74, h, '#efe0d6', '#b7a196', CROOF[c][0], CROOF[c][1], { dome: c === 1, win: 2, fin: 1 });
  const sh = st.shakeP || 0; g.save(); if (sh) g.translate(5 * sh * Math.sin(t * 61), 5 * sh * Math.sin(t * 73));
  const N = 64; for (let i = 0; i < N; i++) { const a0 = i / N * TAU, a1 = (i + .5) / N * TAU, m = P2(q => { q.arc(0, 0, 694, a0, a1); q.arc(0, 0, 668, a1, a0, true); q.closePath(); }); g.fillStyle = '#efe0d2'; g.fill(m); ink(g, m, 2); }
  const wl = ringP(606, 670); paint(g, wl, '#ead6c4', null); g.save(); g.clip(wl, 'evenodd'); g.strokeStyle = 'rgba(140,96,80,.8)'; g.lineWidth = 3; g.beginPath(); g.arc(0, 0, 638, 0, TAU); for (let i = 0; i < 96; i++) { const a = i / 96 * TAU; g.moveTo(...polar(a, 606)); g.lineTo(...polar(a, 638)); g.moveTo(...polar(a + .0327, 638)); g.lineTo(...polar(a + .0327, 670)); } g.stroke(); g.restore(); ink(g, wl, 2.6); pearls(g, 0, 0, 655, 110, 3, .8);
  for (let i = 0; i < 12; i++) { const a = i / 12 * TAU + .13; g.save(); g.rotate(a + Math.PI / 2); const tw = P2(q => { q.moveTo(-44, -596); q.lineTo(-44, -716); q.lineTo(-24, -716); q.lineTo(-24, -700); q.lineTo(-10, -700); q.lineTo(-10, -716); q.lineTo(10, -716); q.lineTo(10, -700); q.lineTo(24, -700); q.lineTo(24, -716); q.lineTo(44, -716); q.lineTo(44, -596); q.closePath(); }); paint(g, tw, '#dccbe0', '#9a86aa', 8); ink(g, tw, 2.6); const wd = P2(q => archQ(q, -10, 10, -630, -672)); g.fillStyle = ULTRA_D; g.fill(wd); ink(g, wd, 1.8); g.restore(); }
  { g.save(); g.rotate(PA0 + Math.PI / 2); const gt = P2(q => archQ(q, -52, 52, -600, -700)); paint(g, gt, WOOD, WOOD_D, 8); ink(g, gt, 3); for (const y of [-624, -656]) pearlLine(g, [[-44, y], [44, y]], 15, 3, .9); g.restore(); }
  g.restore();
  for (const F of st.pfigs || []) F.ark ? drawArk(g, F, t) : drawFigA(g, F);
}

// ---------------------------------------------------------------- the procession: armed men, seven priests with seven horns, the ark, the rear guard
const PROC = (() => { const a = [{ k: 'jos', d: 0, row: .5 }]; for (let i = 0; i < 8; i++) a.push({ k: 'sol', i, d: 170 + (i >> 1) * 150 + (i % 2) * 52, row: i % 2 }); for (let i = 0; i < 7; i++) a.push({ k: 'pri', i, d: 850 + i * 152, row: .5 }); a.push({ k: 'ark', d: 2190, row: .5 }); for (let i = 0; i < 12; i++) a.push({ k: 'sol', i: i + 8, d: 2580 + (i >> 1) * 150 + (i % 2) * 52, row: i % 2 }); return a; })();
function soldier(i, o) { const w = i % 3; return { tun: COLS[(i * 5 + 1) % 6], hair: HAIR[(i * 2) % 5], beard: i % 4 ? HAIR[(i * 2) % 5] : null, s: 1 + .05 * h2(i, 5), armF: [.55, .75], armB: [-.2, .4], shield: w !== 1 ? (i % 2 ? [VERDI, VERDI_D] : [LAPIS, LAPIS_D]) : null, spear: w === 1 ? 'front' : w === 2 ? 'back' : null, spearLen: 190, ...o }; }
function march(head, o = {}) {   // the procession in profile; head = x of Joshua
  const out = [], dir = o.dir || 1; for (const P of PROC) { if (P.k === 'jos' && o.noJos) continue; const x = head - dir * P.d, y = GY + 4 + P.row * 46, ph = x / 24 + P.d, st = { x, y, dir, step: (o.mv ?? 1) * Math.sin(ph), bob: -(o.mv ?? 1) * Math.abs(Math.cos(ph)) * 2.5 };
    if (P.k === 'jos') out.push({ ...JOS, ...st, armF: [.4 + .2 * Math.sin(ph), .4], armB: [-.2 - .2 * Math.sin(ph), .3], ...(o.jos || {}) }); else if (P.k === 'sol') out.push(soldier(P.i, st)); else if (P.k === 'pri') out.push(priest({ ...st, i: P.i, k: o.blow ?? 1 })); else out.push({ ark: 1, ...st, ph: x / 24, mv: o.mv ?? 1 }); }
  return out;
}
function planMarch(aHead, r, o = {}) { const s = o.s || .62, out = []; for (const P of PROC) { const a = aHead - P.d * s * .92 / r, rr = r + 10 + (P.row - .5) * -16, ph = (aHead * r - P.d * s) / (24 * s), q = { x: Math.cos(a) * rr, y: Math.sin(a) * rr, rot: a + Math.PI / 2, dir: 1, s, step: Math.sin(ph), bob: 0 }; if (P.k === 'jos') out.push({ ...JOS, ...q, s: s * 1.1, armF: [.5, .4], armB: [-.3, .3] }); else if (P.k === 'sol') out.push(soldier(P.i, { ...q })); else if (P.k === 'pri') out.push(priest({ ...q, i: P.i, k: 1 })); else out.push({ ark: 1, ...q, ph, mv: 1 }); } return out; }

// ---------------------------------------------------------------- the world at time t
function drawWorld(g, st) {
  DIM = st.dim; GP = []; GPM = null; const t = st.t, I = g.getTransform().inverse(), c = [[0, 0], [W, 0], [0, H], [W, H]].map(p => new DOMPoint(p[0], p[1]).matrixTransform(I)); VR = [Math.min(...c.map(p => p.x)), Math.min(...c.map(p => p.y)), Math.max(...c.map(p => p.x)), Math.max(...c.map(p => p.y))];
  if (st.plan) { drawPlan(g, st); return; }
  drawSky(g); drawStars(g);
  if (st.hand) { drawHandCity(g, st.hand, t); return; }
  if (st.sun) drawSun(g, st.sun.x, st.sun.y, 120, t); if (st.moon) drawMoon(g, st.moon.x, st.moon.y, 96);
  for (const k of WD.clouds) drawCloud(g, k); for (const S of WD.far) drawSpire(g, S); for (const S of WD.back) drawSpire(g, S);
  if (st.heaven) drawHeaven(g, st.heaven, t);
  drawLand(g); drawTufts(g);
  for (const [x, y, s] of [[2560, 1990, 1.5], [2760, 2050, 1.15], [6420, 2020, 1.5], [6640, 2060, 1.2], [6900, 1990, 1.6], [-560, 2000, 1.4], [1440, 1900, 1.1]]) if (vis(x - 250, y - 560, x + 300, y)) drawPalm(g, x, y, s, t);
  WD.tents.forEach(([x, y, w, h, c]) => { if (vis(x - w, y - h - 60, x + w, y)) drawTent(g, { x, y, w, h }, COLS[c][0], COLS[c][1]); });
  drawCity(g); if (!(st.fall && t > st.fall.T0)) drawGuards(g, st);
  drawWall(g, st); drawDust(g, st);
  for (const s of st.sound || []) drawSound(g, ...s);
  const figs = (st.figs || []).filter(F => vis(F.x - 400, F.y - 520, F.x + 400, F.y + 60)).sort((a, b) => a.y - b.y); for (const F of figs) F.ark ? drawArk(g, F, t) : drawFigA(g, F);
  for (const s of st.soundF || []) drawSound(g, ...s);
  for (const p of st.steps || []) { g.save(); puff(g, p[0], p[1], p[2], p[3] || 0); g.restore(); }
}
