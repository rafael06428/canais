'use strict';
// Jonas e o grande peixe (Jonas 1–3): one painted world in section, 7600 × 4200: the sky, the land, the surface of the sea and the deep.
// Far left: Nineveh on its terrace. Then the road, Joppa and its pier. Then the open sea down to its floor, with the great fish.

const WW = 7600, WH = 4200, HOR = 1520, SL = 1520, GY = 1520, FLOOR = 3640;
const GRD = [[-3000, 1240], [300, 1240], [1480, 1240], [1620, 1262], [1700, 1350], [1800, 1370], [1880, 1455], [2050, 1470], [2700, 1474], [2850, 1500], [3000, 1560], [3150, 1660], [3300, 1860], [3420, 2080], [3520, 2420],
  [3640, 2700], [3740, 3060], [3900, 3280], [4100, 3520], [4500, 3600], [5200, 3660], [6200, 3600], [7200, 3640], [WW + 3000, 3620]];
const GRDs = catmull(GRD, 3);
function gy(x) { for (let i = 1; i < GRDs.length; i++) if (x <= GRDs[i][0]) { const a = GRDs[i - 1], b = GRDs[i]; return lerp(a[1], b[1], (x - a[0]) / (b[0] - a[0] || 1)); } return FLOOR; }
const CALL = { x: 1990 }, PIER = { x0: 2740, x1: 3220, y: 1452 }, DOCK = 3960, STORMX = 5200, FALLX = STORMX + 700;
let WD = null;
function topAt(x) { return x < 1500 ? 1200 : 1500; }

function buildWorld() {
  const R = mulberry(41);
  const sky = skyBits(R, topAt, 44);
  const far = [], back = [], reef = [], land = [];
  cluster(far, R, 4300, SL + 20, 250, 210, 3, [PALE.lil, PALE.az, PALE.ro], { pale: true });
  cluster(far, R, 6350, SL + 20, 320, 240, 3, [PALE.az, PALE.ro], { pale: true, shift: 1 });
  cluster(far, R, 7500, SL + 20, 260, 220, 3, [PALE.ro, PALE.lil], { pale: true });
  cluster(back, R, 1760, 1480, 520, 260, 3, [MIDP.li, MIDP.az, MIDP.ro]); cluster(back, R, 2320, 1490, 330, 210, 3, [PALE.ro, PALE.lil], { pale: true });
  cluster(back, R, -260, 1260, 620, 300, 3, [MIDP.ro, MIDP.li]);
  cluster(reef, R, 4380, FLOOR + 10, 620, 300, 4, [MIDP.li, MIDP.ve, MIDP.ro]); cluster(reef, R, 7050, FLOOR + 30, 900, 360, 4, [MIDP.az, MIDP.li, MIDP.ro], { shift: 1 });
  cluster(reef, R, 6000, FLOOR + 10, 360, 220, 3, [MIDP.ro, MIDP.li]);
  const b9 = () => Array.from({ length: 9 }, () => .6 + R() * .7);
  const clouds = [{ x: 700, y: 420, w: 760, s: 1 }, { x: 2900, y: 360, w: 700, s: .9 }, { x: 4700, y: 560, w: 820, s: 1 }, { x: 6500, y: 380, w: 760, s: 1 }].map(c => ({ ...c, bumps: b9() }));
  const storm = []; for (let i = 0; i < 9; i++) storm.push({ x: 3300 + i * 560 + R() * 160, y: 420 + (i % 3) * 170 + R() * 60, w: 1100 + R() * 300, s: 1.5 + R() * .5, side: i < 4 ? -1 : 1, bumps: b9() });
  const rain = []; for (let i = 0; i < 1300; i++) rain.push([2600 + R() * 6200, R() * 3200, .6 + R() * .6]);
  const weeds = []; for (let i = 0; i < 46; i++) { const x = 3980 + R() * 3900; weeds.push({ x, h: 240 + R() * 620, ph: R() * 6, c: i % 3, w: 16 + R() * 12 }); }
  for (const [dx, h] of [[-330, 980], [-230, 1120], [-120, 900], [110, 880], [190, 1090], [300, 1010]]) weeds.push({ x: 6010 + dx, h, ph: dx, c: Math.abs(dx) % 3, w: 22 });
  const school = []; for (let i = 0; i < 46; i++) { const k = i % 4; school.push({ x: [4500, 6700, 5600, 7300][k] + (R() - .5) * 700, y: [2300, 2100, 3100, 2900][k] + (R() - .5) * 360, s: .7 + R() * .7, dir: k % 2 ? -1 : 1, ph: R() * 6, c: k }); }
  const bub = []; for (let i = 0; i < 90; i++) bub.push([3900 + R() * 3800, R(), 4 + R() * 9, .5 + R()]);
  const scales = []; for (let i = 0; i < 30; i++) scales.push([-620 + R() * 1120, -380 + R() * 560]);
  const tufts = []; for (let i = 0; i < 90; i++) { const x = -200 + R() * 3050; tufts.push([x, gy(x) + 10 + R() * 260, R(), R()]); }
  WD = { ...sky, far, back, reef, land, clouds, storm, rain, weeds, school, bub, scales, tufts,
    sailors: [
      { x: -330, dir: 1, s: .92, tun: [LILAC, LILAC_D, LILAC_L], long: true, hair: '#d8d2c6', beard: '#e2dccf' },           // the master of the ship
      { x: -205, dir: 1, s: .9, tun: [AZUR, AZUR_D, AZUR_L], hair: '#2a1a10', beard: '#2a1a10' },
      { x: 190, dir: -1, s: .9, tun: [VERDI, VERDI_D, '#9fd8c0'], hair: '#7a4518', beard: '#7a4518' },
      { x: 300, dir: -1, s: .92, tun: ['#c9a46a', '#8a6a3a', '#ead2a4'], hair: '#3a2416' },
    ] };
}
const JON = { legs: '#b02a1a', tun: [VERM, VERM_D, VERM_L], cloak: [ULTRA, ULTRA_D], long: true, hair: '#4a2a16', beard: '#4a2a16', s: 1 };
// place a figure by its middle (for falling, sinking, lying)
function byMid(F, cx, cy) { const s = F.s || 1, a = F.rot || 0; return { ...F, x: cx - 105 * s * Math.sin(a), y: cy + 105 * s * Math.cos(a) }; }

