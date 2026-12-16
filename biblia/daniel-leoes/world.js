'use strict';
// Daniel na cova dos leões (Daniel 6): one painted world, 6400 × 3100, shown in section.
// Left: King Darius's palace (gold-ground hall). Middle: Daniel's house, the upper room open, its window facing Jerusalem on the horizon.
// Right: the lions' den: a well-mouth on the plain, a shaft, and the rock chamber below the ground with the lions.

const WW = 6400, WH = 3100, GY = 2000, HOR = 1640;
const MX = 4350, SHAFT = 75, CH_TOP = 2190, FLOOR = 2800;   // den mouth x, shaft half-width, chamber top, chamber floor
const KING0 = { x: 900, y: GY }, HOUSE = { x: 2450, floor: GY - 390 }, JER = { x: 3180, y: HOR + 30 };
let WD = null;
function topAt(x) { return HOR - 20 - 36 * Math.sin(x / 640); }
const CHAMBER = [[3700, 2720], [3730, 2480], [3790, 2330], [3900, 2250], [4060, 2230], [4180, 2290], [MX - SHAFT, 2215], [MX + SHAFT, 2215], [4540, 2260], [4680, 2210], [4860, 2270], [4960, 2390], [5010, 2560], [4990, 2760], [4900, 2850], [3800, 2850]];

function buildWorld() {
  const R = mulberry(61);
  const sky = skyBits(R, topAt, 40);
  const back = [], far = [];
  cluster(far, R, 700, HOR + 20, 330, 240, 3, [PALE.ro, PALE.lil, PALE.az], { pale: true });
  cluster(far, R, 1900, HOR + 25, 300, 230, 3, [PALE.lil, PALE.az], { pale: true, shift: 1 });
  cluster(far, R, 3900, HOR + 20, 360, 250, 4, [PALE.az, PALE.ro, PALE.lil], { pale: true });
  cluster(far, R, 5600, HOR + 25, 340, 240, 3, [PALE.ro, PALE.lil], { pale: true, shift: 2 });
  cluster(back, R, 1550, HOR + 40, 520, 300, 4, [MIDP.li, MIDP.az, MIDP.ro]);
  cluster(back, R, 3650, HOR + 40, 460, 280, 3, [MIDP.ro, MIDP.li, MIDP.az]);
  cluster(back, R, 5250, HOR + 45, 640, 320, 4, [MIDP.az, MIDP.ro, MIDP.li], { shift: 1 });
  cluster(back, R, 6200, HOR + 40, 480, 280, 3, [MIDP.li, MIDP.ve]);
  const clouds = [{ x: 1100, y: 520, w: 820, s: 1 }, { x: 2900, y: 360, w: 700, s: .9 }, { x: 4700, y: 560, w: 900, s: 1.1 }, { x: 6000, y: 380, w: 640, s: .85 }].map(c => ({ ...c, bumps: Array.from({ length: 9 }, () => .6 + R() * .7) }));
  const lions = [
    { x: 3880, dir: 1, s: 1.0, ph: R(), lie: { x: 4090, dir: 1 } },
    { x: 4120, dir: -1, s: .92, ph: R(), lie: { x: 4200, dir: 1 } },
    { x: 4620, dir: -1, s: 1.05, ph: R(), lie: { x: 4560, dir: -1 } },
    { x: 4840, dir: -1, s: .95, ph: R(), lie: { x: 4760, dir: -1 } },
  ];
  const rocks = []; cluster(rocks, R, 5650, GY + 10, 260, 190, 3, [MIDP.ro, MIDP.li]); cluster(rocks, R, 3350, GY + 10, 200, 150, 2, [MIDP.az, MIDP.ro]); cluster(rocks, R, 180, GY + 10, 230, 170, 2, [MIDP.li, MIDP.az]);
  const strata = []; for (let i = 0; i < 140; i++) strata.push([R() * WW, GY + 90 + R() * (WH - GY), 20 + R() * 40]);
  const pebbles = []; for (let i = 0; i < 40; i++) pebbles.push([3760 + R() * 1200, FLOOR - 30 + R() * 30, 3 + R() * 5]);
  WD = { ...sky, back, far, clouds, rocks, lions, strata, pebbles };
}

