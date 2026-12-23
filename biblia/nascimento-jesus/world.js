'use strict';
// O nascimento de Jesus (Lucas 2:1–20): one long painted land seen from the side, told as continuous narration.
// Left: Caesar's palace (the decree). Then Nazareth, the road through the rock spires, Bethlehem on its hill with the inn
// and the stable built against a rock, and on the right the night fields of the shepherds, where the sky opens.

const WW = 10600, WH = 3100, HOR = 1640, GY = 2200;
const KX = 760, DY = GY - 60;                  // Caesar's throne
const NX = 2330, HERX = 1960;                  // Nazareth: Joseph's door, the herald
const BGATE = 5520, INN = 6060, ST = 6980, MGX = 7010, MGY = GY - 10;   // Bethlehem: gate, inn, stable, manger
const FX = 8900, AX = 8820, AY = 1000, HVX = 8820, HVY = 60;              // the field: fire, the angel, the opened heaven
const COLS = [['#5f93b8', '#38668a', '#b7d6ea'], [VERDI, VERDI_D, '#9fd8c0'], [LILAC, LILAC_D, LILAC_L], [ROSE, ROSE_D, '#f4c4b6'], ['#c9a46a', '#8a6a3a', '#ead2a4'], [AZUR, AZUR_D, AZUR_L]];
const HAIR = ['#3a2416', '#5a3418', '#7a4518', '#2a1a10', '#a9a39a'];
const FLEECE = ['#efe8d8', '#bfb39a', '#fffaf0'], ROUGH = ['#b8968a', '#7e6052', '#e2cfc6'], BURL = ['#a9a06a', '#6e6a3e', '#d6d2a4'];
const JOSEPH = { tun: [VERDI, VERDI_D, '#9fd8c0'], cloak: [OCHRE, OCHRE_D], long: true, hem: -10, hair: '#8a7a6a', beard: '#8a7a6a', legs: '#5a4a3a', s: 1.08 };
const MARY = { tun: [ROSE, ROSE_D, '#f4c4b6'], cloak: [ULTRA, ULTRA_D], long: true, hem: -6, hair: '#4a2c16', longhair: true, legs: '#8a5a6a', s: 1.0 };
const CAESAR = { tun: ['#efe8dc', '#c2b6a4', '#ffffff'], cloak: ['#7a3a72', '#4a1e46'], long: true, hem: -10, hair: '#7a6a5a', s: 1.12 };
const ANGEL = { tun: ['#f4f2ee', '#b9bccb', '#ffffff'], long: true, hem: -2, hair: '#c9a46a', bare: true, s: 1.0, belt: false };
let WD = null, VR = [-1e9, -1e9, 1e9, 1e9];
const vis = (x0, y0, x1, y1) => x1 > VR[0] && x0 < VR[2] && y1 > VR[1] && y0 < VR[3];
function topAt(x) { return x > 200 && x < 1500 ? 1000 : x > 5300 && x < 7600 ? 980 : HOR - 24 - 30 * Math.sin(x / 640); }
const wob = (t, f, p = 0) => Math.sin(t * f + p);

// ---------------------------------------------------------------- the world's data
function buildWorld() {
  const R = mulberry(25), sky = skyBits(R, topAt, 46), far = [], back = [];
  cluster(far, R, 2900, HOR + 20, 360, 250, 4, [PALE.lil, PALE.az, PALE.ro], { pale: true });
  cluster(far, R, 4500, HOR + 24, 330, 240, 3, [PALE.az, PALE.lil], { pale: true, shift: 1 });
  cluster(far, R, 8100, HOR + 20, 340, 250, 3, [PALE.ro, PALE.lil], { pale: true });
  cluster(far, R, 10000, HOR + 20, 380, 260, 3, [PALE.lil, PALE.az], { pale: true, shift: 2 });
  cluster(far, R, -300, HOR + 20, 420, 270, 4, [PALE.lil, PALE.ro], { pale: true, shift: 2 });
  cluster(back, R, 3500, HOR + 40, 620, 320, 4, [MIDP.li, MIDP.az, MIDP.ro]);
  cluster(back, R, 4950, HOR + 50, 480, 260, 3, [MIDP.ro, MIDP.li]);
  cluster(back, R, 9700, HOR + 50, 640, 320, 4, [MIDP.az, MIDP.ro, MIDP.li], { shift: 1 });
  const clouds = [{ x: 500, y: 380, w: 820, s: 1.0 }, { x: 2500, y: 300, w: 720, s: .9 }, { x: 4300, y: 480, w: 800, s: 1 }].map(c => ({ ...c, bumps: Array.from({ length: 9 }, () => .6 + R() * .7) }));
  const tufts = []; for (let i = 0; i < 170; i++) { const x = -1200 + R() * 13000, y = HOR + 90 + R() * 640; if (y > GY - 40 && y < GY + 70) continue; if (x > 200 && x < 1500 && y < GY + 40) continue; if (x > 5400 && x < 7400 && y < GY + 30) continue; tufts.push([x, y, R(), R()]); }
  tufts.sort((a, b) => a[1] - b[1]);
  const sheep = []; for (let i = 0; i < 16; i++) { const x = 8000 + R() * 1900; if (Math.abs(x - FX) < 160) continue; sheep.push({ x, y: GY - 150 + R() * 300, dir: R() < .5 ? 1 : -1, s: .9 + R() * .25, ph: R() * 6 }); }
  sheep.sort((a, b) => a.y - b.y);
  const naz = [[1700, 110, 300, 0, 0], [1850, 96, 420, 1, 1], [2560, 110, 330, 2, 0], [2700, 96, 260, 3, 1]];
  const beth = [[5420, 110, 300, 0, 0], [5560, 96, 420, 1, 1], [5720, 120, 320, 2, 0], [5880, 96, 500, 3, 1], [6300, 110, 380, 0, 0], [6440, 104, 520, 1, 1], [6590, 120, 330, 2, 0], [6720, 96, 300, 3, 1]];
  const host = []; for (let r = 0; r < 4; r++) { const n = 7 + r * 2; for (let i = 0; i < n; i++) { const u = (i + .5) / n, a = Math.PI * (1.08 + .84 * u); host.push({ x: HVX + Math.cos(a) * (900 + r * 360) * 1.3, y: HVY + 150 - Math.sin(a) * (600 + r * 300) * .9, s: .95 - r * .1, d: (r * 13 + i * 7) % 11 / 11, dir: u < .5 ? 1 : -1 }); } }
  WD = { ...sky, far, back, clouds, tufts, sheep, naz, beth, host };
}