// ---------------------------------------------------------------- the sea in section
// st.sea = {K storm 0..1, calm: null | {x, R}}: the calm spreads from one point
function seaAmp(x, S) { let a = S.K; if (S.calm) a *= ss((Math.abs(x - S.calm.x) - S.calm.R) / 420); return a; }
function seaY(x, t, S) { const A = 74 * seaAmp(x, S); return SL + A * (.6 * Math.sin(x / 230 + t * 1.9) + .38 * Math.sin(x / 117 - t * 2.5)) + 6 * Math.sin(x / 70 + t * 2.0) + 3 * Math.sin(x / 23 - t * 3); }
function drawSea(g, st) {
  const t = st.t, S = st.sea, top = []; for (let x = 2500; x <= WW + 3000; x += 30) top.push([x, seaY(x, t, S)]);
  const p = polyPath(top.concat([[WW + 3000, 7000], [2500, 7000]]), true);
  g.fillStyle = AZUR; g.fill(p); maskErase(g, p);
  g.save(); g.clip(p);
  const gr = g.createLinearGradient(0, SL, 0, FLOOR); gr.addColorStop(0, 'rgba(61,127,166,0)'); gr.addColorStop(.22, 'rgba(38,84,150,.8)'); gr.addColorStop(.55, 'rgba(30,52,140,.96)'); gr.addColorStop(1, 'rgba(18,28,96,1)'); g.fillStyle = gr; g.fillRect(2000, SL - 200, WW + 2000, 6000);
  if (!g.__paint) { g.__paint = g.createPattern(PAINTC, 'repeat'); g.__paint.setTransform(new DOMMatrix().scale(1.1)); }
  g.globalAlpha = .34; g.fillStyle = g.__paint; g.fillRect(2000, SL - 300, WW + 2000, 6000); g.globalAlpha = 1;
  g.lineCap = 'round';
  for (let r = 0; r < 13; r++) { const y = SL + 60 + r * (58 + r * 5), sc = .9 + r * .07; g.strokeStyle = `rgba(255,252,238,${.72 * (1 - r / 14)})`; g.lineWidth = 2.4 * LWH; g.beginPath();
    for (let x = 2400 + ((r * 37 + t * 34 * (r % 2 ? 1 : -1)) % 130 + 130) % 130; x < WW + 1600; x += 130) { const yy = y + (seaY(x, t, S) - SL) * Math.max(0, 1 - r / 5); g.moveTo(x - 17 * sc * Math.cos(Math.PI * .1), yy - 17 * sc * Math.sin(Math.PI * .1)); g.arc(x, yy, 17 * sc, Math.PI * 1.1, Math.PI * 1.9); } g.stroke(); }
  for (let i = 0; i < 70; i++) { const x = 3500 + h2(i, 3) * 4600, y = SL + 700 + h2(i, 9) * 1800; triad(g, x, y, 2.4, .38, i); }
  g.restore();
  // curling crests where the sea is in storm
  for (let k = 0; k < 26; k++) { const x = 2950 + ((k * 250 + t * 90) % 6400), a = seaAmp(x, S); if (a < .12 || (S.hx && x > S.hx[0] && x < S.hx[1])) continue; const y = seaY(x, t, S), s = (34 + 26 * h2(k, 5)) * a;
    const c = P2(q => { q.moveTo(x - s * 2.6, y + s * .7); q.bezierCurveTo(x - s * 1.2, y - s * .2, x - s * .9, y - s * 1.7, x + s * .3, y - s * 1.8); q.bezierCurveTo(x + s * 1.4, y - s * 1.8, x + s * 1.6, y - s * .6, x + s * .8, y - s * .4); q.bezierCurveTo(x + s * 1.0, y - s * 1.1, x + s * .2, y - s * 1.2, x - s * .1, y - s * .6); q.bezierCurveTo(x - s * .2, y, x + s * .6, y + s * .5, x + s * 2.2, y + s * .8); q.closePath(); });
    g.fillStyle = AZUR_L; g.fill(c); rimShade(g, c, AZUR, 7); maskErase(g, c);
    ink(g, P2(q => { q.moveTo(x - s * 2.6, y + s * .7); q.bezierCurveTo(x - s * 1.2, y - s * .2, x - s * .9, y - s * 1.7, x + s * .3, y - s * 1.8); q.bezierCurveTo(x + s * 1.4, y - s * 1.8, x + s * 1.6, y - s * .6, x + s * .8, y - s * .4); q.bezierCurveTo(x + s * 1.0, y - s * 1.1, x + s * .2, y - s * 1.2, x - s * .1, y - s * .6); q.bezierCurveTo(x - s * .2, y, x + s * .6, y + s * .5, x + s * 2.2, y + s * .8); }), 2.4);
    g.fillStyle = 'rgba(255,252,238,.95)'; for (let j = 0; j < 6; j++) { const u = j / 5; g.beginPath(); g.arc(x - s * .7 + u * s * 1.9, y - s * (1.75 + .35 * Math.sin(u * 3 + t * 5 + k)), (3.4 + 2 * Math.sin(j * 2 + t * 6)) * LWH, 0, TAU); g.fill(); } }
  ink(g, polyPath(top), 2.8);
  g.fillStyle = 'rgba(255,252,238,.92)'; for (let i = 0; i < top.length; i += 2) { const [x, y] = top[i]; if (x < 2700) continue; g.beginPath(); g.arc(x, y + 5, (3.6 + 2 * Math.sin(x * .05 + t * 4)) * LWH, 0, TAU); g.fill(); }
  if (S.calm && S.calm.R > 30) { const a = Math.max(2900, S.calm.x - S.calm.R), b = Math.min(WW + 1500, S.calm.x + S.calm.R), q = []; for (let x = a; x <= b; x += 30) q.push([x, seaY(x, t, S) + 3]); if (q.length > 2) { leafCord(g, polyPath(q), 8, { ink: 2 }); for (let x = a; x < b; x += 300) gpush(x, SL, 90, .9); } }
}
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
  for (const [x, u, r, v] of WD.bub) { const y = FLOOR - ((u * 2000 + t * 130 * v) % 1900), xx = x + 12 * Math.sin(t * 2 + u * 9); g.beginPath(); g.arc(xx, y, r, 0, TAU); g.fill(); g.stroke(); } }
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