// ---------------------------------------------------------------- land, earth in section
function drawLand(g) {
  const pts = []; for (let x = -3000; x <= WW + 3000; x += 100) pts.push([x, topAt(x)]);
  const land = polyPath(pts.concat([[WW + 3000, 6000], [-3000, 6000]]), true);
  paint(g, land, '#c9987c', '#9c6c58', 24); ink(g, land, 2.6);
  hiLine(g, pts.map(q => [q[0], q[1] + 8]), 2.2, .5);
  const R = mulberry(9); g.strokeStyle = 'rgba(120,70,52,.55)'; g.lineWidth = 2.4;
  for (let i = 0; i < 150; i++) { const x = R() * WW, y = HOR + 60 + R() * (GY - HOR - 40); g.beginPath(); g.moveTo(x - 18, y); g.quadraticCurveTo(x, y - 6, x + 18, y); g.stroke(); }
  for (let i = 0; i < 80; i++) triad(g, R() * WW, HOR + 80 + R() * (GY - HOR - 80), 2.4, .65, R() * 9);
  // the earth cut open below the ground line: deeper rose-lilac with strata
  const edge = []; for (let x = -3000; x <= WW + 3000; x += 120) edge.push([x, GY + 60 + 8 * Math.sin(x / 190)]);
  const earth = polyPath(edge.concat([[WW + 3000, 6000], [-3000, 6000]]), true);
  paint(g, earth, '#94625c', '#6a3e3a', 22); ink(g, earth, 3);
  g.fillStyle = 'rgba(63,143,122,.9)'; for (let x = -200; x < WW + 200; x += 46) { g.beginPath(); g.moveTo(x, GY + 62 + 8 * Math.sin(x / 190)); g.quadraticCurveTo(x + 6, GY + 40, x + 14, GY + 30); g.quadraticCurveTo(x + 12, GY + 46, x + 22, GY + 62 + 8 * Math.sin(x / 190)); g.fill(); }
  hiLine(g, edge.map(q => [q[0], q[1] + 7]), 2.2, .55);
  g.save(); g.clip(earth); g.strokeStyle = 'rgba(92,52,46,.55)'; g.lineWidth = 3;
  for (const [x, y, w] of WD.strata) { g.beginPath(); g.moveTo(x - w, y); g.quadraticCurveTo(x, y - 9, x + w, y + 2); g.stroke(); }
  const R2 = mulberry(4); for (let i = 0; i < 70; i++) triad(g, R2() * WW, GY + 120 + R2() * (WH - GY), 2.4, .5, R2() * 9);
  g.restore();
}

// ---------------------------------------------------------------- the palace
function arch(q, x0, x1, yb, yt) { const m = (x0 + x1) / 2, w = x1 - x0; q.moveTo(x0, yb); q.lineTo(x0, yt + w * .5); q.quadraticCurveTo(x0, yt + w * .05, m, yt); q.quadraticCurveTo(x1, yt + w * .05, x1, yt + w * .5); q.lineTo(x1, yb); }
function drawPalace(g, st) {
  const x0 = 300, x1 = 1640, top = GY - 760;
  // towers
  for (const tx of [380, 1560]) { const tw = P2(q => q.rect(tx - 70, top - 220, 140, GY - top + 220)); paint(g, tw, '#e6c6bd', '#b78c81', 10); ink(g, tw, 2.4);
    const rf = P2(q => { q.moveTo(tx - 92, top - 220); q.lineTo(tx, top - 470); q.lineTo(tx + 92, top - 220); q.closePath(); }); paint(g, rf, LILAC, LILAC_D, 8); ink(g, rf, 2.4);
    g.strokeStyle = rgba(LILAC_D, .7); g.lineWidth = 2.4; for (let k = 1; k < 5; k++) { g.beginPath(); g.moveTo(tx - 92 * k / 5 * 1.0, top - 220 - 250 * (1 - k / 5)); g.lineTo(tx + 92 * k / 5, top - 220 - 250 * (1 - k / 5)); g.stroke(); }
    const fin = P2(q => q.arc(tx, top - 484, 14, 0, TAU)); leaf(g, fin, [tx - 14, top - 498, 28, 28], { lw: 1.6, rimW: 2 }); gpush(tx, top - 484, 40, .8);
    const win = P2(q => arch(q, tx - 22, tx + 22, top - 60, top - 160)); paint(g, win, '#2b1a2e', null); ink(g, win, 1.8); }
  // the gold-ground back wall of the hall
  const back = P2(q => q.rect(x0 + 120, top + 40, x1 - x0 - 240, GY - top - 40));
  leaf(g, back, [x0 + 120, top + 40, x1 - x0 - 240, GY - top - 40], { lw: 2.4, rimW: 5 });
  g.save(); g.clip(back); g.fillStyle = 'rgba(92,48,4,.5)';
  for (let y = top + 70; y < GY; y += 46) for (let x = x0 + 140 + ((y / 46) % 2) * 23; x < x1 - 120; x += 46) { g.beginPath(); g.arc(x, y, 2.2, 0, TAU); g.fill(); }
  g.restore();
  // throne
  const th = P2(q => { q.moveTo(720, GY); q.lineTo(720, GY - 330); q.quadraticCurveTo(790, GY - 380, 860, GY - 330); q.lineTo(860, GY - 150); q.lineTo(900, GY - 150); q.lineTo(900, GY); q.closePath(); });
  paint(g, th, VERM, VERM_D, 9); ink(g, th, 2.4); pearlLine(g, [[732, GY - 320], [732, GY - 20]], 14, 2.4, .9);
  const cush = P2(q => q.rect(712, GY - 170, 200, 26)); paint(g, cush, LAPIS, LAPIS_D, 5); ink(g, cush, 2);
  leafCord(g, P2(q => { q.moveTo(724, GY - 300); q.quadraticCurveTo(790, GY - 352, 852, GY - 300); }), 9, { ink: 2 });
  // arcade: columns and pointed arches over the hall
  const cols = [x0 + 100, 820, 1120, x1 - 100];
  const front = P2(q => { q.rect(x0 + 60, top - 40, x1 - x0 - 120, 120); for (let i = 0; i < cols.length - 1; i++) { const a = cols[i] + 26, b = cols[i + 1] - 26; q.moveTo(a, top + 80); arch(q, a, b, top + 80, top + 10); q.closePath(); } });
  const band = P2(q => q.rect(x0 + 60, top - 40, x1 - x0 - 120, 150));
  g.save(); const holes = new Path2D(); holes.rect(-9000, -9000, 30000, 30000); for (let i = 0; i < cols.length - 1; i++) { const a = cols[i] + 26, b = cols[i + 1] - 26; arch(holes, a, b, top + 112, top + 30); holes.closePath(); }
  g.clip(holes, 'evenodd'); paint(g, band, ROSE, ROSE_D, 9); ink(g, band, 2.4); g.restore();
  for (let i = 0; i < cols.length - 1; i++) { const a = cols[i] + 26, b = cols[i + 1] - 26, ap = P2(q => arch(q, a, b, top + 112, top + 30)); ink(g, ap, 2.4); hiLine(g, [[a + 8, top + 100], [a + 8, top + 70], [(a + b) / 2 - 20, top + 40]], 2, .7); }
  // crenellations
  for (let x = x0 + 70; x < x1 - 80; x += 70) { const c = P2(q => q.rect(x, top - 86, 40, 48)); paint(g, c, ROSE, ROSE_D, 5); ink(g, c, 2); }
  pearlLine(g, [[x0 + 70, top + 92], [x1 - 70, top + 92]], 16, 2.4, .9);
  for (const cx of cols) { const c = P2(q => q.rect(cx - 22, top + 110, 44, GY - top - 110)); paint(g, c, '#e6c6bd', '#b78c81', 7); ink(g, c, 2.2);
    const cap = P2(q => { q.moveTo(cx - 36, top + 110); q.lineTo(cx + 36, top + 110); q.lineTo(cx + 24, top + 138); q.lineTo(cx - 24, top + 138); q.closePath(); }); leaf(g, cap, [cx - 36, top + 108, 72, 32], { lw: 1.8, rimW: 2 }); gpush(cx, top + 124, 60, .7);
    hiLine(g, [[cx - 12, top + 150], [cx - 12, GY - 20]], 2, .6); }
  // steps
  for (let k = 0; k < 3; k++) { const s = P2(q => q.rect(x0 - k * 30, GY - 20 + k * 26, x1 - x0 + k * 60, 28)); paint(g, s, '#d9b8a8', '#a8857a', 6); ink(g, s, 2); }
  if (st.lamp) drawLamp(g, st.lamp.x, GY, st.t, st.lamp.k);
}
function drawLamp(g, x, y, t, k) {
  const pole = P2(q => q.rect(x - 6, y - 240, 12, 240)); paint(g, pole, WOOD, WOOD_D, 3); ink(g, pole, 1.8);
  const bowl = P2(q => { q.moveTo(x - 34, y - 250); q.quadraticCurveTo(x, y - 214, x + 34, y - 250); q.closePath(); }); leaf(g, bowl, [x - 34, y - 254, 68, 40], { lw: 1.8, rimW: 2 });
  if (k > 0) { const fl = 1 + .12 * Math.sin(t * 13) + .06 * Math.sin(t * 29), f = P2(q => { q.moveTo(x - 12, y - 252); q.quadraticCurveTo(x - 14, y - 280 * fl, x, y - 300 * fl); q.quadraticCurveTo(x + 14, y - 280 * fl, x + 12, y - 252); q.closePath(); });
    g.fillStyle = VERM_L; g.fill(f); ink(g, f, 1.6); g.fillStyle = 'rgba(255,248,220,.95)'; g.beginPath(); g.ellipse(x, y - 266, 4, 10, 0, 0, TAU); g.fill(); }
}