// ---------------------------------------------------------------- the land and the road
function drawLand(g, st) {
  const gl = x => HOR - 24 - 30 * Math.sin(x / 640), pts = []; for (let x = -3000; x <= WW + 3000; x += 100) pts.push([x, gl(x)]);
  const land = polyPath(pts.concat([[WW + 3000, 9000], [-3000, 9000]]), true); paint(g, land, mixHex('#9fbf8a', '#5f8a8c', .6 * (st.nk || 0)), mixHex('#6f9466', '#3e6470', .6 * (st.nk || 0)), 24); ink(g, land, 2.6); hiLine(g, pts.map(q => [q[0], q[1] + 8]), 2.2, .5);
  const R = mulberry(9); g.strokeStyle = 'rgba(70,90,60,.45)'; g.lineWidth = 2.4;
  for (let i = 0; i < 320; i++) { const x = -1500 + R() * 13500, y = HOR + 60 + R() * 900; if (!vis(x - 20, y - 10, x + 20, y + 10)) continue; g.beginPath(); g.moveTo(x - 18, y); g.quadraticCurveTo(x, y - 6, x + 18, y); g.stroke(); }
  const rt = [], rb = []; for (let x = -3000; x <= WW + 3000; x += 80) { rt.push([x, GY - 34 + 6 * Math.sin(x / 300)]); rb.push([x, GY + 46 + 6 * Math.sin(x / 260 + 1)]); }
  const road = polyPath(rt.concat(rb.slice().reverse()), true); paint(g, road, '#ead8bc', '#c4a982', 10); g.strokeStyle = 'rgba(42,26,16,.8)'; g.lineWidth = 2 * LWK; g.stroke(polyPath(rt)); g.stroke(polyPath(rb));
  g.fillStyle = 'rgba(150,120,90,.7)'; for (let i = 0; i < 280; i++) { const x = -1000 + h2(i, 7) * 12600, y = GY - 20 + h2(i, 8) * 56; if (!vis(x - 6, y - 6, x + 6, y + 6)) continue; g.beginPath(); g.ellipse(x, y, 4, 2.4, 0, 0, TAU); g.fill(); }
  const base = []; for (let x = -3000; x <= WW + 3000; x += 100) base.push([x, GY + 300 + 10 * Math.sin(x / 190)]);
  const earth = polyPath(base.concat([[WW + 3000, 9000], [-3000, 9000]]), true); paint(g, earth, mixHex('#8a7a6a', '#a9706a', .5), '#5a3e3a', 22); ink(g, earth, 3); hiLine(g, base.map(q => [q[0], q[1] + 8]), 2.2, .55);
  g.save(); g.clip(earth);
  for (const [off, col, k] of [[260, '#96606a', 1], [560, '#83557a', 2], [940, '#6c4c80', 3]]) { const q = base.map(([x, y]) => [x, y + off + 40 * Math.sin(x / 310 + k * 2) + 18 * Math.sin(x / 97 + k)]), b = polyPath(q.concat([[WW + 3000, 9000], [-3000, 9000]]), true); g.fillStyle = col; g.fill(b); g.strokeStyle = 'rgba(70,36,44,.7)'; g.lineWidth = 2.4 * LWK; g.stroke(polyPath(q)); hiLine(g, q.map(a => [a[0], a[1] + 12]), 2, .28); }
  for (let i = 0; i < 100; i++) triad(g, -1400 + h2(i, 41) * 12800, GY + 360 + h2(i, 42) * 1500, 2.4, .5, i);
  g.restore();
}
function drawTufts(g) { for (const [x, y, a, b] of WD.tufts) { if (!vis(x - 20, y - 40, x + 20, y)) continue; const h = 16 + a * 18, p = P2(q => { q.moveTo(x - 12, y); q.quadraticCurveTo(x - 10, y - h * .6, x - 14, y - h); q.quadraticCurveTo(x - 2, y - h * .5, x, y - h * 1.2); q.quadraticCurveTo(x + 4, y - h * .5, x + 14, y - h * .9); q.quadraticCurveTo(x + 8, y - h * .4, x + 12, y); q.closePath(); }); g.fillStyle = VERDI; g.fill(p); ink(g, p, 1.4); if (b > .6) triad(g, x, y - h - 4, 2.2, .9, a * 6); } }
function drawPalm(g, x, y, s, t) { if (!vis(x - 200 * s, y - 330 * s, x + 260 * s, y)) return; g.save(); g.translate(x, y); g.scale(s, s); const tr = P2(q => { q.moveTo(-12, 0); q.bezierCurveTo(-4, -80, 4, -140, 26, -220); q.lineTo(38, -216); q.bezierCurveTo(20, -140, 12, -80, 12, 0); q.closePath(); }); paint(g, tr, WOOD, WOOD_D, 4); ink(g, tr, 2);
  for (let k = 0; k < 7; k++) { const a = -Math.PI * (.02 + k * .16) + .03 * Math.sin(t * 1.6 + k), L = 110, ex = 32 + Math.cos(a) * L, ey = -220 + Math.sin(a) * L * .7 + 34, mx = 32 + Math.cos(a) * L * .55, my = -244 + Math.sin(a) * L * .55, nx = -(ey + 220) / L, ny = (ex - 32) / L, p = P2(q => { q.moveTo(32, -220); q.quadraticCurveTo(mx - nx * 16, my - ny * 16, ex, ey); q.quadraticCurveTo(mx + nx * 16, my + ny * 16, 32, -220); q.closePath(); }); paint(g, p, VERDI, VERDI_D, 4); ink(g, p, 1.8); }
  g.restore(); }
function drawOlive(g, x, y, s) {
  if (!vis(x - 130 * s, y - 260 * s, x + 130 * s, y)) return; g.save(); g.translate(x, y); g.scale(s, s);
  const tr = P2(q => { q.moveTo(-14, 0); q.bezierCurveTo(-10, -50, -26, -80, -6, -120); q.lineTo(8, -118); q.bezierCurveTo(-4, -80, 14, -40, 16, 0); q.closePath(); }); paint(g, tr, WOOD, WOOD_D, 4); ink(g, tr, 2);
  const cr = P2(q => { const n = 12; for (let k = 0; k <= n; k++) { const a = k / n * TAU, r = (k % 2 ? 58 : 72); const xx = Math.cos(a) * r * 1.3, yy = -150 + Math.sin(a) * r * .8; k ? q.lineTo(xx, yy) : q.moveTo(xx, yy); } q.closePath(); });
  paint(g, cr, VERDI, VERDI_D, 10); ink(g, cr, 2.2); const R = mulberry(5); for (let i = 0; i < 9; i++) triad(g, (R() - .5) * 140, -150 + (R() - .5) * 80, 2.4, .85, R() * 9);
  g.restore();
}
function drawSun(g, x, y, r, t) {
  for (let i = 0; i < 16; i++) { const a = i / 16 * TAU + t * .02, r1 = r * 1.12, r2 = r * (i % 2 ? 1.5 : 1.75), ray = P2(q => { q.moveTo(x + Math.cos(a - .08) * r1, y + Math.sin(a - .08) * r1); q.lineTo(x + Math.cos(a) * r2, y + Math.sin(a) * r2); q.lineTo(x + Math.cos(a + .08) * r1, y + Math.sin(a + .08) * r1); q.closePath(); });
    leaf(g, ray, [x - r2, y - r2, r2 * 2, r2 * 2], { lw: 1.6, rimW: 2 }); }
  const d = P2(q => q.arc(x, y, r, 0, TAU)); leaf(g, d, [x - r, y - r, 2 * r, 2 * r], { lw: 2.4, rimW: 5 }); pearls(g, x, y, r * .86, 22, 2.6, .85); gpush(x, y, r * 3, 1.2);
}
function drawMoon(g, x, y, r) { const p = P2(q => { q.arc(x, y, r, -Math.PI * .62, Math.PI * .62); q.bezierCurveTo(x + r * .55, y + r * .5, x + r * .55, y - r * .5, x + r * Math.cos(-Math.PI * .62), y + r * Math.sin(-Math.PI * .62)); q.closePath(); }); paint(g, p, '#f4f2ee', '#b9bccb', 8); ink(g, p, 2.6); pearls(g, x, y, r * 1.25, 24, 2.6, .8); }
const archQ = (q, x0, x1, yb, yt) => { const m = (x0 + x1) / 2, w = x1 - x0; q.moveTo(x0, yb); q.lineTo(x0, yt + w * .5); q.quadraticCurveTo(x0, yt + w * .05, m, yt); q.quadraticCurveTo(x1, yt + w * .05, x1, yt + w * .5); q.lineTo(x1, yb); q.closePath(); };
function tower(g, x, by, w, h, col, colD, roof, roofD, o = {}) {
  const tw = P2(q => q.rect(x - w / 2, by - h, w, h)); paint(g, tw, col, colD, 7); ink(g, tw, 2.2); hiLine(g, [[x - w / 2 + 7, by - 8], [x - w / 2 + 7, by - h + 8]], 2, .7);
  const rf = P2(q => { if (o.dome) { q.moveTo(x - w / 2 - 6, by - h); q.bezierCurveTo(x - w / 2 - 12, by - h - w * .7, x - 8, by - h - w * .8, x, by - h - w * 1.05); q.bezierCurveTo(x + 8, by - h - w * .8, x + w / 2 + 12, by - h - w * .7, x + w / 2 + 6, by - h); } else { q.moveTo(x - w / 2 - 10, by - h); q.lineTo(x, by - h - w * 1.1); q.lineTo(x + w / 2 + 10, by - h); } q.closePath(); });
  paint(g, rf, roof, roofD, 6); ink(g, rf, 2.2); pearlLine(g, [[x - w / 2, by - h - 4], [x + w / 2, by - h - 4]], 12, 2, .9);
  for (let k = 0; k < (o.win || 2); k++) { const wy = by - h + 34 + k * 62; if (wy > by - 70) break; const wd = P2(q => archQ(q, x - 10, x + 10, wy + 34, wy)); g.fillStyle = o.lit && (k + Math.round(x / 10)) % 3 ? '#f0b860' : ULTRA_D; g.fill(wd); ink(g, wd, 1.6); }
  if (o.fin) { const yy = by - h - w * 1.08 - 12, fn = P2(q => q.arc(x, yy, 13, 0, TAU)); leaf(g, fn, [x - 13, yy - 13, 26, 26], { lw: 1.6, rimW: 2 }); gpush(x, yy, 50, .9); }
}
function drawTown(g, list, st, lit) { for (const [x, w, h, c, d] of list) if (vis(x - 90, GY - 140 - h - 200, x + 90, GY)) tower(g, x, GY - 150, w, h, (x / 10) % 2 ? '#efe0d6' : '#e6d0c6', '#b7a196', COLS[c * 2 % 6][0], COLS[c * 2 % 6][1], { dome: d, win: 3, fin: d, lit }); }