// ---------------------------------------------------------------- land, Nineveh, Joppa, the pier
function drawGround(g) {
  const land = polyPath(GRDs.concat([[WW + 3000, 8000], [-3000, 8000]]), true);
  paint(g, land, '#c9987c', '#9c6c58', 24);
  g.save(); g.clip(land); const R = mulberry(9);
  for (const [off, col, k] of [[430, '#bd8a74', 1], [800, '#ab786c', 2], [1230, '#966a78', 3], [1800, '#7d5c7c', 4]]) { const q = []; for (let x = -2900; x <= WW + 2900; x += 60) q.push([x, gy(x) + off + 46 * Math.sin(x / 310 + k * 2) + 20 * Math.sin(x / 97 + k)]); const b = polyPath(q.concat([[WW + 3000, 9000], [-3000, 9000]]), true); g.fillStyle = col; g.fill(b); g.strokeStyle = 'rgba(88,46,44,.7)'; g.lineWidth = 2.4 * LWK; g.stroke(polyPath(q)); hiLine(g, q.map(a => [a[0], a[1] + 12]), 2, .28); }   // the layers of the earth, cut open
  for (let i = 0; i < 70; i++) { const x = -2400 + h2(i, 31) * 10200, y = gy(x) + 520 + h2(i, 32) * 1900, w = 26 + 40 * h2(i, 33), p = P2(q => q.ellipse(x, y, w, w * .55, h2(i, 34) - .5, 0, TAU)); paint(g, p, ['#d4a892', '#b9a2c4', '#8fb0a8'][i % 3], 'rgba(90,60,70,.6)', 6); ink(g, p, 2); }
  const wet = GRDs.filter(q => q[0] > 2880 && q[0] < WW + 2000), band = polyPath(wet.concat(wet.slice().reverse().map(q => { const o = Math.min(150, (q[0] - 2860) * .42); return [q[0] - o, q[1] + o]; })), true); g.fillStyle = 'rgba(92,66,112,.55)'; g.fill(band);   // the wet rock under the sea
  g.strokeStyle = 'rgba(120,70,52,.55)'; g.lineWidth = 2.4;
  for (let i = 0; i < 260; i++) { const x = -800 + R() * 8800, y = gy(x) + 40 + R() * 900; g.beginPath(); g.moveTo(x - 18, y); g.quadraticCurveTo(x, y - 6, x + 18, y); g.stroke(); }
  for (let i = 0; i < 130; i++) { const x = -800 + R() * 8800; triad(g, x, gy(x) + 40 + R() * 500, 2.4, .6, R() * 9); }
  g.restore(); ink(g, land, 2.8);
  hiLine(g, GRDs.filter(q => q[0] < 3000).map(q => [q[0], q[1] + 9]), 2.4, .6);
  for (const [x, y, a, b] of WD.tufts) { const h = 14 + a * 16, p = P2(q => { q.moveTo(x - 12, y); q.quadraticCurveTo(x - 10, y - h * .6, x - 14, y - h); q.quadraticCurveTo(x - 2, y - h * .5, x, y - h * 1.2); q.quadraticCurveTo(x + 4, y - h * .5, x + 14, y - h * .9); q.quadraticCurveTo(x + 8, y - h * .4, x + 12, y); q.closePath(); }); g.fillStyle = VERDI; g.fill(p); ink(g, p, 1.4); if (b > .6) triad(g, x, y - h - 4, 2.2, .9, a * 6); }
}
const archQ = (q, x0, x1, yb, yt) => { const m = (x0 + x1) / 2, w = x1 - x0; q.moveTo(x0, yb); q.lineTo(x0, yt + w * .5); q.quadraticCurveTo(x0, yt + w * .05, m, yt); q.quadraticCurveTo(x1, yt + w * .05, x1, yt + w * .5); q.lineTo(x1, yb); q.closePath(); };
function tower(g, x, by, w, h, col, colD, roof, roofD, o = {}) {
  const tw = P2(q => q.rect(x - w / 2, by - h, w, h)); paint(g, tw, col, colD, 7); ink(g, tw, 2.2); hiLine(g, [[x - w / 2 + 7, by - 8], [x - w / 2 + 7, by - h + 8]], 2, .7);
  const rf = P2(q => { if (o.dome) { q.moveTo(x - w / 2 - 6, by - h); q.bezierCurveTo(x - w / 2 - 12, by - h - w * .7, x - 8, by - h - w * .8, x, by - h - w * 1.05); q.bezierCurveTo(x + 8, by - h - w * .8, x + w / 2 + 12, by - h - w * .7, x + w / 2 + 6, by - h); } else { q.moveTo(x - w / 2 - 10, by - h); q.lineTo(x, by - h - w * 1.1); q.lineTo(x + w / 2 + 10, by - h); } q.closePath(); });
  paint(g, rf, roof, roofD, 6); ink(g, rf, 2.2); pearlLine(g, [[x - w / 2, by - h - 4], [x + w / 2, by - h - 4]], 12, 2, .9);
  g.fillStyle = INK; for (let k = 0; k < (o.win || 2); k++) { const wy = by - h + 34 + k * 62; if (wy > by - 70) break; const wd = P2(q => archQ(q, x - 10, x + 10, wy + 34, wy)); g.fillStyle = ULTRA_D; g.fill(wd); ink(g, wd, 1.6); }
  if (o.fin) { const yy = by - h - w * 1.08 - 12, fn = P2(q => q.arc(x, yy, 13, 0, TAU)); leaf(g, fn, [x - 13, yy - 13, 26, 26], { lw: 1.6, rimW: 2 }); gpush(x, yy, 50, .9); }
}
function drawNineveh(g, st) {   // "a grande cidade": a stepped temple, many towers, a long wall, a gate of gold
  const by = 1246, R = mulberry(23);
  for (let k = 0; k < 4; k++) { const w = 560 - k * 130, h = 150, y = by - 150 - k * 132, t1 = P2(q => { q.moveTo(560 - w / 2 - 14, y); q.lineTo(560 - w / 2, y - h + 14); q.lineTo(560 + w / 2, y - h + 14); q.lineTo(560 + w / 2 + 14, y); q.closePath(); }); paint(g, t1, k % 2 ? '#e6d6cc' : '#d9b4a8', '#b08a7c', 8); ink(g, t1, 2.4);
    for (let x = 560 - w / 2 + 40; x < 560 + w / 2 - 20; x += 62) { const a = P2(q => archQ(q, x - 14, x + 14, y - 24, y - 92)); g.fillStyle = ULTRA_D; g.fill(a); ink(g, a, 1.6); } pearlLine(g, [[560 - w / 2 + 4, y - h + 24], [560 + w / 2 - 4, y - h + 24]], 14, 2.2, .9); }
  const tp = P2(q => archQ(q, 520, 600, by - 664, by - 780)); leaf(g, tp, [520, by - 780, 80, 120], { lw: 2, rimW: 3 }); gpush(560, by - 730, 110, 1.1);
  const C = [[ROSE, ROSE_D], [AZUR, AZUR_D], [VERDI, VERDI_D], [LILAC, LILAC_D]];
  const T_ = [[130, 330, 0], [230, 240, 1], [330, 420, 2], [780, 400, 3], [880, 260, 0], [980, 470, 1], [1080, 300, 2], [1180, 380, 0]];
  for (const [x, h, c] of T_) tower(g, x, by, 74 + R() * 22, h, c % 2 ? '#e6d6cc' : '#efe0d6', '#b7a196', C[c][0], C[c][1], { dome: c % 2 === 0, fin: 1, win: 3 });
  const wall = P2(q => { q.moveTo(60, by); q.lineTo(60, by - 150); for (let k = 0; k < 24; k++) { const xx = 60 + k * 55; q.lineTo(xx, by - 150); q.lineTo(xx, by - 176); q.lineTo(xx + 27, by - 176); q.lineTo(xx + 27, by - 150); } q.lineTo(1400, by - 150); q.lineTo(1400, by); q.closePath(); });
  paint(g, wall, '#efe0d6', '#b7a196', 9); g.save(); g.clip(wall); g.strokeStyle = 'rgba(160,130,120,.6)'; g.lineWidth = 2; for (let y = by - 120; y < by; y += 30) { g.beginPath(); g.moveTo(60, y); g.lineTo(1400, y); g.stroke(); for (let x = 60 + ((y / 30) % 2) * 28; x < 1400; x += 56) { g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + 30); g.stroke(); } } g.restore(); ink(g, wall, 2.4);
  pearlLine(g, [[70, by - 138], [1390, by - 138]], 18, 2.4, .9);
  for (const x of [1170, 1390]) tower(g, x, by, 96, 250, '#efe0d6', '#b7a196', VERDI, VERDI_D, { fin: 1, win: 2 });
  const gt = P2(q => archQ(q, 1222, 1338, by, by - 196)); g.fillStyle = '#141838'; g.fill(gt); ink(g, gt, 2.2);
  const o = st.gate || 0, w = 58 * (1 - .72 * o); for (const [a, d] of [[1222, 1], [1338, -1]]) { const dr = P2(q => { q.moveTo(a, by); q.lineTo(a, by - 138); q.quadraticCurveTo(a + d * 4, by - 180, a + d * w, by - 190 + 10 * o); q.lineTo(a + d * w, by - 4 * o); q.closePath(); }); leaf(g, dr, [1200, by - 200, 160, 202], { lw: 2, rimW: 3 }); g.fillStyle = 'rgba(92,48,4,.6)'; for (let k = 0; k < 5; k++) { g.beginPath(); g.arc(a + d * w * .5, by - 24 - k * 28, 4, 0, TAU); g.fill(); } }
  gpush(1280, by - 204, 110, 1.0);
  const fr = P2(q => { archQ(q, 1208, 1352, by, by - 216); archQ(q, 1222, 1338, by, by - 196); }); leaf(g, fr, [1200, by - 220, 160, 222], { lw: 2, rimW: 3, rule: 'evenodd' });
}
function drawJoppa(g) {
  const by = 1482; const C = [[ROSE, ROSE_D], [AZUR, AZUR_D], [VERDI, VERDI_D], [LILAC, LILAC_D]];
  for (const [x, w, h, c, d] of [[2470, 96, 190, 0, 0], [2560, 80, 270, 1, 1], [2650, 104, 160, 2, 0], [2730, 70, 220, 3, 1]]) tower(g, x, by, w, h, x % 4 ? '#efe0d6' : '#e6d0c6', '#b7a196', C[c][0], C[c][1], { dome: d, win: 2, fin: d });
}
function drawPalm(g, x, y, s, t) { g.save(); g.translate(x, y); g.scale(s, s); const tr = P2(q => { q.moveTo(-12, 0); q.bezierCurveTo(-4, -80, 4, -140, 26, -220); q.lineTo(38, -216); q.bezierCurveTo(20, -140, 12, -80, 12, 0); q.closePath(); }); paint(g, tr, WOOD, WOOD_D, 4); ink(g, tr, 2);
  for (let k = 0; k < 7; k++) { const a = -Math.PI * (.02 + k * .16) + .03 * Math.sin(t * 1.6 + k), L = 110, ex = 32 + Math.cos(a) * L, ey = -220 + Math.sin(a) * L * .7 + 34, mx = 32 + Math.cos(a) * L * .55, my = -244 + Math.sin(a) * L * .55, nx = -(ey + 220) / L, ny = (ex - 32) / L, p = P2(q => { q.moveTo(32, -220); q.quadraticCurveTo(mx - nx * 16, my - ny * 16, ex, ey); q.quadraticCurveTo(mx + nx * 16, my + ny * 16, 32, -220); q.closePath(); }); paint(g, p, VERDI, VERDI_D, 4); ink(g, p, 1.8); }
  for (const dx of [22, 36, 44]) { const c = P2(q => q.arc(dx, -208, 8, 0, TAU)); leaf(g, c, [dx - 8, -216, 16, 16], { lw: 1.4, rimW: 1.5 }); } g.restore(); }