// ---------------------------------------------------------------- Daniel's house, cut open; Jerusalem on the horizon
function drawJerusalem(g) {
  const { x, y } = JER, s = .9;
  const wall = P2(q => { q.moveTo(x - 160 * s, y); q.lineTo(x - 160 * s, y - 60 * s); for (let k = 0; k < 9; k++) { const xx = x - 160 * s + k * 40 * s; q.lineTo(xx, y - 60 * s); q.lineTo(xx, y - 74 * s); q.lineTo(xx + 20 * s, y - 74 * s); q.lineTo(xx + 20 * s, y - 60 * s); } q.lineTo(x + 160 * s, y - 60 * s); q.lineTo(x + 160 * s, y); q.closePath(); });
  paint(g, wall, '#e6d6cc', '#b7a196', 5); ink(g, wall, 2);
  for (const [dx, h, r] of [[-70, 120, 30], [10, 170, 44], [90, 110, 26]]) { const tw = P2(q => q.rect(x + dx * s - r * .7, y - h * s, r * 1.4, h * s)); paint(g, tw, '#efe0d6', '#b7a196', 4); ink(g, tw, 1.8);
    const dm = P2(q => { q.moveTo(x + dx * s - r, y - h * s); q.quadraticCurveTo(x + dx * s - r, y - h * s - r * 1.4, x + dx * s, y - h * s - r * 1.5); q.quadraticCurveTo(x + dx * s + r, y - h * s - r * 1.4, x + dx * s + r, y - h * s); q.closePath(); });
    leaf(g, dm, [x + dx * s - r, y - h * s - r * 1.5, r * 2, r * 1.5], { lw: 1.6, rimW: 2 }); gpush(x + dx * s, y - h * s - r * .6, r * 2.4, .9); }
}
function drawHouse(g, st) {
  const x0 = 2180, x1 = 2740, F = HOUSE.floor, top = GY - 790;
  const base = P2(q => q.rect(x0, F, x1 - x0, GY - F)); paint(g, base, '#e6c6bd', '#b78c81', 10); ink(g, base, 2.4);
  const door = P2(q => arch(q, 2300, 2400, GY, GY - 220)); paint(g, door, WOOD, WOOD_D, 5); ink(g, door, 2); g.strokeStyle = WOOD_D; g.lineWidth = 2.4; for (let k = 1; k < 4; k++) { g.beginPath(); g.moveTo(2300 + k * 25, GY - 190); g.lineTo(2300 + k * 25, GY); g.stroke(); }
  for (let y = F + 70; y < GY; y += 70) { g.strokeStyle = 'rgba(150,110,100,.55)'; g.lineWidth = 2.2; g.beginPath(); g.moveTo(x0 + 10, y); g.lineTo(x1 - 10, y); g.stroke(); }
  // the upper room, open toward us: verdigris wall with white-lead quatrefoils
  const room = P2(q => q.rect(x0, top, x1 - x0, F - top));
  paint(g, room, VERDI_D, '#1b4a3d', 12);
  g.save(); g.clip(room); for (let y = top + 50; y < F; y += 80) for (let x = x0 + 40 + ((y / 80) % 2) * 40; x < x1; x += 80) pearls(g, x, y, 10, 4, 2.6, .75); g.restore();
  // the window in the right wall: gold arch, shutters swung out, the sky behind
  const wx0 = 2610, wx1 = 2700, wt = top + 90, wb = F - 120;
  const sky = P2(q => arch(q, wx0, wx1, wb, wt)); g.fillStyle = ULTRA; g.fill(sky);
  const fr = P2(q => { arch(q, wx0 - 16, wx1 + 16, wb + 14, wt - 16); q.closePath(); arch(q, wx0, wx1, wb, wt); q.closePath(); });
  leaf(g, fr, [wx0 - 16, wt - 16, wx1 - wx0 + 32, wb - wt + 30], { lw: 2, rimW: 3, rule: 'evenodd' }); gpush((wx0 + wx1) / 2, wt + 40, 80, 1);
  const sh = P2(q => { q.moveTo(wx1 + 16, wt + 30); q.lineTo(wx1 + 70, wt + 50); q.lineTo(wx1 + 70, wb + 10); q.lineTo(wx1 + 16, wb + 14); q.closePath(); }); paint(g, sh, WOOD, WOOD_D, 4); ink(g, sh, 2);
  // walls, floor, roof
  for (const [a, b] of [[x0 - 30, x0 + 20], [x1 - 20, x1 + 30]]) { const p = P2(q => q.rect(a, top - 10, b - a, GY - top + 10)); paint(g, p, ROSE, ROSE_D, 6); ink(g, p, 2.2); }
  const fl = P2(q => q.rect(x0 - 40, F - 6, x1 - x0 + 80, 30)); paint(g, fl, '#d9b8a8', '#a8857a', 6); ink(g, fl, 2); pearlLine(g, [[x0 - 30, F + 8], [x1 + 30, F + 8]], 15, 2.2, .85);
  const roof = P2(q => { q.moveTo(x0 - 80, top); q.lineTo((x0 + x1) / 2, top - 260); q.lineTo(x1 + 80, top); q.closePath(); }); paint(g, roof, VERM, VERM_D, 10); ink(g, roof, 2.6);
  g.save(); g.clip(roof); g.strokeStyle = rgba(VERM_D, .8); g.lineWidth = 2.6; for (let y = top - 240; y < top; y += 34) { g.beginPath(); g.moveTo(x0 - 100, y); g.lineTo(x1 + 100, y); g.stroke(); for (let x = x0 - 100 + ((y / 34) % 2) * 20; x < x1 + 100; x += 40) { g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + 34); g.stroke(); } } g.restore();
  hiLine(g, [[x0 - 60, top - 6], [(x0 + x1) / 2 - 10, top - 250]], 2.4, .7);
  const fin = P2(q => q.arc((x0 + x1) / 2, top - 276, 16, 0, TAU)); leaf(g, fin, [(x0 + x1) / 2 - 16, top - 292, 32, 32], { lw: 1.6, rimW: 2 }); gpush((x0 + x1) / 2, top - 276, 46, .8);
}