// ---------------------------------------------------------------- Caesar's palace
function drawPalace(g, st) {
  if (!vis(200, DY - 1000, 1500, GY + 60)) return;
  const da = P2(q => q.rect(300, DY, 1000, GY - DY + 10)); paint(g, da, '#e6d6cc', '#b7a196', 10); ink(g, da, 2.4); pearlLine(g, [[320, DY + 16], [1280, DY + 16]], 18, 2.6, .9);
  const back = P2(q => archQ(q, KX - 260, KX + 260, DY, DY - 800)); paint(g, back, ULTRA, ULTRA_D, 14); ink(g, back, 2.6);
  g.save(); g.clip(back); for (let y = DY - 760, r = 0; y < DY; y += 92, r++) for (let x = KX - 240 + (r % 2) * 46; x < KX + 260; x += 92) { const p = P2(q => star8(q, x, y, 13, .45, 0, 8)); leaf(g, p, [x - 13, y - 13, 26, 26], { lw: 1.2, rimW: 1.5, dim: .5 }); } g.restore();
  leafCord(g, P2(q => archQ(q, KX - 246, KX + 246, DY, DY - 786)), 10, { ink: 2.2 }); gpush(KX, DY - 640, 200, .8);
  for (const cx of [KX - 300, KX + 300]) { const c = P2(q => q.rect(cx - 30, DY - 740, 60, 740)); paint(g, c, LILAC, LILAC_D, 8); ink(g, c, 2.4); hiLine(g, [[cx - 14, DY - 720], [cx - 14, DY - 20]], 2.2, .7);
    const cap = P2(q => { q.moveTo(cx - 48, DY - 740); q.lineTo(cx + 48, DY - 740); q.lineTo(cx + 32, DY - 702); q.lineTo(cx - 32, DY - 702); q.closePath(); }); leaf(g, cap, [cx - 48, DY - 742, 96, 42], { lw: 1.8, rimW: 2 }); }
  const lint = P2(q => { q.moveTo(KX - 350, DY - 740); q.lineTo(KX + 350, DY - 740); q.lineTo(KX + 350, DY - 800); q.quadraticCurveTo(KX, DY - 940, KX - 350, DY - 800); q.closePath(); }); paint(g, lint, ROSE, ROSE_D, 8); ink(g, lint, 2.4); pearlLine(g, [[KX - 340, DY - 756], [KX + 340, DY - 756]], 16, 2.4, .9);
  // an eagle standard (painted, not gold) and the throne chair
  const tb = P2(q => { q.moveTo(KX - 80, DY); q.lineTo(KX - 80, DY - 360); q.quadraticCurveTo(KX - 50, DY - 410, KX - 20, DY - 360); q.lineTo(KX - 20, DY - 60); q.lineTo(KX + 60, DY - 60); q.lineTo(KX + 60, DY); q.closePath(); });
  paint(g, tb, '#7a3a72', '#4a1e46', 9); ink(g, tb, 2.4); pearlLine(g, [[KX - 68, DY - 350], [KX - 68, DY - 20]], 14, 2.4, .9);
  leafCord(g, P2(q => { q.moveTo(KX - 74, DY - 330); q.quadraticCurveTo(KX - 50, DY - 380, KX - 26, DY - 330); }), 8, { ink: 2 });
  for (const lx of [KX - 74, KX + 52]) { const lg = P2(q => q.rect(lx - 6, DY - 60, 14, 60)); leaf(g, lg, [lx - 6, DY - 60, 14, 60], { lw: 1.6, rimW: 2 }); }
  // a scribe's table at the side
  const tbl = P2(q => q.rect(1050, DY - 110, 200, 20)); paint(g, tbl, WOOD, WOOD_D, 4); ink(g, tbl, 2); for (const lx of [1066, 1230]) { const l = P2(q => q.rect(lx - 6, DY - 90, 12, 90)); paint(g, l, WOOD, WOOD_D, 2); ink(g, l, 1.6); }
}
function throneArm(g) { const a = P2(q => { q.moveTo(KX - 40, DY - 50); q.lineTo(KX + 66, DY - 50); q.lineTo(KX + 66, DY - 80); q.lineTo(KX - 40, DY - 80); q.closePath(); });
  paint(g, a, '#7a3a72', '#4a1e46', 4); ink(g, a, 2); pearlLine(g, [[KX - 34, DY - 65], [KX + 50, DY - 65]], 10, 2, .9);
  const kn = P2(q => q.arc(KX + 70, DY - 72, 12, 0, TAU)); leaf(g, kn, [KX + 58, DY - 84, 24, 24], { lw: 1.6, rimW: 2, dim: .3 }); gpush(KX + 70, DY - 72, 30, .7); }