function drawPier(g) {
  const { x0, x1, y } = PIER;
  for (let x = x0 + 60; x <= x1; x += 105) { const p = P2(q => q.rect(x - 11, y, 22, Math.max(60, gy(x) - y + 20))); paint(g, p, WOOD, WOOD_D, 4); ink(g, p, 2.2); }
  const d = P2(q => q.rect(x0, y - 6, x1 - x0 + 24, 26)); paint(g, d, '#a8714a', WOOD_D, 5); ink(g, d, 2.4); g.strokeStyle = WOOD_D; g.lineWidth = 2; for (let x = x0 + 34; x < x1 + 20; x += 34) { g.beginPath(); g.moveTo(x, y - 6); g.lineTo(x, y + 20); g.stroke(); }
}

// ---------------------------------------------------------------- the arc of heaven: scalloped rings, a disc of gold, rays (the word of God)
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

// ---------------------------------------------------------------- the ship (local space: waterline y = 0, deck at -232, facing +x)
const DECK = -228, HOLD = { x0: -300, x1: 40, yb: -52, yt: -232 };
const HULLP = () => P2(q => { q.moveTo(-560, -420); q.bezierCurveTo(-520, -330, -440, -268, -300, -262); q.lineTo(300, -262); q.bezierCurveTo(440, -268, 530, -340, 590, -460); q.bezierCurveTo(600, -250, 500, 60, 330, 100); q.lineTo(-320, 100); q.bezierCurveTo(-480, 60, -560, -200, -560, -420); q.closePath(); });
function shipMatrix(A) { return new DOMMatrix().translate(A.x, A.y).rotate((A.rot || 0) * 180 / Math.PI); }
function shipW(A, p) { const q = new DOMPoint(p[0], p[1]).matrixTransform(shipMatrix(A)); return [q.x, q.y]; }
// A: {x, y, rot, sail 0..1 (furled..full), torn 0..1, hold: null | g => .., crew: [figs], lampSw}
function drawShip(g, A, t) {
  g.save(); g.translate(A.x, A.y); g.rotate(A.rot || 0); const save = GPM; GPM = shipMatrix(A);
  // mast, yard, sail
  const mast = P2(q => { q.moveTo(-13, -230); q.lineTo(-8, -930); q.lineTo(8, -930); q.lineTo(13, -230); q.closePath(); }); paint(g, mast, WOOD, WOOD_D, 4); ink(g, mast, 2.4);
  g.strokeStyle = '#5a3a1e'; g.lineWidth = 3 * LWH; for (const x of [-500, -250, 250, 520]) { g.beginPath(); g.moveTo(0, -900); g.lineTo(x, Math.abs(x) > 400 ? -380 : -262); g.stroke(); }
  const bel = 60 + 26 * Math.sin(t * 2.1), yb = lerp(-800, -430, A.sail), tn = A.torn || 0;
  const bot = []; const nb = 14; for (let i = 0; i <= nb; i++) { const u = i / nb, jag = tn * ((i % 2 ? 150 : 10) * (.5 + h2(i, 4)) + 20 * Math.sin(t * 14 + i)); bot.push([lerp(330, -310, u) + bel * Math.sin(Math.PI * .8) * .8, yb - jag + 26 * Math.sin(Math.PI * u) * A.sail]); }
  const sail = P2(q => { q.moveTo(-330, -830); q.lineTo(330, -830); q.bezierCurveTo(330 + bel * 1.6, -700, 330 + bel * 1.5, -560, bot[0][0], bot[0][1]); bot.forEach(b => q.lineTo(b[0], b[1])); q.bezierCurveTo(-310 + bel * 1.4, -560, -320 + bel * 1.2, -700, -330, -830); q.closePath(); });
  paint(g, sail, '#f3ecdc', '#c9b99a', 10); g.save(); g.clip(sail); g.fillStyle = AZUR; for (let k = 0; k < 5; k++) { const x = -300 + k * 150; g.beginPath(); g.moveTo(x, -840); g.lineTo(x + 62, -840); g.bezierCurveTo(x + 62 + bel, -700, x + 62 + bel, -560, x + 70, -380); g.lineTo(x + 6, -380); g.bezierCurveTo(x + bel, -560, x + bel, -700, x, -840); g.fill(); } g.restore();
  ink(g, sail, 2.6); hiLine(g, [[-318, -818], [318, -818]], 2.4, .8);
  if (tn > .3) { g.strokeStyle = '#f3ecdc'; g.lineWidth = 7 * LWH; for (let k = 0; k < 5; k++) { const x = -240 + k * 130; g.beginPath(); g.moveTo(x, yb - 90); g.quadraticCurveTo(x + 60, yb - 40 + 20 * Math.sin(t * 12 + k), x + 130, yb - 70 + 34 * Math.sin(t * 10 + k * 2)); g.stroke(); } }
  const yard = P2(q => q.rect(-360, -846, 720, 18)); paint(g, yard, WOOD, WOOD_D, 3); ink(g, yard, 2.2);
  for (const x of [-360, 360]) { const c = P2(q => q.arc(x, -837, 13, 0, TAU)); leaf(g, c, [x - 13, -850, 26, 26], { lw: 1.6, rimW: 2 }); gpush(x, -837, 40, .8); }
  const tp = P2(q => q.arc(0, -944, 17, 0, TAU)); leaf(g, tp, [-17, -961, 34, 34], { lw: 1.6, rimW: 2 }); gpush(0, -944, 60, 1);
  const pen = P2(q => { const w = 18 * Math.sin(t * 5); q.moveTo(0, -928); q.quadraticCurveTo(60, -950 + w, 150, -914 - w); q.quadraticCurveTo(70, -900 + w, 0, -888); q.closePath(); }); paint(g, pen, ROSE, ROSE_D, 4); ink(g, pen, 2);
  // the crew stands inside the rail
  if (A.behind) A.behind(g);
  for (const F of A.crew || []) { const r = drawFig(g, F); if (F.after) F.after(g, r); }
  // hull
  const hull = HULLP(), H1 = '#9a603a', H2 = '#683a1e';
  paint(g, hull, H1, H2, 14); g.save(); g.clip(hull); g.strokeStyle = 'rgba(62,34,16,.55)'; g.lineWidth = 2.6; for (let y = -226; y < 110; y += 42) { g.beginPath(); g.moveTo(-600, y - 50); g.quadraticCurveTo(0, y + 30, 620, y - 60); g.stroke(); }
  const R = mulberry(3); g.fillStyle = 'rgba(40,20,8,.75)'; for (let i = 0; i < 60; i++) { g.beginPath(); g.arc(-520 + R() * 1060, -250 + R() * 330, 2.6, 0, TAU); g.fill(); }
  g.fillStyle = VERM_D; g.restore(); ink(g, hull, 2.8);
  hiLine(g, [[-536, -370], [-440, -290], [-300, -252], [300, -252], [450, -290], [560, -390]], 2.6, .8);
  // the hold, opened like a chapel window
  const hp = P2(q => { q.moveTo(HOLD.x0, HOLD.yb); q.lineTo(HOLD.x0, HOLD.yt + 70); q.quadraticCurveTo(HOLD.x0 + 10, HOLD.yt, HOLD.x0 + 90, HOLD.yt); q.lineTo(HOLD.x1 - 90, HOLD.yt); q.quadraticCurveTo(HOLD.x1 - 10, HOLD.yt, HOLD.x1, HOLD.yt + 70); q.lineTo(HOLD.x1, HOLD.yb); q.closePath(); });
  g.fillStyle = '#1b1c44'; g.fill(hp); maskErase(g, hp);
  if (A.hold) { g.save(); g.clip(hp); A.hold(g); g.restore(); }
  leafCord(g, hp, 9, { ink: 2.4 }); gpush(-130, HOLD.yt, 120, .7);
  for (const x of [130, 220, 310]) { const c = P2(q => q.arc(x, -120, 24, 0, TAU)); g.fillStyle = ULTRA_D; g.fill(c); ink(g, c, 2); pearls(g, x, -120, 34, 14, 2.2, .9); }
  // the gold gunwale, the prow
  leafCord(g, P2(q => { q.moveTo(-556, -420); q.bezierCurveTo(-516, -330, -440, -268, -300, -264); q.lineTo(300, -264); q.bezierCurveTo(440, -268, 528, -340, 586, -458); }), 11, { ink: 2.4 });
  leafCord(g, P2(q => { q.moveTo(586, -458); q.bezierCurveTo(606, -520, 560, -560, 530, -530); q.bezierCurveTo(512, -506, 540, -486, 552, -506); }), 12, { ink: 2.4 });
  leafCord(g, P2(q => { q.moveTo(-556, -420); q.bezierCurveTo(-580, -480, -540, -510, -516, -486); }), 12, { ink: 2.4 });
  gpush(580, -500, 90, 1); gpush(0, -264, 300, .7); gpush(-550, -450, 80, .9);
  if (A.front) A.front(g);
  GPM = save; g.restore();
}
function drawHoldInside(g, t, J) {   // sacks, a swinging lamp, Jonah asleep
  for (let k = 0; k < 4; k++) { const x = -280 + k * 92, s = P2(q => { q.moveTo(x - 44, HOLD.yb + 4); const y = HOLD.yb; q.bezierCurveTo(x - 60, y - 46, x - 26, y - 72, x - 10, y - 70); q.lineTo(x + 12, y - 70); q.bezierCurveTo(x + 34, y - 70, x + 58, y - 46, x + 46, y + 4); q.closePath(); }); paint(g, s, k % 2 ? '#b9a07c' : '#cdb894', '#8a7352', 6); ink(g, s, 2); }
  const bl = P2(q => { q.moveTo(-300, HOLD.yb); q.lineTo(-296, HOLD.yb - 26); q.quadraticCurveTo(-130, HOLD.yb - 42, 36, HOLD.yb - 26); q.lineTo(40, HOLD.yb); q.closePath(); }); paint(g, bl, LILAC, LILAC_D, 6); ink(g, bl, 2); pearlLine(g, [[-286, HOLD.yb - 16], [26, HOLD.yb - 16]], 14, 2.2, .9);
  if (J) drawFig(g, J);
  const a = .32 * Math.sin(t * 2.2), lx = -60 + Math.sin(a) * 60, ly = HOLD.yt + Math.cos(a) * 60; g.strokeStyle = WOOD_D; g.lineWidth = 3; g.beginPath(); g.moveTo(-60, HOLD.yt); g.lineTo(lx, ly); g.stroke();
  const lp = P2(q => { q.moveTo(lx - 15, ly); q.lineTo(lx + 15, ly); q.lineTo(lx + 11, ly + 22); q.lineTo(lx - 11, ly + 22); q.closePath(); }); leaf(g, lp, [lx - 16, ly, 32, 24], { lw: 1.6, rimW: 2, dim: .1 }); g.fillStyle = 'rgba(255,240,190,.98)'; g.beginPath(); g.ellipse(lx, ly - 8, 4.5, 10, 0, 0, TAU); g.fill(); ink(g, P2(q => q.ellipse(lx, ly - 8, 4.5, 10, 0, 0, TAU)), 1.2, VERM_D);
}
function drawJar(g, x, y, r, rot, k) { g.save(); g.translate(x, y); g.rotate(rot); g.scale(r, r);
  if (k % 2) { const b = P2(q => { q.moveTo(-34, -46); q.quadraticCurveTo(-48, 0, -34, 46); q.lineTo(34, 46); q.quadraticCurveTo(48, 0, 34, -46); q.closePath(); }); paint(g, b, '#a8714a', WOOD_D, 6); ink(g, b, 2.2); leafCord(g, P2(q => { q.moveTo(-42, -18); q.lineTo(42, -18); q.moveTo(-42, 18); q.lineTo(42, 18); }), 5, { ink: 1.8 }); }
  else { const b = P2(q => { q.moveTo(-12, -54); q.lineTo(12, -54); q.lineTo(12, -38); q.bezierCurveTo(44, -24, 34, 34, 8, 56); q.lineTo(-8, 56); q.bezierCurveTo(-34, 34, -44, -24, -12, -38); q.closePath(); }); paint(g, b, '#d4877c', '#94503f', 6); ink(g, b, 2.2); pearlLine(g, [[-30, -10], [30, -10]], 9, 2, .9); }
  g.restore(); }