// ---------------------------------------------------------------- the den
function drawDen(g, st) {
  // the chamber, cut in the rock: deep blue dark, firm rock edge with white lead
  const cx0 = 4350, cy0 = 2520, OUT = CHAMBER.map(([x, y], i) => { const dx = x - cx0, dy = y - cy0, d = Math.hypot(dx, dy); return [x + dx / d * (60 + 25 * Math.sin(i * 2.3)), y + dy / d * (60 + 25 * Math.sin(i * 2.3))]; });
  const lining = polyPath(catmull(OUT.concat([OUT[0]]), 6), true); paint(g, lining, '#8d7fa6', '#5f5280', 16); ink(g, lining, 2.8);
  { const R = mulberry(12); for (let i = 0; i < 40; i++) { const k = Math.floor(R() * OUT.length), a = OUT[k], b = OUT[(k + 1) % OUT.length], u = R(); triad(g, lerp(a[0], b[0], u) + (cx0 - a[0]) * .04, lerp(a[1], b[1], u) + (cy0 - a[1]) * .04, 2.4, .7, R() * 9); } }
  const ch = polyPath(catmull(CHAMBER.concat([CHAMBER[0]]), 6), true);
  const shaft = P2(q => q.rect(MX - SHAFT, GY - 20, SHAFT * 2, CH_TOP - GY + 60));
  g.fillStyle = '#141c52'; g.fill(ch); g.fill(shaft);
  g.save(); g.clip(ch); const gr = g.createLinearGradient(0, CH_TOP, 0, FLOOR); gr.addColorStop(0, 'rgba(40,60,140,.35)'); gr.addColorStop(1, 'rgba(10,14,40,0)'); g.fillStyle = gr; g.fillRect(3600, CH_TOP - 50, 1500, 800);
  g.strokeStyle = 'rgba(70,90,170,.35)'; g.lineWidth = 3; const R = mulberry(31); for (let i = 0; i < 26; i++) { const x = 3740 + R() * 1240, y = CH_TOP + 40 + R() * 520; g.beginPath(); g.moveTo(x - 30, y); g.quadraticCurveTo(x, y - 10, x + 30, y); g.stroke(); }
  const fl = P2(q => q.rect(3600, FLOOR - 10, 1500, 200)); g.fillStyle = '#2a2a5e'; g.fill(fl);
  for (const [x, y, r] of WD.pebbles) { g.fillStyle = '#4a4a80'; g.beginPath(); g.ellipse(x, y, r * 1.4, r, 0, 0, TAU); g.fill(); }
  if (st.shaftLight > 0) { const sl = g.createLinearGradient(0, GY, 0, FLOOR); sl.addColorStop(0, `rgba(240,220,170,${.32 * st.shaftLight})`); sl.addColorStop(1, `rgba(240,220,170,${.1 * st.shaftLight})`);
    g.fillStyle = sl; g.beginPath(); g.moveTo(MX - SHAFT, CH_TOP); g.lineTo(MX + SHAFT, CH_TOP); g.lineTo(MX + 230, FLOOR); g.lineTo(MX - 230, FLOOR); g.closePath(); g.fill(); }
  g.restore();
  rimShade(g, ch, '#2b3678', 26); ink(g, ch, 3.4); hiLine(g, catmull(CHAMBER.slice(1, 5), 4).map(q => [q[0], q[1] + 10]), 2.4, .55);
  ink(g, P2(q => { q.moveTo(MX - SHAFT, GY); q.lineTo(MX - SHAFT, CH_TOP + 18); q.moveTo(MX + SHAFT, GY); q.lineTo(MX + SHAFT, CH_TOP + 18); }), 3);
  // lions and the people inside
  const inside = (st.lions || []).map(L => ({ y: FLOOR - 10 + (L.row || 0), k: 'l', o: L })).concat((st.den || []).map(F => ({ y: F.y, k: 'f', o: F })));
  inside.sort((a, b) => a.y - b.y);
  for (const it of inside) { if (it.k === 'l') drawLion(g, it.o, st.t); else { if (it.o.angel) drawAngel(g, it.o); drawFig(g, it.o); } }
  if (st.rope > 0) { g.strokeStyle = '#8a6a3a'; g.lineWidth = 5; g.beginPath(); g.moveTo(MX + 10, GY - 70); g.lineTo(MX + 10, st.ropeEnd); g.stroke(); ink(g, P2(q => { q.moveTo(MX + 13, GY - 70); q.lineTo(MX + 13, st.ropeEnd); }), 1.2); }
  // the well-mouth on the plain: a ring of stones
  const ring = P2(q => { q.moveTo(MX - 170, GY + 4); q.lineTo(MX - 160, GY - 46); q.lineTo(MX - SHAFT - 6, GY - 52); q.lineTo(MX - SHAFT - 6, GY + 4); q.closePath(); q.moveTo(MX + SHAFT + 6, GY + 4); q.lineTo(MX + SHAFT + 6, GY - 52); q.lineTo(MX + 160, GY - 46); q.lineTo(MX + 170, GY + 4); q.closePath(); });
  paint(g, ring, ASH, ASH_D, 7); ink(g, ring, 2.4);
  g.strokeStyle = 'rgba(70,72,82,.7)'; g.lineWidth = 2.2; for (const x of [MX - 130, MX - 100, MX + 110, MX + 140]) { g.beginPath(); g.moveTo(x, GY - 46); g.lineTo(x, GY + 2); g.stroke(); }
  hiLine(g, [[MX - 160, GY - 40], [MX - SHAFT - 10, GY - 46]], 2.2, .7); hiLine(g, [[MX + SHAFT + 10, GY - 46], [MX + 160, GY - 40]], 2.2, .7);
  drawSlab(g, st);
}
function drawSlab(g, st) {   // the stone on the mouth of the den; st.slab: 0 = beside the mouth, 1 = on it; st.seal 0..1
  const u = st.slab ?? 0, x = lerp(MX + 330, MX, u), y = lerp(GY - 6, GY - 56, u) - Math.sin(u * Math.PI) * 30, w = 200, h = 34;
  const p = P2(q => { q.moveTo(x - w, y); q.quadraticCurveTo(x - w, y - h - 8, x - w + 30, y - h); q.lineTo(x + w - 30, y - h); q.quadraticCurveTo(x + w, y - h - 8, x + w, y); q.quadraticCurveTo(x, y + 14, x - w, y); q.closePath(); });
  paint(g, p, '#a9adb6', ASH_D, 9); ink(g, p, 2.6); hiLine(g, [[x - w + 26, y - h + 6], [x + w - 40, y - h + 6]], 2.4, .75);
  const R = mulberry(77); for (let i = 0; i < 8; i++) triad(g, x - w + 40 + R() * (w * 2 - 80), y - h + 14 + R() * 12, 2.2, .55, R() * 9);
  if ((st.seal || 0) > 0 && u > .98) { const k = st.seal, cx = x + 40, cy = y - 8;
    g.strokeStyle = VERM_D; g.lineWidth = 4; g.beginPath(); g.moveTo(x - w + 10, y - 20); g.quadraticCurveTo(cx, cy + 10, x + w - 10, y - 18); g.stroke();
    const wax = P2(q => { for (let a = 0; a < TAU; a += TAU / 14) { const r = 30 * k + (a * 7 % 2) * 3; a ? q.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r) : q.moveTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r); } q.closePath(); });
    paint(g, wax, VERM, VERM_D, 4); ink(g, wax, 2);
    const sg = P2(q => q.arc(cx, cy, 17 * k, 0, TAU)); leaf(g, sg, [cx - 17, cy - 17, 34, 34], { lw: 1.6, rimW: 2 }); gpush(cx, cy, 50, 1);
    g.fillStyle = 'rgba(92,48,4,.7)'; for (let a = 0; a < TAU; a += TAU / 10) { g.beginPath(); g.arc(cx + Math.cos(a) * 10 * k, cy + Math.sin(a) * 10 * k, 1.6, 0, TAU); g.fill(); } }
}