function drawScroll(g, x, y, k, seal, w0 = 120) {
  if (k <= 0) return; const w = w0 * k, h = 78;
  const sh = P2(q => q.rect(x - w / 2, y - h / 2, w, h)); paint(g, sh, VELL, '#c9b386', 5); ink(g, sh, 1.8);
  g.strokeStyle = 'rgba(74,44,22,.75)'; g.lineWidth = 2; for (let j = 0; j < 4; j++) { g.beginPath(); g.moveTo(x - w / 2 + 12, y - 24 + j * 14); g.lineTo(x + w / 2 - 12 - (j === 3 ? 30 : 0), y - 24 + j * 14); g.stroke(); }
  for (const sx of [-1, 1]) { const r = P2(q => q.rect(x + sx * w / 2 - 7, y - h / 2 - 8, 14, h + 16)); paint(g, r, '#dccaa0', '#b39c6c', 3); ink(g, r, 1.6); }
  if (seal > 0) { const c = P2(q => q.arc(x + w / 2 - 22, y + 24, 11 * seal, 0, TAU)); paint(g, c, VERM, VERM_D, 3); ink(g, c, 1.4); }
}
// the decree up close: a sheet of vellum, an initial in gold, the lines written, a vermilion seal pressed
function drawDecree(g, D) {
  const { x, y, k, seal } = D, w = 520, h = 360; drawDesk(g, x, y);
  const sh = P2(q => q.rect(x - w / 2, y - h / 2, w, h)); paint(g, sh, VELL, '#c9b386', 14); ink(g, sh, 2.4);
  const ini = P2(q => q.rect(x - w / 2 + 36, y - h / 2 + 36, 96, 96)); leaf(g, ini, [x - w / 2 + 36, y - h / 2 + 36, 96, 96], { lw: 2, rimW: 3, scale: .4 }); gpush(x - w / 2 + 84, y - h / 2 + 84, 120, 1);
  g.save(); g.font = '78px Uncial'; g.textAlign = 'center'; g.fillStyle = VERM; g.fillText('C', x - w / 2 + 84, y - h / 2 + 112); g.restore();
  g.strokeStyle = 'rgba(74,44,22,.85)'; g.lineWidth = 3; g.lineCap = 'round';
  for (let j = 0; j < 8; j++) { const ly = y - h / 2 + 60 + j * 34, lx0 = j < 3 ? x - w / 2 + 156 : x - w / 2 + 36, lx1 = x + w / 2 - 36 - (j === 7 ? 160 : 0), u = clamp(k * 8 - j); if (u <= 0) continue; g.beginPath(); g.moveTo(lx0, ly); g.lineTo(lerp(lx0, lx1, u), ly); g.stroke(); }
  if (seal > 0) { const r = 44 * (1 + .25 * (1 - popS(seal))), c = P2(q => { for (let a = 0; a <= TAU + .01; a += TAU / 18) { const rr = r * (1 + .08 * Math.sin(a * 5)); a ? q.lineTo(x + w / 2 - 90 + Math.cos(a) * rr, y + h / 2 - 60 + Math.sin(a) * rr) : q.moveTo(x + w / 2 - 90 + rr, y + h / 2 - 60); } q.closePath(); });
    paint(g, c, VERM, VERM_D, 8); ink(g, c, 2.2); g.strokeStyle = VERM_D; g.lineWidth = 3; g.beginPath(); g.arc(x + w / 2 - 90, y + h / 2 - 60, r * .6, 0, TAU); g.stroke(); g.save(); g.font = '40px Uncial'; g.textAlign = 'center'; g.fillStyle = VERM_D; g.fillText('A', x + w / 2 - 90, y + h / 2 - 46); g.restore(); }
}
function drawDesk(g, x, y) {   // a wooden table top seen from above, for the close-ups of writing
  const d = P2(q => q.rect(x - 1300, y - 900, 2600, 1800)); paint(g, d, '#7a4c2a', WOOD_D, 30); g.save(); g.clip(d); g.strokeStyle = 'rgba(60,34,16,.6)'; g.lineWidth = 3;
  for (let k = 0; k < 30; k++) { const yy = y - 900 + k * 62; g.beginPath(); g.moveTo(x - 1300, yy); for (let xx = -1300; xx <= 1300; xx += 100) g.lineTo(x + xx, yy + 8 * Math.sin(xx / 170 + k)); g.stroke(); } g.restore();
  for (let i = 0; i < 30; i++) triad(g, x - 1200 + h2(i, 61) * 2400, y - 800 + h2(i, 62) * 1600, 2.4, .3, i);
}
// a register book: the names written one by one (todos iam alistar-se)
function drawBook(g, B, t) {
  const { x, y, k } = B, w = 300, h = 210; drawDesk(g, x, y);
  for (const sd of [-1, 1]) { const p = P2(q => { q.moveTo(x, y - h / 2 + 10); q.quadraticCurveTo(x + sd * w * .5, y - h / 2 - 12, x + sd * w, y - h / 2); q.lineTo(x + sd * w, y + h / 2); q.quadraticCurveTo(x + sd * w * .5, y + h / 2 - 12, x, y + h / 2 + 10); q.closePath(); }); paint(g, p, VELL, '#c9b386', 10); ink(g, p, 2.2); }
  g.strokeStyle = 'rgba(74,44,22,.85)'; g.lineWidth = 2.6; g.lineCap = 'round';
  const n = 12, done = k * n; for (let j = 0; j < n; j++) { const sd = j < 6 ? -1 : 1, row = j % 6, ly = y - h / 2 + 36 + row * 30, x0 = sd < 0 ? x - w + 30 : x + 30, len = 150 + 80 * h2(j, 3), u = clamp(done - j); if (u <= 0) continue; g.beginPath(); g.moveTo(x0, ly); for (let s = 0; s <= 1.001; s += .1) g.lineTo(x0 + len * s * u, ly + 3 * Math.sin(s * 20 + j)); g.stroke(); }
  for (const sd of [-1, 1]) { const ix = sd < 0 ? x - w + 22 : x + 22, ip = P2(q => q.rect(ix - 2, y - h / 2 + 18, 22, 22)); leaf(g, ip, [ix - 2, y - h / 2 + 18, 22, 22], { lw: 1.4, rimW: 1.5, scale: .3 }); }
  const j = Math.min(n - 1, Math.floor(done)), sd = j < 6 ? -1 : 1, row = j % 6, px = (sd < 0 ? x - w + 30 : x + 30) + (150 + 80 * h2(j, 3)) * clamp(done - j), py = y - h / 2 + 36 + row * 30;
  const quill = P2(q => { q.moveTo(px, py); q.quadraticCurveTo(px + 40, py - 90, px + 150, py - 210); q.quadraticCurveTo(px + 90, py - 110, px + 6, py - 4); q.closePath(); }); paint(g, quill, '#f4f2ee', '#b9bccb', 5); ink(g, quill, 1.8);
  g.strokeStyle = 'rgba(150,140,120,.8)'; g.lineWidth = 1.4; for (let s = .3; s < 1; s += .1) { g.beginPath(); g.moveTo(px + 150 * s * .7, py - 210 * s * .7); g.lineTo(px + 150 * s * .7 + 16, py - 210 * s * .7 + 4); g.stroke(); }
}