// ---------------------------------------------------------------- the great fish (local space: faces +x, about 2450 long)
const FHINGE = [690, 70];
const CAV = () => P2(q => { q.moveTo(-600, 60); q.bezierCurveTo(-580, -180, -320, -300, -70, -300); q.bezierCurveTo(220, -300, 370, -190, 380, -10); q.bezierCurveTo(390, 150, 250, 262, -70, 272); q.bezierCurveTo(-370, 268, -570, 200, -600, 60); q.closePath(); });
const BELLY = [-110, 196];   // where Jonah kneels
function fishMatrix(F) { return new DOMMatrix().translate(F.x, F.y).rotate((F.rot || 0) * 180 / Math.PI).scale((F.dir || 1) * (F.s || 1), F.s || 1); }
function fishW(F, p) { const q = new DOMPoint(p[0], p[1]).matrixTransform(fishMatrix(F)); return [q.x, q.y]; }
// F: {x, y, dir, rot, s, open 0..1, cut 0..1, wag, lid 0..1, eat: g => .. (world space, between the jaws), inside: g => .. (local space)}
function drawFish(g, F, t) {
  const op = F.open || 0, rotp = (p, a) => { const x = p[0] - FHINGE[0], y = p[1] - FHINGE[1]; return [FHINGE[0] + x * Math.cos(a) - y * Math.sin(a), FHINGE[1] + x * Math.sin(a) + y * Math.cos(a)]; };
  const up = rotp([1200, 0], -op * .34), lo = rotp([1146, 34 + 60 * Math.min(1, op * 3)], op * .6), wag = 46 * Math.sin(t * (F.wagv || 2.2)) * (F.wag ?? 1);
  const M = fishMatrix(F), save = GPM; g.save(); g.transform(M.a, M.b, M.c, M.d, M.e, M.f); GPM = M;
  // the mouth, behind everything
  if (op > .02) { const m = P2(q => { q.moveTo(FHINGE[0] - 40, FHINGE[1]); q.lineTo(up[0] - 30, up[1] + 6); q.quadraticCurveTo(lerp(up[0], lo[0], .5) - 190 * op - 60, (up[1] + lo[1]) / 2, lo[0] - 30, lo[1] - 6); q.closePath(); }); paint(g, m, '#7a1d24', '#4a0f18', 26); ink(g, m, 2.4);
    const th = P2(q => q.ellipse(FHINGE[0] + 90, FHINGE[1] - 10, 90 * op, 120 * op, 0, 0, TAU)); g.fillStyle = '#2a0a14'; g.fill(th);
    const tg = P2(q => { q.moveTo(FHINGE[0], FHINGE[1] + 30); q.bezierCurveTo(FHINGE[0] + 120, FHINGE[1] + 60 * op, lerp(FHINGE[0], lo[0], .6), lo[1] - 130 * op, lerp(FHINGE[0], lo[0], .8), lerp(FHINGE[1], lo[1], .8) - 40); q.lineTo(FHINGE[0], FHINGE[1] + 70); q.closePath(); }); paint(g, tg, ROSE, ROSE_D, 8); ink(g, tg, 2.2); }
  if (F.eat) { g.save(); const inv = M.inverse(); g.transform(inv.a, inv.b, inv.c, inv.d, inv.e, inv.f); GPM = null; F.eat(g); GPM = M; g.restore(); }
  // tail fin
  const ty = -10 + wag, tail = P2(q => { q.moveTo(-820, -70); q.bezierCurveTo(-960, -110 + wag * .4, -1080, -330 + wag, -1290, -390 + wag * 1.5); q.bezierCurveTo(-1210, -250 + wag * 1.3, -1250, -190 + wag * 1.3, -1190, -110 + wag * 1.2); q.quadraticCurveTo(-1230, -40 + wag, -1170, ty + 10); q.quadraticCurveTo(-1230, 60 + wag, -1190, 130 + wag * 1.2); q.bezierCurveTo(-1250, 200 + wag * 1.3, -1200, 270 + wag * 1.3, -1270, 390 + wag * 1.5); q.bezierCurveTo(-1060, 320 + wag, -960, 100 + wag * .4, -820, 60); q.closePath(); });
  paint(g, tail, ROSE, ROSE_D, 14); ink(g, tail, 2.8);
  for (let k = -3; k <= 3; k++) leafCord(g, P2(q => { q.moveTo(-860, k * 12); q.quadraticCurveTo(-1010, k * 46 + wag * .6, -1170 - Math.abs(k) * 22, k * 108 + wag * 1.25); }), 7, { ink: 1.8 });
  gpush(-1130, wag, 260, .9);
  // dorsal fin, spined
  const dn = 9, dor = P2(q => { q.moveTo(-480, -330); for (let k = 0; k <= dn; k++) { const u = k / dn, x = lerp(-470, 420, u), h = 150 * Math.sin(Math.PI * (.12 + .8 * u)) + 60; const yb = -330 - 170 * Math.sin(Math.PI * (.1 + .6 * u)); q.lineTo(x - 46, yb - h - 10 * Math.sin(t * 2 + k)); q.lineTo(x + 26, yb - h * .5); } q.lineTo(470, -420); q.closePath(); });
  paint(g, dor, ROSE, ROSE_D, 10); ink(g, dor, 2.6);
  // body
  const body = P2(q => { q.moveTo(-870, -78); q.bezierCurveTo(-620, -340, -220, -520, 150, -510); q.bezierCurveTo(520, -500, 830, -410, 1010, -240 - op * 130); q.quadraticCurveTo(1170, -130 - op * 190, up[0], up[1]);
    q.quadraticCurveTo(lerp(up[0], FHINGE[0], .5), lerp(up[1], FHINGE[1], .5) + 34 * (1 - op * .4), FHINGE[0], FHINGE[1]); q.quadraticCurveTo(lerp(lo[0], FHINGE[0], .5), lerp(lo[1], FHINGE[1], .5) + 30 * op + 20 * (1 - op), lo[0], lo[1]);
    q.quadraticCurveTo(lo[0] - 10 - 60 * op, lo[1] + 100, 720 - 60 * op, 330 + op * 170); q.bezierCurveTo(380, 480, -150, 490, -500, 300); q.bezierCurveTo(-700, 190, -800, 116, -870, 66); q.closePath(); });
  paint(g, body, '#86bfa8', VERDI_D, 24);
  g.save(); g.clip(body);
  g.fillStyle = '#ece0c2'; g.beginPath(); g.moveTo(-900, 80); g.bezierCurveTo(-500, 190, 200, 330, 640, 220); g.lineTo(1300, 200 + 300 * op); g.lineTo(1300, 900); g.lineTo(-900, 900); g.fill();
  g.strokeStyle = 'rgba(138,110,70,.75)'; g.lineWidth = 3; for (let k = 0; k < 9; k++) { g.beginPath(); g.moveTo(-760 + k * 20, 130 + k * 26); g.bezierCurveTo(-400, 240 + k * 26, 260, 350 + k * 24, 760 + 60 * op, 250 + k * 30 + 40 * op); g.stroke(); }
  g.strokeStyle = 'rgba(37,96,79,.62)'; g.lineWidth = 2.6; g.beginPath();   // scales
  for (let r = 0; r < 16; r++) for (let k = 0; k < 26; k++) { const x = -820 + k * 54 + (r % 2) * 27, y = -480 + r * 42; if (x > 560 - Math.abs(r - 8) * 4) continue; const yl = 110 + (x + 800) * .1; if (y > yl) continue; g.moveTo(x + 25 * Math.cos(1.5), y - 25); g.arc(x, y, 26, -1.45, 1.45); } g.stroke();
  g.fillStyle = 'rgba(255,252,240,.85)'; for (let r = 0; r < 16; r += 2) for (let k = 0; k < 26; k += 2) { const x = -806 + k * 54, y = -480 + r * 42; if (x > 540 || y > 70 + (x + 800) * .1) continue; g.beginPath(); g.arc(x, y, 3.2, 0, TAU); g.fill(); }
  g.restore();
  for (const [x, y] of WD.scales) { if (y < -300 + Math.abs(x) * .35 - 60 || y > 60 + (x + 600) * .08) continue; const p = P2(q => { q.arc(x, y, 25, -1.45, 1.45); q.quadraticCurveTo(x - 12, y, x + 3, y - 25); q.closePath(); }); leaf(g, p, [x - 14, y - 26, 42, 52], { lw: 1.8, rimW: 2 }); gpush(x + 12, y, 46, .9); }
  ink(g, body, 3.2); hiLine(g, [[-700, -190], [-300, -420], [150, -488], [560, -456], [900, -320 - 80 * op]], 4, .8);
  // gill, eye, teeth
  leafCord(g, P2(q => { q.moveTo(560, -400); q.bezierCurveTo(660, -260, 650, 60, 540, 260); }), 12, { ink: 2.4 }); gpush(630, -80, 140, .9);
  g.strokeStyle = VERDI_D; g.lineWidth = 5; for (const d of [34, 64]) { g.beginPath(); g.moveTo(560 - d, -340); g.bezierCurveTo(650 - d, -220, 640 - d, 40, 545 - d, 200); g.stroke(); }
  pearlLine(g, [[600, -380], [676, -200], [676, -20], [620, 150]], 20, 3, .9);
  const ex = 850, ey = -225 - op * 60; const er = P2(q => q.arc(ex, ey, 74, 0, TAU)); leaf(g, er, [ex - 74, ey - 74, 148, 148], { lw: 2.6, rimW: 5 }); gpush(ex - 46, ey - 46, 90, .9);
  const ew = P2(q => q.arc(ex, ey, 52, 0, TAU)); paint(g, ew, WHITE, '#c9c0ae', 8); ink(g, ew, 2.4); g.fillStyle = INK; g.beginPath(); g.arc(ex + 12, ey + 4, 27, 0, TAU); g.fill(); g.fillStyle = WHITE; g.beginPath(); g.arc(ex + 21, ey - 8, 8, 0, TAU); g.fill();
  const ld = F.lid || 0; if (ld > .02) { g.save(); g.clip(ew); const l = P2(q => { q.rect(ex - 60, ey - 60, 120, 60 + lerp(-60, 60, ld)); }); g.fillStyle = '#86bfa8'; g.fill(l); ink(g, l, 2.4); g.restore(); }
  g.strokeStyle = VERDI_D; g.lineWidth = 9; g.beginPath(); g.moveTo(ex - 96, ey - 70); g.quadraticCurveTo(ex, ey - 124, ex + 96, ey - 58); g.stroke();
  const nt = P2(q => q.ellipse(1092, -110 - op * 170, 13, 8, .5, 0, TAU)); g.fillStyle = INK; g.fill(nt);
  g.fillStyle = WHITE; const tooth = (a, b, n, d) => { for (let k = 0; k < n; k++) { const u = .16 + .8 * k / n, x = lerp(a[0], b[0], u), y = lerp(a[1], b[1], u) + (d > 0 ? 40 : 18) * Math.sin(Math.PI * u) * (d > 0 ? (1 - op * .4) : op) , h = (34 + 12 * (k % 2)) * d * Math.min(1, .25 + op); const p = P2(q => { q.moveTo(x - 17, y); q.lineTo(x + 17, y - 2); q.lineTo(x + 4, y + h); q.closePath(); }); g.fillStyle = WHITE; g.fill(p); ink(g, p, 1.8); } };
  if (op > .04) { tooth(FHINGE, up, 10, 1); tooth(FHINGE, lo, 9, -1); }
  // the belly, opened like a chapel: gold ribs, a vermilion band with pearls
  if (F.cut > 0) drawBelly(g, F, t);
  // pectoral fin
  const pw = 22 * Math.sin(t * 1.8), pf = P2(q => { q.moveTo(470, 190); q.bezierCurveTo(400, 300, 330, 420 + pw, 180, 520 + pw); q.quadraticCurveTo(240, 420 + pw, 200, 400 + pw); q.quadraticCurveTo(290, 330, 290, 250); q.closePath(); }); paint(g, pf, ROSE, ROSE_D, 9); ink(g, pf, 2.6);
  for (let k = 0; k < 3; k++) leafCord(g, P2(q => { q.moveTo(430 - k * 30, 220 + k * 14); q.quadraticCurveTo(350, 350, 224 + k * 8, 480 - k * 42 + pw); }), 6, { ink: 1.6 });
  GPM = save; g.restore();
}
const RIBS = 9; const ribX = i => -470 + i * 98;
function drawBelly(g, F, t) {
  const cav = CAV(), k = F.cut; g.save();
  if (k < 1) { const cl = P2(q => q.ellipse(BELLY[0], 0, 760 * k, 420 * k, 0, 0, TAU)); g.clip(cl); }
  g.fillStyle = '#54172a'; g.fill(cav); maskErase(g, cav);
  g.save(); g.clip(cav); if (MK) { MK.g.save(); MK.g.setTransform(MK.pre.multiply(g.getTransform())); MK.g.clip(cav); }
  g.strokeStyle = '#7d2a3c'; g.lineWidth = 30; for (let i = 0; i < 12; i++) { const x = -640 + i * 98 + 49; g.beginPath(); g.moveTo(x - 30, -320); g.quadraticCurveTo(x + 46, -20, x - 14, 300); g.stroke(); }
  g.fillStyle = 'rgba(255,220,214,.5)'; for (let i = 0; i < 60; i++) { const x = -580 + h2(i, 1) * 940, y = -280 + h2(i, 2) * 440; g.beginPath(); g.arc(x, y, 2.6, 0, TAU); g.fill(); }
  // ribs of gold leaf, pointed like arches
  for (let i = 0; i < RIBS; i++) { const x = ribX(i), p = P2(q => { q.moveTo(x - 46, -310); q.bezierCurveTo(x + 26, -200, x + 40, 20, x - 26, 290); }); leafCord(g, p, 19, { ink: 3 }); gpush(x + 10, -110 - 26 * Math.sin(Math.PI * i / (RIBS - 1)), 80, .9); }
  leafCord(g, P2(q => { q.moveTo(-640, -60); q.bezierCurveTo(-480, -250, -260, -286, -60, -286); q.bezierCurveTo(200, -286, 330, -190, 400, -30); }), 22, { ink: 3 });
  // the water in the belly, what the sea threw in
  const wy = 190; const wt = []; for (let x = -640; x <= 420; x += 20) wt.push([x, wy + 5 * Math.sin(x / 40 + t * 2)]); const wp = polyPath(wt.concat([[420, 320], [-640, 320]]), true); 
  drawJar(g, -420, 176 + 5 * Math.sin(t * 1.6), .95, .5 + .05 * Math.sin(t * 1.3), 1); drawJar(g, 250, 178 + 5 * Math.sin(t * 1.8 + 1), .8, -1.1 + .05 * Math.sin(t), 0);
  if (F.inside) F.inside(g);
  g.globalAlpha = .93; paint(g, wp, AZUR, AZUR_D, 6); g.globalAlpha = 1; ink(g, polyPath(wt), 2.2); g.strokeStyle = 'rgba(255,252,238,.8)'; g.lineWidth = 2.2; for (let k2 = 0; k2 < 14; k2++) { const x = -560 + k2 * 70 + 10 * Math.sin(t + k2); g.beginPath(); g.arc(x, 224 + (k2 % 2) * 20, 13, Math.PI * 1.1, Math.PI * 1.9); g.stroke(); }
  if (MK) MK.g.restore();
  g.restore();
  // the frame of the opening
  g.strokeStyle = INK; g.lineWidth = 34; g.stroke(cav); g.strokeStyle = VERM; g.lineWidth = 27; g.stroke(cav); g.strokeStyle = VERM_D; g.lineWidth = 3; g.stroke(cav);
  g.setLineDash([.1, 22]); g.lineCap = 'round'; g.strokeStyle = 'rgba(255,252,240,.95)'; g.lineWidth = 8; g.stroke(cav); g.setLineDash([]);
  g.restore();
}
function drawWrap(g, h, s, k) {   // weeds wrapped about the head
  if (k <= 0) return; g.save(); g.translate(h[0], h[1]); g.scale(s, s); g.lineCap = 'round';
  for (const [a, b, c, w] of [[-20, -26, 12, 9], [-13, -30, 2, 8], [10, -20, 10, 8]]) { const p = P2(q => { q.moveTo(b - 4, a); q.bezierCurveTo(b + 14, a - 14, 14, a - 12, 26, a + c * .4); }); g.setLineDash([80 * k, 200]); g.strokeStyle = INK; g.lineWidth = w + 4; g.stroke(p); g.strokeStyle = VERD_L; g.lineWidth = w; g.stroke(p); g.setLineDash([]); }
  for (const [x0, y0, x1, y1] of [[-24, 0, -60, 70], [20, 10, 46, 84], [-20, -20, -70, 10]]) { const p = P2(q => { q.moveTo(x0, y0); q.bezierCurveTo(x0 - 14, y0 + 30 * k, x1 + 20, y1 * .6 * k, x0 + (x1 - x0) * k, y0 + (y1 - y0) * k); }); g.strokeStyle = INK; g.lineWidth = 12; g.stroke(p); g.strokeStyle = VERDI; g.lineWidth = 8; g.stroke(p); }
  g.restore(); }