// ---------------------------------------------------------------- lions: pale tawny body, mane in gold leaf (dark until a light touches it)
const LION = '#e0c49c', LION_D = '#ad8a5e';
function drawLion(g, L, t) {
  const s = L.s || 1, lie = L.lie || 0, mv = L.mv || 0, ph = L.ph || 0, mouth = L.mouth || 0;
  g.save(); g.translate(L.x, L.y); g.scale(L.dir * s, s);
  const dy = lie * 46, bodyY = -96 + dy;
  const legPts = [[-78, .0, 0], [-56, .5, 0], [54, .25, 1], [74, .75, 1]];
  const legs = legPts.map(([lx, o, fr]) => { const a = mv * Math.sin((ph + o) * TAU) * .45;
    if (lie > .5) return fr ? tubePath([[lx, bodyY + 40], [lx + 30, -16], [lx + 82, -12]], [22, 18, 17]) : tubePath([[lx, bodyY + 34], [lx + 22, -18], [lx - 12, -10]], [24, 19, 17]);
    return tubePath([[lx, bodyY + 30], [lx + Math.sin(a) * 18, -40], [lx + Math.sin(a) * 30 + 6, -10]], [24, 18, 18]); });
  legs.forEach((lg, i) => { if (i % 2 === 0) { paint(g, lg, LION_D, mixHex(LION_D, '#000000', .25), 3); ink(g, lg, 2); } });
  const tail = P2(q => { q.moveTo(-112, bodyY + 4); q.bezierCurveTo(-160, bodyY - 10 - 20 * Math.sin(t * 2 + ph * 6), -170, bodyY - 70, -140, bodyY - 92); });
  g.strokeStyle = INK; g.lineWidth = 10; g.lineCap = 'round'; g.stroke(tail); g.strokeStyle = LION_D; g.lineWidth = 6; g.stroke(tail);
  const tuft = P2(q => q.ellipse(-140, bodyY - 96, 12, 18, .5, 0, TAU)); leaf(g, tuft, [-152, bodyY - 114, 24, 36], { lw: 1.6, rimW: 2 });
  const body = P2(q => { q.moveTo(-118, bodyY - 10); q.bezierCurveTo(-116, bodyY - 52, 40, bodyY - 64, 84, bodyY - 40); q.bezierCurveTo(100, bodyY - 20, 96, bodyY + 30, 70, bodyY + 40); q.bezierCurveTo(20, bodyY + 50, -60, bodyY + 50, -96, bodyY + 38); q.bezierCurveTo(-118, bodyY + 30, -122, bodyY + 10, -118, bodyY - 10); q.closePath(); });
  paint(g, body, LION, LION_D, 10); ink(g, body, 2.4);
  legs.forEach((lg, i) => { if (i % 2 === 1) { paint(g, lg, LION, LION_D, 4); ink(g, lg, 2.2); } });
  g.strokeStyle = rgba(LION_D, .8); g.lineWidth = 2.4; for (let k = 0; k < 4; k++) { const x = -70 + k * 30; g.beginPath(); g.moveTo(x, bodyY - 30); g.quadraticCurveTo(x + 8, bodyY, x, bodyY + 30); g.stroke(); }
  hiLine(g, [[-100, bodyY - 22], [-20, bodyY - 46], [60, bodyY - 42]], 2.4, .7);
  // head and gold mane
  const hx = 104, hy = bodyY - 46 + (L.bow || 0) * 30;
  const mane = P2(q => { const n = 16; for (let k = 0; k <= n; k++) { const a = k / n * TAU, r = (k % 2 ? 58 : 70); const x = hx - 8 + Math.cos(a) * r, y = hy + Math.sin(a) * r * .95; k ? q.lineTo(x, y) : q.moveTo(x, y); } q.closePath(); });
  leaf(g, mane, [hx - 80, hy - 70, 150, 140], { lw: 2.2, rimW: 4 }); gpush(hx - 8, hy, 120, .9);
  g.save(); g.clip(mane); g.strokeStyle = 'rgba(92,48,4,.5)'; g.lineWidth = 2; for (let k = 0; k < 12; k++) { const a = k / 12 * TAU; g.beginPath(); g.moveTo(hx - 8 + Math.cos(a) * 30, hy + Math.sin(a) * 30); g.lineTo(hx - 8 + Math.cos(a) * 64, hy + Math.sin(a) * 62); g.stroke(); } g.restore();
  const head = P2(q => { q.moveTo(hx - 30, hy - 26); q.bezierCurveTo(hx - 10, hy - 44, hx + 30, hy - 40, hx + 40, hy - 14); q.lineTo(hx + 56, hy - 2); q.bezierCurveTo(hx + 60, hy + 12, hx + 50, hy + 22, hx + 36, hy + 22 + mouth * 6); q.bezierCurveTo(hx + 10, hy + 40, hx - 26, hy + 30, hx - 32, hy + 6); q.closePath(); });
  paint(g, head, LION, LION_D, 6); ink(g, head, 2.2);
  if (mouth > .05) { const m = P2(q => { q.moveTo(hx + 22, hy + 8); q.lineTo(hx + 58, hy + 4); q.lineTo(hx + 52, hy + 8 + 26 * mouth); q.closePath(); }); g.fillStyle = '#5a1a12'; g.fill(m); ink(g, m, 1.6);
    g.fillStyle = WHITE; for (const [tx, ty, d] of [[hx + 50, hy + 5, 1], [hx + 40, hy + 6, 1], [hx + 48, hy + 6 + 24 * mouth, -1]]) { g.beginPath(); g.moveTo(tx - 4, ty); g.lineTo(tx + 4, ty); g.lineTo(tx, ty + 9 * d); g.closePath(); g.fill(); } }
  else { g.strokeStyle = INK; g.lineWidth = 2; g.beginPath(); g.moveTo(hx + 30, hy + 12); g.quadraticCurveTo(hx + 44, hy + 16, hx + 54, hy + 8); g.stroke(); }
  g.fillStyle = INK; g.beginPath(); g.ellipse(hx + 56, hy - 4, 5, 4, 0, 0, TAU); g.fill();
  const eye = P2(q => q.ellipse(hx + 22, hy - 14, 7, 4.5, -.2, 0, TAU));
  if (lie > .6 && L.calm) { g.strokeStyle = INK; g.lineWidth = 2.4; g.beginPath(); g.moveTo(hx + 15, hy - 13); g.quadraticCurveTo(hx + 22, hy - 9, hx + 29, hy - 14); g.stroke(); }
  else { leaf(g, eye, [hx + 14, hy - 20, 16, 12], { lw: 1.4, rimW: 1 }); g.fillStyle = INK; g.beginPath(); g.arc(hx + 24, hy - 14, 2.2, 0, TAU); g.fill(); }
  const ear = P2(q => q.ellipse(hx - 6, hy - 36, 10, 8, -.4, 0, TAU)); paint(g, ear, LION, LION_D, 3); ink(g, ear, 1.8);
  g.restore();
}