// ---------------------------------------------------------------- Bethlehem: the inn and the stable
function drawInn(g, st, t) {
  if (!vis(INN - 420, GY - 980, INN + 420, GY + 60)) return;
  const x0 = INN - 320, x1 = INN + 320, top = GY - 560, lit = st.night0 ? 1 : 0;
  const base = P2(q => q.rect(x0, top, x1 - x0, 560)); paint(g, base, '#efe0d6', '#b7a196', 10); ink(g, base, 2.4);
  g.strokeStyle = 'rgba(150,110,100,.55)'; g.lineWidth = 2.2; for (let y = top + 70; y < GY; y += 70) { g.beginPath(); g.moveTo(x0 + 10, y); g.lineTo(x1 - 10, y); g.stroke(); }
  const roof = P2(q => { q.moveTo(x0 - 60, top); q.lineTo(INN - 200, top - 210); q.lineTo(INN + 200, top - 210); q.lineTo(x1 + 60, top); q.closePath(); }); paint(g, roof, VERDI, VERDI_D, 10); ink(g, roof, 2.6);
  g.save(); g.clip(roof); g.strokeStyle = rgba(VERDI_D, .8); g.lineWidth = 2.4; for (let y = top - 190; y < top; y += 30) { g.beginPath(); g.moveTo(x0 - 80, y); g.lineTo(x1 + 80, y); g.stroke(); } g.restore();
  pearlLine(g, [[x0 - 40, top - 8], [x1 + 40, top - 8]], 16, 2.4, .9);
  // windows: lit and full (heads in every window)
  for (const [wx, wy] of [[INN - 210, top + 60], [INN, top + 60], [INN + 210, top + 60], [INN - 210, top + 270]]) { const wd = P2(q => archQ(q, wx - 48, wx + 48, wy + 150, wy)); g.fillStyle = lit ? '#f0b860' : '#c9a070'; g.fill(wd); g.save(); g.clip(wd);
      for (let i = 0; i < 3; i++) { const hx = wx - 30 + i * 30, hy = wy + 110 + 6 * Math.sin(i * 2 + wx), h = P2(q => { q.arc(hx, hy, 13, 0, TAU); q.rect(hx - 18, hy + 10, 36, 50); }); g.fillStyle = '#5a3a40'; g.fill(h); }
      g.restore(); ink(g, wd, 2); leafCord(g, P2(q => archQ(q, wx - 56, wx + 56, wy + 158, wy - 8)), 5, { ink: 1.6 }); }
  // the door
  const dx0 = INN + 120, dx1 = INN + 260, dt = GY - 300, door = P2(q => archQ(q, dx0, dx1, GY, dt)); g.fillStyle = lit ? '#e8a050' : '#5a3a2a'; g.fill(door); ink(g, door, 2.4);
  const op = st.innDoor || 0, leafD = P2(q => { q.moveTo(dx0, GY); q.lineTo(dx0, dt + 70); q.quadraticCurveTo(dx0 + 4, dt + 6, (dx0 + dx1) / 2, dt); q.lineTo((dx0 + dx1) / 2 + (dx1 - dx0) / 2 * (1 - op), dt); q.lineTo(dx0 + (dx1 - dx0) * (1 - .8 * op), GY); q.closePath(); });
  if (op < .98) { const dl = P2(q => q.rect(dx0 + (dx1 - dx0) * .8 * op, dt, (dx1 - dx0) * (1 - .8 * op), GY - dt)); g.save(); g.clip(door); paint(g, dl, WOOD, WOOD_D, 5); g.strokeStyle = WOOD_D; g.lineWidth = 3; for (let k = 1; k < 4; k++) { const xx = dx0 + (dx1 - dx0) * (.8 * op + (1 - .8 * op) * k / 4); g.beginPath(); g.moveTo(xx, dt); g.lineTo(xx, GY); g.stroke(); } g.restore(); ink(g, door, 2.4); }
  // a lamp over the door and a sign
  drawLampSmall(g, INN + 70, top + 300, t); if (lit) gpush(INN + 70, top + 280, 60, 1);
}
function drawLampSmall(g, x, y, t) {
  const b = P2(q => { q.moveTo(x - 20, y - 10); q.quadraticCurveTo(x, y + 16, x + 20, y - 10); q.closePath(); }); leaf(g, b, [x - 20, y - 12, 40, 24], { lw: 1.4, rimW: 2, dim: .1 });
  const f = P2(q => { const sw = 3 * Math.sin(t * 9 + x); q.moveTo(x - 6, y - 10); q.quadraticCurveTo(x - 7, y - 26, x + sw, y - 38); q.quadraticCurveTo(x + 7, y - 24, x + 6, y - 10); q.closePath(); }); paint(g, f, VERM_L, VERM, 3); ink(g, f, 1.3); gpush(x, y - 16, 40, 1);
}
// the stable: a shed of beams and a thatched roof built against a rock spire; straw on the floor
function drawStable(g, st, t) {
  if (!vis(ST - 700, GY - 1200, ST + 700, GY + 80)) return;
  const rock = P2(q => { q.moveTo(ST - 660, GY + 20); q.lineTo(ST - 600, GY - 520); q.lineTo(ST - 540, GY - 520); q.lineTo(ST - 500, GY - 760); q.lineTo(ST - 420, GY - 760); q.lineTo(ST - 340, GY - 1080); q.lineTo(ST - 250, GY - 1060); q.lineTo(ST - 160, GY - 820); q.lineTo(ST - 80, GY - 830); q.lineTo(ST + 40, GY - 640); q.lineTo(ST + 460, GY - 600); q.lineTo(ST + 560, GY - 420); q.lineTo(ST + 640, GY + 20); q.closePath(); });
  paint(g, rock, '#cbb6cf', '#8f7aa0', 26); ink(g, rock, 2.8); hiLine(g, [[ST - 590, GY - 500], [ST - 520, GY - 740], [ST - 350, GY - 1060]], 2.6, .8);
  for (const [x, y] of [[ST - 420, GY - 640], [ST - 260, GY - 900], [ST + 300, GY - 520], [ST - 560, GY - 300]]) triad(g, x, y, 2.8, .85, x);
  // the hollow of the stable: deep blue-violet shadow, the warm light of a lamp when it burns
  const cave = P2(q => { q.moveTo(ST - 420, GY + 10); q.lineTo(ST - 420, GY - 420); q.lineTo(ST + 420, GY - 420); q.lineTo(ST + 420, GY + 10); q.closePath(); });
  paint(g, cave, '#3a3466', '#241f48', 22); ink(g, cave, 2.4);
  if (st.lampOn) { g.save(); g.clip(cave); const rg = g.createRadialGradient(ST + 40, GY - 260, 20, ST + 40, GY - 200, 560); rg.addColorStop(0, `rgba(240,170,90,${.55 * st.lampOn})`); rg.addColorStop(1, 'rgba(120,70,60,0)'); g.fillStyle = rg; g.fillRect(ST - 420, GY - 420, 840, 440); g.restore(); }
  g.save(); g.clip(cave); for (let y = GY - 380; y < GY; y += 60) for (let x = ST - 400 + ((y / 60) % 2) * 30; x < ST + 420; x += 60) triad(g, x, y, 2, .25, x + y); g.restore();
  // posts, beam and roof of thatch
  for (const px of [ST - 420, ST + 420]) { const p = P2(q => q.rect(px - 18, GY - 440, 36, 450)); paint(g, p, WOOD, WOOD_D, 6); ink(g, p, 2.2); hiLine(g, [[px - 8, GY - 420], [px - 8, GY - 10]], 2, .6); }
  const roof = P2(q => { q.moveTo(ST - 520, GY - 400); q.lineTo(ST - 380, GY - 560); q.lineTo(ST + 420, GY - 600); q.lineTo(ST + 560, GY - 420); q.closePath(); }); paint(g, roof, OCHRE, OCHRE_D, 12); ink(g, roof, 2.6);
  g.save(); g.clip(roof); g.strokeStyle = rgba(OCHRE_D, .9); g.lineWidth = 2.6; for (let k = 0; k < 40; k++) { const x = ST - 540 + k * 28; g.beginPath(); g.moveTo(x, GY - 620); g.lineTo(x + 30, GY - 390); g.stroke(); } g.restore();
  pearlLine(g, [[ST - 500, GY - 412], [ST + 540, GY - 432]], 18, 2.4, .9);
  // the straw floor
  const fl = P2(q => { q.moveTo(ST - 400, GY + 10); q.quadraticCurveTo(ST, GY - 40, ST + 400, GY + 10); q.closePath(); }); paint(g, fl, OCHRE_L, OCHRE, 6); ink(g, fl, 1.8);
  g.strokeStyle = OCHRE_D; g.lineWidth = 2; for (let i = 0; i < 40; i++) { const x = ST - 380 + h2(i, 51) * 760, y = GY - 4 - h2(i, 52) * 18, a = h2(i, 53) - .5; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 30 * Math.cos(a), y + 10 * Math.sin(a)); g.stroke(); }
  if (st.lampOn) { const x = ST + 60, y = GY - 330; g.strokeStyle = INK; g.lineWidth = 2; g.beginPath(); g.moveTo(x, GY - 420); g.lineTo(x, y - 10); g.stroke(); drawLampSmall(g, x, y, t); }
}
// the manger: a wooden trough on crossed legs, heaped with straw; the child lies in it
function drawManger(g, x, y, child, t, au = .1) {
  for (const sd of [-1, 1]) { const l = P2(q => { q.moveTo(x + sd * 110, y - 120); q.lineTo(x + sd * 70, y); q.lineTo(x + sd * 56, y); q.lineTo(x + sd * 96, y - 120); q.closePath(); }); paint(g, l, WOOD, WOOD_D, 3); ink(g, l, 1.8);
    const l2 = P2(q => { q.moveTo(x + sd * 60, y - 120); q.lineTo(x + sd * 110, y); q.lineTo(x + sd * 124, y); q.lineTo(x + sd * 74, y - 120); q.closePath(); }); paint(g, l2, WOOD_D, '#2a1a0c', 2); ink(g, l2, 1.8); }
  const straw = P2(q => { q.moveTo(x - 140, y - 150); for (let k = 0; k <= 14; k++) q.lineTo(x - 140 + k * 20, y - 162 - 10 * Math.abs(Math.sin(k * 1.7))); q.lineTo(x + 140, y - 150); q.closePath(); }); paint(g, straw, OCHRE_L, OCHRE, 4); ink(g, straw, 1.6);
  if (child) drawChild(g, x + 4, y - 168, 1, t, au);
  const tr = P2(q => { q.moveTo(x - 150, y - 160); q.lineTo(x + 150, y - 160); q.lineTo(x + 120, y - 96); q.lineTo(x - 120, y - 96); q.closePath(); }); paint(g, tr, WOOD, WOOD_D, 6); ink(g, tr, 2.2);
  g.strokeStyle = WOOD_D; g.lineWidth = 2.4; for (const yy of [y - 140, y - 118]) { g.beginPath(); g.moveTo(x - 140 + (yy - y + 160) * .45, yy); g.lineTo(x + 140 - (yy - y + 160) * .45, yy); g.stroke(); }
  hiLine(g, [[x - 140, y - 156], [x + 140, y - 156]], 2, .55);
  g.strokeStyle = OCHRE; g.lineWidth = 2.2; for (let i = 0; i < 10; i++) { const sx = x - 130 + i * 28; g.beginPath(); g.moveTo(sx, y - 158); g.lineTo(sx + 8 * Math.sin(i * 3), y - 130); g.stroke(); }
}
// the child, wrapped in cloths: a swaddled body, bands across it, a small face, a gold aureole behind the head
function drawChild(g, x, y, s, t, au = .1, wrap = 1) {
  g.save(); g.translate(x, y); g.scale(s, s);
  const hx = 50, hy = -12, ar = P2(q => q.arc(hx + 4, hy - 4, 40, 0, TAU)); leaf(g, ar, [hx - 36, hy - 44, 80, 80], { lw: 2.2, rimW: 3, dim: au, scale: .34 });
  g.strokeStyle = VERM; g.lineWidth = 4.5; g.lineCap = 'butt'; for (const a of [-Math.PI / 2, 0, Math.PI]) { g.beginPath(); g.moveTo(hx + 4 + Math.cos(a) * 20, hy - 4 + Math.sin(a) * 20); g.lineTo(hx + 4 + Math.cos(a) * 35, hy - 4 + Math.sin(a) * 35); g.stroke(); }
  pearls(g, hx + 4, hy - 4, 36, 24, 1.7, .95);
  const q0 = new DOMPoint(hx + 4, hy - 4).matrixTransform(g.getTransform()); void q0;
  const body = P2(q => { q.moveTo(-70, -6); q.bezierCurveTo(-74, -30, -30, -34, 20, -28); q.bezierCurveTo(44, -26, 50, 8, 26, 12); q.bezierCurveTo(-20, 16, -66, 16, -70, -6); q.closePath(); });
  paint(g, body, '#f6f1e6', '#c9bfa8', 6); ink(g, body, 2);
  g.save(); g.clip(body); g.strokeStyle = '#c9bfa8'; g.lineWidth = 3; for (let k = 0; k < Math.ceil(6 * wrap - .01); k++) { g.beginPath(); g.moveTo(-70 + k * 18, 20); g.lineTo(-50 + k * 18, -36); g.stroke(); } g.restore();
  hiLine(g, [[-60, -18], [10, -26]], 2, .8);
  const face = P2(q => q.ellipse(hx, hy, 17, 15, 0, 0, TAU)); paint(g, face, SKIN, SKIN_D, 3); ink(g, face, 1.8);
  const hr = P2(q => { q.moveTo(hx - 16, hy - 4); q.bezierCurveTo(hx - 14, hy - 20, hx + 8, hy - 20, hx + 14, hy - 10); q.bezierCurveTo(hx + 4, hy - 12, hx - 6, hy - 10, hx - 16, hy - 4); q.closePath(); }); paint(g, hr, '#7a4518', '#4a2a10', 2); ink(g, hr, 1.2);
  g.strokeStyle = '#2f1d12'; g.lineWidth = 1.6; g.beginPath(); g.moveTo(hx + 1, hy + 1); g.quadraticCurveTo(hx + 5, hy + 3, hx + 9, hy + 1); g.stroke();
  g.fillStyle = 'rgba(217,122,138,.4)'; g.beginPath(); g.arc(hx - 4, hy + 6, 4, 0, TAU); g.fill();
  g.restore();
  gpush(x + (hx + 4) * s, y + (hy - 4) * s, 70 * s, 1.1);
}
// cloth being wound round the child in Mary's hands (close-up)
function drawSwaddle(g, x, y, k, t, s = 1) {   // the cloth wound band by band; a loose end hangs until the last turn
  drawChild(g, x, y, s, t, .15, k);
  if (k < 1) { g.save(); g.translate(x, y); g.scale(s, s); const a = 1 - k, tail = P2(q => { q.moveTo(-70 + 120 * k, -30); q.bezierCurveTo(-60 + 120 * k, 10 + 40 * a, -90 + 100 * k, 40 + 60 * a, -110 + 60 * k, 60 + 70 * a); q.lineTo(-128 + 60 * k, 52 + 70 * a); q.bezierCurveTo(-104 + 100 * k, 34 + 60 * a, -78 + 120 * k, 4 + 40 * a, -86 + 120 * k, -26); q.closePath(); });
    paint(g, tail, '#f6f1e6', '#c9bfa8', 4); ink(g, tail, 1.8); g.restore(); }
}