// ---------------------------------------------------------------- storm clouds, rain, lightning, the sun (from Noé)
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
function drawRain(g, st) {
  if (st.rain <= 0) return; const t = st.t, n = Math.floor(WD.rain.length * st.rain);
  g.strokeStyle = `rgba(232,238,255,${.55 + .2 * st.rain})`; g.lineCap = 'round'; g.lineWidth = 2.6 * LWH;
  g.beginPath();
  for (let i = 0; i < n; i++) { const [x0, y0, sp] = WD.rain[i], y = ((y0 + t * 1500 * sp) % 3200) - 200, x = x0 - (y + 200) * .18; g.moveTo(x, y); g.lineTo(x - 11, y + 62); }
  g.stroke();
}
function drawBolt(g, B) {   // lightning painted as a gold-leaf zigzag
  const R = mulberry(B.seed), pts = [[B.x, 520]]; let x = B.x;
  for (let y = 520; y < B.y1; y += 120) { x += (R() - .5) * 160; pts.push([x, y + 120]); }
  const L = [], Rr = []; pts.forEach((q, i) => { const w = 16 * (1 - i / pts.length) + 4; L.push([q[0] - w, q[1]]); Rr.push([q[0] + w, q[1]]); });
  const p = polyPath(L.concat(Rr.reverse()), true);
  leaf(g, p, [B.x - 400, 500, 800, B.y1 - 480], { lw: 1.8, rimW: 2, dim: 0 }); gpush(B.x, 700, 300, 1.2); gpush(pts[pts.length - 1][0], B.y1, 200, 1);
}
function drawSun(g, x, y, r, t) {
  for (let k = 0; k < 16; k++) { const a = k / 16 * TAU + t * .02, r1 = r * 1.12, r2 = r * (k % 2 ? 1.5 : 1.75), ray = P2(q => { q.moveTo(x + Math.cos(a - .08) * r1, y + Math.sin(a - .08) * r1); q.lineTo(x + Math.cos(a) * r2, y + Math.sin(a) * r2); q.lineTo(x + Math.cos(a + .08) * r1, y + Math.sin(a + .08) * r1); q.closePath(); });
    leaf(g, ray, [x - r2, y - r2, r2 * 2, r2 * 2], { lw: 1.6, rimW: 2 }); }
  const d = P2(q => q.arc(x, y, r, 0, TAU)); leaf(g, d, [x - r, y - r, 2 * r, 2 * r], { lw: 2.4, rimW: 5 }); pearls(g, x, y, r * .86, 22, 2.6, .85); gpush(x, y, r * 3, 1.2);
}
// ---------------------------------------------------------------- the world at time t
function drawFigs(g, list) { for (const F of list || []) { const r = drawFig(g, F); if (F.after) F.after(g, r); } }
function drawWorld(g, st) {
  const t = st.t; DIM = st.dim; GP = []; GPM = null;
  drawSky(g); drawStars(g);
  if (st.sun) drawSun(g, st.sun.x, st.sun.y, 110, t);
  if (st.moon) drawMoon(g, st.moon.x, st.moon.y, 96);
  for (const c of WD.clouds) drawCloud(g, c);
  if (st.storm > 0) for (const c of WD.storm) drawStormCloud(g, c, st.storm);
  for (const S of WD.far) drawSpire(g, S);
  for (const S of WD.back) drawSpire(g, S);
  if (st.heaven && !st.heaven.front) drawHeaven(g, st.heaven, t);
  if (st.bolt) drawBolt(g, st.bolt);
  for (const A of st.ships || []) drawShip(g, A, t);
  for (const j of st.jar || []) drawJar(g, j.x, j.y, j.s, j.rot, j.k);
  if (st.air) drawFigs(g, st.air);
  if (st.rain > 0) drawRain(g, st);
  drawSea(g, st);
  if (st.heaven && st.heaven.front) drawHeaven(g, st.heaven, t);
  for (const S of WD.reef) drawSpire(g, S);
  if (st.deep !== false) { for (let i = 0; i < WD.weeds.length; i += 2) drawWeed(g, WD.weeds[i], t); for (const f of WD.school) drawSmallFish(g, f, t); }
  if (st.fishBack) drawFish(g, st.fishBack, t);
  if (st.fish && st.fish.behind) drawFish(g, st.fish, t);
  drawGround(g);
  if (st.deep !== false) { for (let i = 1; i < WD.weeds.length; i += 2) drawWeed(g, WD.weeds[i], t); drawBubbles(g, t); }
  drawNineveh(g, st);
  if (st.town !== false) drawJoppa(g); else { drawPalm(g, 2440, 1480, 1.2, t); drawPalm(g, 2560, 1484, .9, t); }
  drawPalm(g, 2160, 1478, 1, t); drawPalm(g, 1560, 1250, .8, t);
  if (st.town !== false) drawPier(g);
  if (st.plank) { const p = P2(q => { q.moveTo(3200, 1446); q.lineTo(3650, 1252); q.lineTo(3660, 1268); q.lineTo(3216, 1468); q.closePath(); }); paint(g, p, '#a8714a', WOOD_D, 4); ink(g, p, 2.2); g.strokeStyle = WOOD_D; g.lineWidth = 3; for (let k = 1; k < 9; k++) { const u = k / 9; g.beginPath(); g.moveTo(lerp(3200, 3650, u), lerp(1446, 1252, u)); g.lineTo(lerp(3216, 3660, u), lerp(1468, 1268, u)); g.stroke(); } }
  if (st.fish && !st.fish.behind) drawFish(g, st.fish, t);
  for (const f of st.sink || []) { if (f.bub) trail(g, f.mx, f.my, t); const r = drawFig(g, f); if (f.after) f.after(g, r); }
  for (const s of st.splash || []) drawSplash(g, s.x, s.y, s.k, s.s);
  if (st.foam && st.foam.k > 0) { const n = st.foam; for (let i = 0; i < 34; i++) { const x = n.x - n.w / 2 + n.w * (i + h2(i, 7) * .6) / 33, r = (16 + 24 * h2(i, 3)) * n.k, y = SL + 12 + 14 * h2(i, 5) + 8 * Math.sin(i * 1.7 + t * 6), p = P2(q => q.arc(x, y, r, Math.PI, TAU)); g.fillStyle = '#eef0f8'; g.fill(p); ink(g, p, 2, AZUR_D); } const w = P2(q => q.rect(n.x - n.w / 2, SL + 18, n.w, 22)); g.fillStyle = '#eef0f8'; g.globalAlpha = n.k * .0; g.fill(w); g.globalAlpha = 1; }
  const figs = (st.figs || []).slice().sort((a, b) => a.y - b.y); drawFigs(g, figs);
}