// ---------------------------------------------------------------- the angel: white robe, rose cloak, gold wings and aureole (painted in layers: F.lay)
function drawAngel(g, F) {
  const s = F.s || 1, lay = F.lay ?? 1; if (lay <= 0) return;
  const shx = F.x, shy = F.y - 176 * s, d = F.dir;
  g.save(); g.globalAlpha = clamp(lay * 2);
  for (const k of [1, -1]) { const spread = F.wing || 1, w = P2(q => { q.moveTo(shx - d * 6 * s, shy + 10 * s); q.bezierCurveTo(shx - d * (60 + 40 * k) * s, shy - (120 + 30 * spread) * s, shx - d * (150 + 30 * k) * s, shy - (170 + 40 * spread) * s, shx - d * (180 + 40 * k) * s, shy - 150 * s);
      q.bezierCurveTo(shx - d * (150 + 20 * k) * s, shy - 60 * s, shx - d * (100 + 10 * k) * s, shy + 60 * s, shx - d * 30 * s, shy + 120 * s); q.closePath(); });
    leaf(g, w, [shx - 260 * s, shy - 260 * s, 520 * s, 420 * s], { lw: 2.2, rimW: 4 });
    g.save(); g.clip(w); g.strokeStyle = 'rgba(92,48,4,.55)'; g.lineWidth = 2.2; for (let j = 0; j < 7; j++) { g.beginPath(); g.moveTo(shx - d * 20 * s, shy + (100 - j * 12) * s); g.quadraticCurveTo(shx - d * (90 + j * 6) * s, shy - (40 + j * 20) * s, shx - d * (150 + j * 4 + 30 * k) * s, shy - (100 + j * 10) * s); g.stroke(); } g.restore(); }
  const hx = F.x + d * 4 * s, hy = F.y - 208 * s, au = P2(q => q.arc(hx, hy, 40 * s, 0, TAU));
  leaf(g, au, [hx - 40 * s, hy - 40 * s, 80 * s, 80 * s], { lw: 2, rimW: 3 }); g.fillStyle = 'rgba(92,48,4,.6)'; for (let a = 0; a < TAU; a += TAU / 18) { g.beginPath(); g.arc(hx + Math.cos(a) * 32 * s, hy + Math.sin(a) * 32 * s, 1.8, 0, TAU); g.fill(); }
  gpush(hx, hy, 90 * s, 1.1); gpush(shx - d * 120 * s, shy - 100 * s, 200 * s, 1);
  g.restore();
}
function drawAureole(g, x, y, r) { const au = P2(q => q.arc(x, y, r, 0, TAU)); leaf(g, au, [x - r, y - r, 2 * r, 2 * r], { lw: 2, rimW: 3 }); pearls(g, x, y, r * .82, 16, 2.2, .8); gpush(x, y, r * 2, 1); }