// ---------------------------------------------------------------- the fields of the shepherds
function drawFire(g, x, y, t, k = 1) {
  for (const [a, l] of [[-.3, 110], [.3, 110], [0, 90]]) { const lg = P2(q => { q.save ? 0 : 0; const c = Math.cos(a), s = Math.sin(a); q.moveTo(x - c * l / 2 - s * 10, y - 10 + s * l / 2 - c * 10 * 0); q.lineTo(x + c * l / 2 - s * 10, y - 10 - s * l / 2); q.lineTo(x + c * l / 2 + s * 10, y + 4 - s * l / 2); q.lineTo(x - c * l / 2 + s * 10, y + 4 + s * l / 2); q.closePath(); }); paint(g, lg, WOOD, WOOD_D, 3); ink(g, lg, 1.6); }
  for (let i = 0; i < 6; i++) { const c = P2(q => q.arc(x - 50 + i * 20, y + 6, 12, Math.PI, 0)); paint(g, c, '#a9a39a', '#6e6a64', 2); ink(g, c, 1.4); }
  if (k <= 0) return;
  for (let i = 0; i < 5; i++) { const fx = x - 36 + i * 18, h = (60 + 40 * Math.sin(i * 2.1) + 14 * Math.sin(t * 9 + i * 1.7)) * k, sw = 8 * Math.sin(t * 7 + i), f = P2(q => { q.moveTo(fx - 14, y - 10); q.quadraticCurveTo(fx - 16, y - h * .6, fx + sw, y - h); q.quadraticCurveTo(fx + 16, y - h * .55, fx + 14, y - 10); q.closePath(); });
    paint(g, f, i % 2 ? VERM : VERM_L, VERM_D, 3); ink(g, f, 1.4); const tip = P2(q => { q.moveTo(fx - 5, y - h * .55); q.quadraticCurveTo(fx - 5, y - h * .8, fx + sw, y - h + 4); q.quadraticCurveTo(fx + 6, y - h * .78, fx + 5, y - h * .55); q.closePath(); }); leaf(g, tip, [fx - 8, y - h, 16, h * .5], { lw: 1, rimW: 1, scale: .3 }); }
  gpush(x, y - 50, 90, 1);
}
function drawSheepS(g, S, t, lit) { if (!vis(S.x - 60 * S.s, S.y - 70 * S.s, S.x + 60 * S.s, S.y + 4)) return; g.save(); g.translate(S.x, S.y); g.scale(S.s, S.s); drawSheep(g, 0, 0, S.dir, 1, S.mv ? t + S.ph : S.ph * 0); g.restore(); }
// the angel: gold wings, a white robe, an aureole; painted in layers (lay 0..1)
function drawWingsG(g, F) {   // two gold wings, one each side of the body, raised
  const s = (F.s || 1) * .62, S1 = F.s || 1, shx = F.x, shy = F.y - 176 * S1, sp = F.wing ?? 1, fl = F.flap || 0;
  for (const k of [1, -1]) { const d = k, w = P2(q => { q.moveTo(shx + d * 4 * s, shy + 14 * s); q.bezierCurveTo(shx + d * 60 * s, shy - (110 + 30 * sp + 20 * fl) * s, shx + d * 150 * s, shy - (190 + 40 * sp + 30 * fl) * s, shx + d * 200 * s, shy - (200 + 30 * fl) * s);
      q.bezierCurveTo(shx + d * 180 * s, shy - 90 * s, shx + d * 120 * s, shy + 60 * s, shx + d * 26 * s, shy + 150 * s); q.closePath(); });
    leaf(g, w, [shx - 260 * s, shy - 260 * s, 520 * s, 440 * s], { lw: 2.2, rimW: 4, dim: F.wdim ?? Math.max(DIM, .35), scale: .5 * s });
    g.save(); g.clip(w); g.strokeStyle = 'rgba(92,48,4,.6)'; g.lineWidth = 2.4; for (let j = 0; j < 7; j++) { g.beginPath(); g.moveTo(shx + d * 20 * s, shy + (120 - j * 14) * s); g.quadraticCurveTo(shx + d * (80 + j * 8) * s, shy - (30 + j * 20) * s, shx + d * (150 + j * 6) * s, shy - (110 + j * 12) * s); g.stroke(); } g.restore();
    pearlLine(g, [[shx + d * 30 * s, shy + 130 * s], [shx + d * 120 * s, shy - 40 * s], [shx + d * 190 * s, shy - 190 * s]], 16 * s, 2, .85);
    gpush(shx + d * 110 * s, shy - 90 * s, 160 * s, .9); }
}
function angel(o = {}) { const F = { ...ANGEL, dir: -1, armF: [.4, .5], armB: [-.2, .4], ...o }; F.angel = true; F.aureole = true; F.auDim = o.auDim ?? .05; return F; }
function drawAngelFig(g, F) {
  const lay = F.lay ?? 1; if (lay <= 0) return null;
  const k1 = clamp(lay * 2), save = g.globalAlpha;
  g.globalAlpha = save * k1; drawWingsG(g, F); g.globalAlpha = save;
  const r = drawFig(g, { ...F, lay: clamp(lay * 1.3 - .3) });
  if (r) { withM(g, r, () => { const hem = P2(q => { q.moveTo(-44, -6); q.quadraticCurveTo(2, 4, 48, -6); }); leafCord(g, hem, 6, { ink: 1.6 }); leafCord(g, P2(q => { q.moveTo(-18, -178); q.quadraticCurveTo(4, -168, 22, -178); }), 5, { ink: 1.4 }); }); }
  return r;
}

// ---------------------------------------------------------------- people
const lik = (tx, ty, sh = -168) => { tx -= 6; ty -= sh; const d = clamp(Math.hypot(tx, ty), 14, 87.4), phi = Math.atan2(tx, ty), al = Math.acos(clamp((46 * 46 + d * d - 42 * 42) / (92 * d), -1, 1)), a1 = phi - al, e = [Math.sin(a1) * 46, Math.cos(a1) * 46], q = [Math.sin(phi) * d, Math.cos(phi) * d]; return [a1, Math.atan2(q[0] - e[0], q[1] - e[1]) - a1]; };
const withM = (g, r, fn) => { g.save(); g.transform(r.M.a, r.M.b, r.M.c, r.M.d, r.M.e, r.M.f); fn(); g.restore(); };
function hat(g, r, kind, col, dy = 0) {
  withM(g, r, () => { g.translate(0, dy);
    if (kind === 'cap') { const p = P2(q => { q.moveTo(-19, -214); q.lineTo(-14, -262); q.quadraticCurveTo(4, -272, 20, -262); q.lineTo(24, -214); q.quadraticCurveTo(2, -222, -19, -214); q.closePath(); }); paint(g, p, col[0], col[1], 5); ink(g, p, 2.2); pearlLine(g, [[-16, -222], [22, -222]], 7, 1.8, .9); }
    else if (kind === 'hood') { const p = P2(q => { q.moveTo(-24, -170); q.bezierCurveTo(-32, -236, -14, -258, 6, -256); q.bezierCurveTo(26, -255, 30, -238, 26, -222); q.quadraticCurveTo(4, -236, -12, -214); q.bezierCurveTo(-16, -196, -14, -184, -10, -170); q.closePath(); }); paint(g, p, col[0], col[1], 5); ink(g, p, 2.2); }
    else if (kind === 'veil') { const p = P2(q => { q.moveTo(-30, -150); q.bezierCurveTo(-40, -230, -16, -262, 8, -258); q.bezierCurveTo(26, -256, 30, -240, 24, -226); q.quadraticCurveTo(6, -240, -10, -224); q.bezierCurveTo(-18, -206, -20, -180, -16, -150); q.closePath(); }); paint(g, p, col[0], col[1], 6); ink(g, p, 2.2); leafCord(g, P2(q => { q.moveTo(24, -226); q.quadraticCurveTo(6, -240, -10, -224); q.bezierCurveTo(-18, -206, -20, -180, -16, -152); }), 4, { ink: 1.4 }); }
    else if (kind === 'laurel') { for (let k = 0; k < 9; k++) { const a = -2.9 + k * .38, p = P2(q => q.ellipse(4 + Math.cos(a) * 21, -212 + Math.sin(a) * 17, 8, 3.6, a + 1.57, 0, TAU)); leaf(g, p, [-30, -240, 70, 50], { lw: 1.2, rimW: 1.2, scale: .3 }); } } });
  if (kind === 'laurel') { const q = new DOMPoint(4, -226).matrixTransform(r.M); gpush(q.x, q.y, 40, .9); }
}
function belly(g, r, F) { withM(g, r, () => { const b = P2(q => { q.moveTo(18, -150); q.bezierCurveTo(44, -140, 46, -92, 20, -76); q.closePath(); }); paint(g, b, F.tun[0], F.tun[1], 5); ink(g, b, 2); }); }
function joseph(o = {}) { const F = { ...JOSEPH, dir: 1, armF: [.4, .5], armB: [-.15, .3], ...o }; return F; }
function mary(o = {}) { const F = { ...MARY, dir: 1, armF: lik(24, -130), armB: [-.15, .3], hat: 'veil', hatc: [ULTRA, ULTRA_D], ...o }; const prev = o.after; F.after = (g, r) => { if (o.preg) belly(g, r, F); if (prev) prev(g, r); }; return F; }
function caesar(o = {}) { return { ...CAESAR, dir: 1, armF: [.4, .5], armB: [-.1, .3], hat: 'laurel', ...o }; }
function herald(o) { const F = { tun: COLS[5], cloak: [VERM_D, '#5a1208'], long: true, hem: -16, hair: '#3a2416', beard: '#3a2416', s: 1.05, dir: -1, armB: [-.2, .4], hat: 'cap', hatc: COLS[3], ...o };
  F.after = (g, r) => { if (o.scroll) { const q = new DOMPoint(...(o.scrollAt || [40, -150])).matrixTransform(r.M); drawScroll(g, q.x, q.y, o.scroll, 1, o.scrollW || 120); } }; return F; }