// ---------------------------------------------------------------- props: the sun, the scroll, a torch
function drawSun(g, x, y, r, t) {
  for (let k = 0; k < 16; k++) { const a = k / 16 * TAU + t * .02, r1 = r * 1.12, r2 = r * (k % 2 ? 1.5 : 1.75), ray = P2(q => { q.moveTo(x + Math.cos(a - .08) * r1, y + Math.sin(a - .08) * r1); q.lineTo(x + Math.cos(a) * r2, y + Math.sin(a) * r2); q.lineTo(x + Math.cos(a + .08) * r1, y + Math.sin(a + .08) * r1); q.closePath(); });
    leaf(g, ray, [x - r2, y - r2, r2 * 2, r2 * 2], { lw: 1.6, rimW: 2 }); }
  const d = P2(q => q.arc(x, y, r, 0, TAU)); leaf(g, d, [x - r, y - r, 2 * r, 2 * r], { lw: 2.4, rimW: 5 }); pearls(g, x, y, r * .86, 22, 2.6, .85); gpush(x, y, r * 3, 1.2);
}
function drawScroll(g, x, y, k, seal) {   // a decree held open, k: 0..1 unrolled, seal 0..1
  if (k <= 0) return; const w = 110 * k, h = 70;
  const sh = P2(q => q.rect(x - w / 2, y - h / 2, w, h)); paint(g, sh, VELL, '#c9b386', 5); ink(g, sh, 1.8);
  g.strokeStyle = 'rgba(74,44,22,.75)'; g.lineWidth = 2; for (let j = 0; j < 4; j++) { g.beginPath(); g.moveTo(x - w / 2 + 12, y - 22 + j * 13); g.lineTo(x + w / 2 - 12 - (j === 3 ? 30 : 0), y - 22 + j * 13); g.stroke(); }
  for (const sx of [-1, 1]) { const r = P2(q => q.rect(x + sx * w / 2 - 7, y - h / 2 - 8, 14, h + 16)); paint(g, r, '#dccaa0', '#b39c6c', 3); ink(g, r, 1.6); }
  if (seal > 0) { const c = P2(q => q.arc(x + w / 2 - 22, y + 22, 11 * seal, 0, TAU)); paint(g, c, VERM, VERM_D, 3); ink(g, c, 1.4); const gc = P2(q => q.arc(x + w / 2 - 22, y + 22, 6 * seal, 0, TAU)); leaf(g, gc, [x + w / 2 - 28, y + 16, 12, 12], { lw: 1, rimW: 1 }); gpush(x + w / 2 - 22, y + 22, 30, 1); }
}
function drawTorch(g, x, y, t) {   // x,y: the hand
  const sh = P2(q => { q.moveTo(x - 5, y + 40); q.lineTo(x - 7, y - 40); q.lineTo(x + 7, y - 40); q.lineTo(x + 5, y + 40); q.closePath(); }); paint(g, sh, WOOD, WOOD_D, 2); ink(g, sh, 1.6);
  const fl = 1 + .14 * Math.sin(t * 11) + .07 * Math.sin(t * 27), f = P2(q => { q.moveTo(x - 16, y - 40); q.quadraticCurveTo(x - 20, y - 80 * fl, x + 2, y - 104 * fl); q.quadraticCurveTo(x + 22, y - 76 * fl, x + 16, y - 40); q.closePath(); });
  g.fillStyle = VERM_L; g.fill(f); ink(g, f, 1.6); g.fillStyle = 'rgba(255,240,190,.95)'; g.beginPath(); g.ellipse(x, y - 62, 6, 16, 0, 0, TAU); g.fill();
}

// ---------------------------------------------------------------- the world at time t
function drawWorld(g, st) {
  const t = st.t; DIM = st.dim; GP = [];
  drawSky(g); drawStars(g); for (const c of WD.clouds) drawCloud(g, c);
  if (st.sun) drawSun(g, st.sun.x, st.sun.y, 90, t);
  for (const S of WD.far) drawSpire(g, S);
  drawJerusalem(g);
  for (const S of WD.back) drawSpire(g, S);
  drawLand(g);
  for (const S of WD.rocks) drawSpire(g, S);
  drawPalace(g, st);
  drawHouse(g, st);
  drawDen(g, st);
  const figs = (st.figs || []).slice().sort((a, b) => a.y - b.y);
  for (const F of figs) { const r = drawFig(g, F); if (F.scroll && r) drawScroll(g, r.handF[0] + F.dir * 30, r.handF[1] - 20, F.scroll.k, F.scroll.seal); if (F.torch && r) drawTorch(g, r.handF[0], r.handF[1], t); }
}