function scribe(o) { return { tun: COLS[2], long: true, hem: -12, hair: '#2a1a10', beard: '#2a1a10', s: 1.0, dir: -1, armF: [.9, .7], armB: [.3, .5], hat: 'cap', hatc: COLS[0], ...o }; }
function shepherd(i, o) { const T = [ROUGH, BURL, FLEECE][i % 3]; return { tun: T, cloak: i === 1 ? [FLEECE[0], FLEECE[1]] : null, hair: ['#5a3418', '#a9a39a', '#3a2416'][i % 3], beard: i !== 2 ? ['#5a3418', '#a9a39a', null][i % 3] : null, legs: SKIN, bare: true, s: [1.04, 1.08, .96][i % 3], armF: [.6, .5], armB: [-.2, .4], hat: i === 2 ? null : 'hood', hatc: [COLS[4], ['#8a7a6a', '#5a4a3a'], null][i % 3], staff: i !== 2, dir: 1, ...o }; }
function traveller(i, o) { return { tun: COLS[(i * 3 + 1) % 6], cloak: i % 2 ? [COLS[(i + 3) % 6][0], COLS[(i + 3) % 6][1]] : null, hair: HAIR[(i * 2) % 5], beard: i % 3 ? HAIR[(i * 2) % 5] : null, long: i % 3 === 1, hem: -14, s: .95 + .1 * h2(i, 2), dir: 1, armF: [.4, .5], armB: [-.2, .4], hat: ['hood', null, 'cap'][i % 3], hatc: COLS[(i + 4) % 6], staff: i % 2 === 0, basket: i % 3 === 2, ...o }; }
function keeper(o) { return { tun: COLS[4], long: false, hair: '#2a1a10', beard: '#2a1a10', s: 1.04, dir: -1, armF: [.4, .5], armB: [-.2, .4], hat: 'cap', hatc: COLS[1], ...o }; }
function drawFigA(g, F) { const r = F.angel ? drawAngelFig(g, F) : drawFig(g, F); if (!r) return r; if (F.hat) hat(g, r, F.hat, F.hatc, F.kneel > .5 ? 48 : 0); if (F.after) F.after(g, r); return r; }

// ---------------------------------------------------------------- the heaven opened
function drawHeaven(g, Hh, t) {   // Hh: {x, y, k}
  const { x, y, k } = Hh; if (k <= 0) return; const n = 13, rl = 1700 * clamp(k * 1.4 - .3);
  if (rl > 4) for (let i = 0; i < n; i++) { const a = Math.PI / 2 + (i - (n - 1) / 2) * .13, w = .02, ray = P2(q => { q.moveTo(x, y); q.lineTo(x + Math.cos(a - w) * rl, y + Math.sin(a - w) * rl); q.lineTo(x + Math.cos(a) * rl * 1.03, y + Math.sin(a) * rl * 1.03); q.lineTo(x + Math.cos(a + w) * rl, y + Math.sin(a + w) * rl); q.closePath(); });
    leaf(g, ray, [x - rl, y, 2 * rl, rl * 1.04], { lw: 1.4, rimW: 2 }); for (let j = 1; j < 5; j++) gpush(x + Math.cos(a) * rl * j / 5, y + Math.sin(a) * rl * j / 5, 90, .7); }
  const kk = eo(clamp(k * 2)), ring = (r, col, colD, scal) => { const p = P2(q => { const m = 18; for (let j = 0; j <= m * 6; j++) { const a = Math.PI * j / (m * 6), rr = r * kk * (1 + (scal ? .07 * Math.abs(Math.sin(a * m)) : 0)); const X = x + Math.cos(a) * rr * 1.25, Y = y + Math.sin(a) * rr * .82; j ? q.lineTo(X, Y) : q.moveTo(X, Y); } q.lineTo(x - r * kk * 1.25, y - 30); q.lineTo(x + r * kk * 1.25, y - 30); q.closePath(); }); paint(g, p, col, colD, 10); ink(g, p, 2.6); };
  ring(380, '#eef0f8', 'rgba(110,140,210,.65)', 1); ring(300, AZUR, AZUR_D); ring(250, VERM, VERM_D); ring(205, ULTRA, ULTRA_D);
  for (const [r, m] of [[275, 28], [228, 22]]) for (let j = 1; j < m; j++) { const a = Math.PI * j / m; g.fillStyle = 'rgba(255,252,240,.95)'; g.beginPath(); g.arc(x + Math.cos(a) * r * kk * 1.25, y + Math.sin(a) * r * kk * .82, 4 * LWH, 0, TAU); g.fill(); }
  const d = P2(q => { q.ellipse(x, y, 165 * kk * 1.2, 165 * kk * .82, 0, 0, Math.PI); q.lineTo(x - 165 * kk * 1.2, y - 30); q.lineTo(x + 165 * kk * 1.2, y - 30); q.closePath(); }); leaf(g, d, [x - 200, y - 32, 400, 180], { lw: 2.4, rimW: 4 }); gpush(x, y + 50, 240, 1.2);
}

// ---------------------------------------------------------------- the world at time t
function drawWorld(g, st) {
  DIM = st.dim; GP = []; GPM = null; const t = st.t, I = g.getTransform().inverse(), c = [[0, 0], [W, 0], [0, H], [W, H]].map(p => new DOMPoint(p[0], p[1]).matrixTransform(I)); VR = [Math.min(...c.map(p => p.x)), Math.min(...c.map(p => p.y)), Math.max(...c.map(p => p.x)), Math.max(...c.map(p => p.y))];
  drawSky(g); drawStars(g);
  if (st.sun) drawSun(g, st.sun.x, st.sun.y, 120, t);
  if (st.moon) drawMoon(g, st.moon[0], st.moon[1], 70);
  if (st.clouds) for (const k of WD.clouds) drawCloud(g, k);
  if (st.heaven) drawHeaven(g, st.heaven, t);
  if (st.host) for (const A of WD.host) { const k = clamp((st.host - A.d * .6) * 2.5); if (k <= 0 || !vis(A.x - 200, A.y - 300, A.x + 200, A.y + 40)) continue; drawFigA(g, angel({ x: A.x, y: A.y + 4 * Math.sin(t * 1.4 + A.d * 9), s: A.s, dir: A.dir, lay: k, armF: lik(40, -230 + 10 * Math.sin(t * 2 + A.d * 7)), armB: lik(20, -226), wing: 1.1, flap: .3 * Math.sin(t * 2.2 + A.d * 5) })); }
  for (const S of WD.far) drawSpire(g, S); for (const S of WD.back) drawSpire(g, S);
  drawTown(g, WD.naz, st, st.night0); drawTown(g, WD.beth, st, st.night0);
  drawLand(g, st); drawTufts(g);
  for (const [x, y, s] of [[3000, 2120, 1.4], [3180, 2160, 1.1], [4300, 2100, 1.5], [4480, 2150, 1.15], [5150, 2110, 1.3]]) drawPalm(g, x, y, s, t);
  for (const [x, y, s] of [[160, 2160, 1.5], [2900, 2080, 1.2], [3800, 2070, 1.3], [7650, 2060, 1.3], [10100, 2080, 1.4]]) drawOlive(g, x, y, s);
  drawPalace(g, st);
  drawInn(g, st, t);
  drawStable(g, st, t);
  if (st.decree) drawDecree(g, st.decree);
  if (st.fire !== undefined && vis(FX - 120, GY - 200, FX + 120, GY + 40)) drawFire(g, FX, GY + 20, t, st.fire);
  const sheep = WD.sheep.map(S => ({ ...S, sheep: true, mv: st.sheepMv }));
  const figs = (st.figs || []).concat(sheep).filter(F => F.sheep || vis(F.x - 420, F.y - 560, F.x + 420, F.y + 80)).sort((a, b) => a.y - b.y || (a.z || 0) - (b.z || 0));
  let mangerDone = !st.manger;
  for (const F of figs) { if (!mangerDone && F.y > st.manger.y - 4 && !F.flying) { drawManger(g, st.manger.x, st.manger.y, st.manger.child, t, st.manger.au); mangerDone = true; } if (F.sheep) drawSheepS(g, F, t); else drawFigA(g, F); }
  if (!mangerDone) drawManger(g, st.manger.x, st.manger.y, st.manger.child, t, st.manger.au);
  if (st.seated) { drawFigA(g, st.seated); throneArm(g); }
  if (st.angel) drawFigA(g, st.angel);
  if (st.book) drawBook(g, st.book, t);
  if (st.swaddle) drawSwaddle(g, st.swaddle.x, st.swaddle.y, st.swaddle.k, t, st.swaddle.s || 1);
  if (st.held) drawChild(g, st.held.x, st.held.y, st.held.s || 1, t, st.held.au ?? .1);
}
