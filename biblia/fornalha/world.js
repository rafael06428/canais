'use strict';
// A fornalha ardente (Daniel 3): one painted plain seen from the side. Left: Nebuchadnezzar's throne on a dais under a gold-ground canopy.
// Middle: the plain of Dura, the image of gold (60 × 6 cubits) on its pedestal, the peoples gathered before it. Right: the furnace, its
// mouth open toward us so that we see the fire inside and who walks in it.

const WW = 8000, WH = 3100, HOR = 1640, GY = 2200;
const KX = 1000, DY = GY - 120, SX = 3500, SB = GY - 300, FC = 6500, MX0 = 6110, MX1 = 6890, MTOP = GY - 720;
const COLS = [['#5f93b8', '#38668a', '#b7d6ea'], [VERDI, VERDI_D, '#9fd8c0'], [LILAC, LILAC_D, LILAC_L], [ROSE, ROSE_D, '#f4c4b6'], ['#c9a46a', '#8a6a3a', '#ead2a4'], [AZUR, AZUR_D, AZUR_L]];
const HAIR = ['#3a2416', '#5a3418', '#7a4518', '#2a1a10', '#a9a39a'];
const KING = { tun: [ULTRA, ULTRA_D, LAPIS_L], cloak: [ROSE, ROSE_D], long: true, hair: '#20140c', beard: '#20140c', curls: true, crown: true, legs: '#5a4a6a', s: 1.12, frown: true };
// the three: vermilion (the heroes), three cloaks
const THREE = [{ cloak: [AZUR, AZUR_D], hair: '#3a2416', beard: '#3a2416' }, { cloak: [VERDI, VERDI_D], hair: '#5a3418', beard: null }, { cloak: [LILAC, LILAC_D], hair: '#2a1a10', beard: '#2a1a10' }]
  .map(o => ({ tun: [VERM, VERM_D, VERM_L], legs: '#8a5a3a', s: 1.06, ...o }));
let WD = null, VR = [-1e9, -1e9, 1e9, 1e9];
const vis = (x0, y0, x1, y1) => x1 > VR[0] && x0 < VR[2] && y1 > VR[1] && y0 < VR[3];
function topAt(x) { return x > 3250 && x < 3750 ? 0 : x > 5700 && x < 7300 ? 500 : HOR - 24 - 30 * Math.sin(x / 640); }

// ---------------------------------------------------------------- the world's data
function buildWorld() {
  const R = mulberry(31), sky = skyBits(R, topAt, 40), far = [], back = [];
  cluster(far, R, 400, HOR + 20, 380, 260, 4, [PALE.lil, PALE.az, PALE.ro], { pale: true });
  cluster(far, R, 2400, HOR + 24, 330, 240, 3, [PALE.az, PALE.lil], { pale: true, shift: 1 });
  cluster(far, R, 5200, HOR + 20, 360, 250, 3, [PALE.ro, PALE.lil], { pale: true });
  cluster(far, R, 7700, HOR + 20, 420, 270, 4, [PALE.lil, PALE.ro], { pale: true, shift: 2 });
  cluster(back, R, -300, HOR + 40, 640, 320, 4, [MIDP.li, MIDP.az, MIDP.ro]);
  cluster(back, R, 2050, HOR + 50, 400, 230, 3, [MIDP.ro, MIDP.li]);
  cluster(back, R, 4700, HOR + 50, 380, 220, 3, [MIDP.az, MIDP.ro], { shift: 1 });
  cluster(back, R, 8100, HOR + 50, 760, 340, 4, [MIDP.ro, MIDP.li, MIDP.az]);
  const clouds = [{ x: 700, y: 520, w: 860, s: 1.05 }, { x: 2300, y: 300, w: 720, s: .9 }, { x: 4900, y: 520, w: 820, s: 1 }, { x: 7400, y: 360, w: 860, s: 1.05 }].map(c => ({ ...c, bumps: Array.from({ length: 9 }, () => .6 + R() * .7) }));
  const tufts = []; for (let i = 0; i < 120; i++) { const x = -1200 + R() * 10400, y = HOR + 90 + R() * 640; if (x > 520 && x < 1520 && y < GY + 40) continue; if (x > 3150 && x < 3850 && y < GY + 20) continue; if (x > 5750 && x < 7250 && y < GY + 30) continue; tufts.push([x, y, R(), R()]); }
  tufts.sort((a, b) => a[1] - b[1]);
  // the peoples, three rows, facing the image; the three stand in the front row under it
  const crowd = []; let i = 0;
  for (let row = 0; row < 3; row++) { const y = GY + 40 + row * 62, n = 17 - row; for (let k = 0; k < n; k++) { const x = 2060 + k * (2900 / (n - 1)) + (row % 2) * 70 + (R() - .5) * 40; if (row === 2 && Math.abs(x - SX) < 230) continue; if (row < 2 && Math.abs(x - SX) < 330) continue;
    crowd.push({ i, x, y, dir: x < SX ? 1 : -1, s: .96 + R() * .1, tun: COLS[(i * 5 + row) % 6], hair: HAIR[(i * 3) % 5], beard: i % 3 ? HAIR[(i * 3) % 5] : null, long: i % 4 === 2, hat: ['turban', 'cap', null, 'turban', 'band'][i % 5], hatc: COLS[(i * 7 + 2) % 6], ph: R() * 6, del: (x - 2000) / 2900 * 1.6 + R() * .25 }); i++; } }
  crowd.sort((a, b) => a.y - b.y);
  WD = { ...sky, far, back, clouds, tufts, crowd };
}

// ---------------------------------------------------------------- the land
function drawLand(g) {
  const gl = x => HOR - 24 - 30 * Math.sin(x / 640), pts = []; for (let x = -3000; x <= WW + 3000; x += 100) pts.push([x, gl(x)]);
  const land = polyPath(pts.concat([[WW + 3000, 9000], [-3000, 9000]]), true); paint(g, land, '#cf9f80', '#a0705a', 24); ink(g, land, 2.6); hiLine(g, pts.map(q => [q[0], q[1] + 8]), 2.2, .5);
  const R = mulberry(9); g.strokeStyle = 'rgba(120,70,52,.5)'; g.lineWidth = 2.4;
  for (let i = 0; i < 260; i++) { const x = -1500 + R() * 11000, y = HOR + 60 + R() * 900; if (!vis(x - 20, y - 10, x + 20, y + 10)) continue; g.beginPath(); g.moveTo(x - 18, y); g.quadraticCurveTo(x, y - 6, x + 18, y); g.stroke(); }
  const base = []; for (let x = -3000; x <= WW + 3000; x += 100) base.push([x, GY + 300 + 10 * Math.sin(x / 190)]);
  const earth = polyPath(base.concat([[WW + 3000, 9000], [-3000, 9000]]), true); paint(g, earth, '#a9706a', '#6a3e3a', 22); ink(g, earth, 3); hiLine(g, base.map(q => [q[0], q[1] + 8]), 2.2, .55);
  g.save(); g.clip(earth);
  for (const [off, col, k] of [[260, '#96606a', 1], [560, '#83557a', 2], [940, '#6c4c80', 3]]) { const q = base.map(([x, y]) => [x, y + off + 40 * Math.sin(x / 310 + k * 2) + 18 * Math.sin(x / 97 + k)]), b = polyPath(q.concat([[WW + 3000, 9000], [-3000, 9000]]), true); g.fillStyle = col; g.fill(b); g.strokeStyle = 'rgba(70,36,44,.7)'; g.lineWidth = 2.4 * LWK; g.stroke(polyPath(q)); hiLine(g, q.map(a => [a[0], a[1] + 12]), 2, .28); }
  for (let i = 0; i < 90; i++) triad(g, -1400 + h2(i, 41) * 10200, GY + 360 + h2(i, 42) * 1500, 2.4, .5, i);
  g.restore();
}
function drawTufts(g) { for (const [x, y, a, b] of WD.tufts) { if (!vis(x - 20, y - 40, x + 20, y)) continue; const h = 16 + a * 18, p = P2(q => { q.moveTo(x - 12, y); q.quadraticCurveTo(x - 10, y - h * .6, x - 14, y - h); q.quadraticCurveTo(x - 2, y - h * .5, x, y - h * 1.2); q.quadraticCurveTo(x + 4, y - h * .5, x + 14, y - h * .9); q.quadraticCurveTo(x + 8, y - h * .4, x + 12, y); q.closePath(); }); g.fillStyle = VERDI; g.fill(p); ink(g, p, 1.4); if (b > .6) triad(g, x, y - h - 4, 2.2, .9, a * 6); } }
function drawPalm(g, x, y, s, t) { if (!vis(x - 200 * s, y - 330 * s, x + 260 * s, y)) return; g.save(); g.translate(x, y); g.scale(s, s); const tr = P2(q => { q.moveTo(-12, 0); q.bezierCurveTo(-4, -80, 4, -140, 26, -220); q.lineTo(38, -216); q.bezierCurveTo(20, -140, 12, -80, 12, 0); q.closePath(); }); paint(g, tr, WOOD, WOOD_D, 4); ink(g, tr, 2);
  for (let k = 0; k < 7; k++) { const a = -Math.PI * (.02 + k * .16) + .03 * Math.sin(t * 1.6 + k), L = 110, ex = 32 + Math.cos(a) * L, ey = -220 + Math.sin(a) * L * .7 + 34, mx = 32 + Math.cos(a) * L * .55, my = -244 + Math.sin(a) * L * .55, nx = -(ey + 220) / L, ny = (ex - 32) / L, p = P2(q => { q.moveTo(32, -220); q.quadraticCurveTo(mx - nx * 16, my - ny * 16, ex, ey); q.quadraticCurveTo(mx + nx * 16, my + ny * 16, 32, -220); q.closePath(); }); paint(g, p, VERDI, VERDI_D, 4); ink(g, p, 1.8); }
  for (const dx of [22, 36, 44]) { const c = P2(q => q.arc(dx, -208, 8, 0, TAU)); leaf(g, c, [dx - 8, -216, 16, 16], { lw: 1.4, rimW: 1.5 }); } g.restore(); }
function drawSun(g, x, y, r, t) {
  for (let k = 0; k < 16; k++) { const a = k / 16 * TAU + t * .02, r1 = r * 1.12, r2 = r * (k % 2 ? 1.5 : 1.75), ray = P2(q => { q.moveTo(x + Math.cos(a - .08) * r1, y + Math.sin(a - .08) * r1); q.lineTo(x + Math.cos(a) * r2, y + Math.sin(a) * r2); q.lineTo(x + Math.cos(a + .08) * r1, y + Math.sin(a + .08) * r1); q.closePath(); });
    leaf(g, ray, [x - r2, y - r2, r2 * 2, r2 * 2], { lw: 1.6, rimW: 2 }); }
  const d = P2(q => q.arc(x, y, r, 0, TAU)); leaf(g, d, [x - r, y - r, 2 * r, 2 * r], { lw: 2.4, rimW: 5 }); pearls(g, x, y, r * .86, 22, 2.6, .85); gpush(x, y, r * 3, 1.2);
}
function drawZiggurat(g) {   // Babylon far off: a pale stepped tower
  const x = 4560, y = HOR + 30; if (!vis(x - 420, y - 520, x + 420, y)) return;
  for (let k = 0; k < 5; k++) { const w = 760 - k * 130, h = 92, yy = y - k * h, p = P2(q => q.rect(x - w / 2, yy - h, w, h)); paint(g, p, k % 2 ? '#e6d6cc' : '#dccbe0', k % 2 ? '#b7a196' : '#9a86aa', 6); ink(g, p, 2); pearlLine(g, [[x - w / 2 + 10, yy - h + 10], [x + w / 2 - 10, yy - h + 10]], 18, 2.2, .8);
    const st = P2(q => q.rect(x - 22, yy - h, 44, h)); g.fillStyle = 'rgba(120,96,110,.5)'; g.fill(st); }
  const tp = P2(q => q.rect(x - 70, y - 5 * 92 - 70, 140, 70)); paint(g, tp, AZUR_L, AZUR, 5); ink(g, tp, 2);
}

// ---------------------------------------------------------------- the throne
const archQ = (q, x0, x1, yb, yt) => { const m = (x0 + x1) / 2, w = x1 - x0; q.moveTo(x0, yb); q.lineTo(x0, yt + w * .5); q.quadraticCurveTo(x0, yt + w * .05, m, yt); q.quadraticCurveTo(x1, yt + w * .05, x1, yt + w * .5); q.lineTo(x1, yb); q.closePath(); };
function drawThrone(g, st) {
  if (!vis(380, DY - 900, 1620, GY + 60)) return;
  // the dais and its steps
  const da = P2(q => q.rect(520, DY, 980, GY - DY + 10)); paint(g, da, '#e6d6cc', '#b7a196', 10); ink(g, da, 2.4); pearlLine(g, [[540, DY + 16], [1480, DY + 16]], 18, 2.6, .9);
  for (let k = 0; k < 3; k++) { const s = P2(q => q.rect(1500 + k * 0, DY + 10 + k * 36, 70 + k * 46, 36)); paint(g, s, '#dccbe0', '#9a86aa', 5); ink(g, s, 2); }
  // the canopy: two columns, a gold-ground arch behind the king
  const back = P2(q => archQ(q, KX - 250, KX + 250, DY, DY - 760)); paint(g, back, ULTRA, ULTRA_D, 14); ink(g, back, 2.6);
  g.save(); g.clip(back); for (let y = DY - 720, r = 0; y < DY; y += 92, r++) for (let x = KX - 230 + (r % 2) * 46; x < KX + 250; x += 92) { const p = P2(q => star8(q, x, y, 13, .45, 0, 8)); leaf(g, p, [x - 13, y - 13, 26, 26], { lw: 1.2, rimW: 1.5, dim: st.thronedim ?? .5 }); } g.restore();
  leafCord(g, P2(q => archQ(q, KX - 236, KX + 236, DY, DY - 744)), 10, { ink: 2.2 }); gpush(KX, DY - 600, 200, .8);
  for (const cx of [KX - 280, KX + 280]) { const c = P2(q => q.rect(cx - 30, DY - 700, 60, 700)); paint(g, c, LILAC, LILAC_D, 8); ink(g, c, 2.4); hiLine(g, [[cx - 14, DY - 680], [cx - 14, DY - 20]], 2.2, .7);
    const cap = P2(q => { q.moveTo(cx - 48, DY - 700); q.lineTo(cx + 48, DY - 700); q.lineTo(cx + 32, DY - 662); q.lineTo(cx - 32, DY - 662); q.closePath(); }); leaf(g, cap, [cx - 48, DY - 702, 96, 42], { lw: 1.8, rimW: 2 }); }
  const lint = P2(q => { q.moveTo(KX - 330, DY - 700); q.lineTo(KX + 330, DY - 700); q.lineTo(KX + 330, DY - 760); q.quadraticCurveTo(KX, DY - 900, KX - 330, DY - 760); q.closePath(); }); paint(g, lint, ROSE, ROSE_D, 8); ink(g, lint, 2.4); pearlLine(g, [[KX - 320, DY - 716], [KX + 320, DY - 716]], 16, 2.4, .9);
  for (let k = 0; k < 9; k++) { const x = KX - 300 + k * 75, sc = P2(q => { q.moveTo(x - 30, DY - 700); q.quadraticCurveTo(x, DY - 650, x + 30, DY - 700); q.closePath(); }); paint(g, sc, VERM, VERM_D, 3); ink(g, sc, 1.6); }
  // the throne chair: high back and seat (the king sits in front of the back)
  const tb = P2(q => { q.moveTo(KX - 70, DY); q.lineTo(KX - 70, DY - 340); q.quadraticCurveTo(KX - 40, DY - 390, KX - 10, DY - 340); q.lineTo(KX - 10, DY - 60); q.lineTo(KX + 60, DY - 60); q.lineTo(KX + 60, DY); q.closePath(); });
  paint(g, tb, VERM, VERM_D, 9); ink(g, tb, 2.4); pearlLine(g, [[KX - 58, DY - 330], [KX - 58, DY - 20]], 14, 2.4, .9);
  leafCord(g, P2(q => { q.moveTo(KX - 64, DY - 310); q.quadraticCurveTo(KX - 40, DY - 360, KX - 16, DY - 310); }), 8, { ink: 2 });
  for (const lx of [KX - 64, KX + 52]) { const lg = P2(q => q.rect(lx - 6, DY - 60, 14, 60)); leaf(g, lg, [lx - 6, DY - 60, 14, 60], { lw: 1.6, rimW: 2 }); }
}
function throneArm(g, sit) {   // the arm of the throne, drawn over a seated king
  if (sit < .5) return; const a = P2(q => { q.moveTo(KX - 30, DY - 50); q.lineTo(KX + 66, DY - 50); q.lineTo(KX + 66, DY - 80); q.lineTo(KX - 30, DY - 80); q.closePath(); });
  paint(g, a, VERM, VERM_D, 4); ink(g, a, 2); pearlLine(g, [[KX - 24, DY - 65], [KX + 50, DY - 65]], 10, 2, .9);
  const kn = P2(q => q.arc(KX + 70, DY - 72, 12, 0, TAU)); leaf(g, kn, [KX + 58, DY - 84, 24, 24], { lw: 1.6, rimW: 2, dim: .3 }); gpush(KX + 70, DY - 72, 30, .7);
}

// ---------------------------------------------------------------- the image of gold
function drawStatue(g, st) {
  if (!vis(SX - 460, -80, SX + 460, GY + 20)) return;
  // the pedestal: three tiers of lilac stone with a vermilion band
  for (const [w, y0, y1, c] of [[640, GY - 90, GY + 4, 0], [520, GY - 190, GY - 90, 1], [420, SB, GY - 190, 0]]) { const p = P2(q => q.rect(SX - w / 2, y0, w, y1 - y0)); paint(g, p, c ? '#dccbe0' : '#cbb6cf', '#8f7aa0', 9); ink(g, p, 2.4); pearlLine(g, [[SX - w / 2 + 10, y0 + 12], [SX + w / 2 - 10, y0 + 12]], 18, 2.6, .9);
    const bd = P2(q => q.rect(SX - w / 2, y1 - 26, w, 18)); paint(g, bd, VERM, VERM_D, 3); ink(g, bd, 1.8); }
  const o = { lw: 2.6, rimW: 6, dim: st.sdim ?? .2, scale: 1.4 };
  g.save(); g.translate(SX, SB);
  const loc = new DOMMatrix().translate(SX, SB); const old = GPM; GPM = loc;
  // cast shadow of raised gold
  const robe = P2(q => { q.moveTo(-180, 0); q.bezierCurveTo(-172, -500, -150, -1000, -140, -1330); q.quadraticCurveTo(-120, -1380, -60, -1396); q.lineTo(60, -1396); q.quadraticCurveTo(120, -1380, 140, -1330); q.bezierCurveTo(150, -1000, 172, -500, 180, 0); q.closePath(); });
  g.save(); g.translate(10, 12); g.fillStyle = 'rgba(40,20,4,.35)'; g.fill(robe); g.restore();
  leaf(g, robe, [-260, -1420, 520, 1440], o);
  g.save(); g.clip(robe); g.strokeStyle = 'rgba(100,54,6,.62)'; g.lineWidth = 3;
  for (const u of [-.62, -.3, 0, .3, .62]) { g.beginPath(); g.moveTo(u * 120, -1300); g.quadraticCurveTo(u * 150, -700, u * 176, 0); g.stroke(); }
  for (let y = -1200; y < 0; y += 150) { g.beginPath(); g.moveTo(-200, y); g.quadraticCurveTo(0, y + 26, 200, y); g.stroke(); }
  g.fillStyle = 'rgba(100,54,6,.6)'; for (let y = -1260; y < -20; y += 150) for (let x = -150; x <= 150; x += 50) { g.beginPath(); g.arc(x, y + 70, 3, 0, TAU); g.fill(); }
  g.restore();
  // hem and belt, gold cords
  leafCord(g, P2(q => { q.moveTo(-178, -30); q.quadraticCurveTo(0, -4, 178, -30); }), 16, { ink: 2.4 });
  leafCord(g, P2(q => { q.moveTo(-150, -860); q.quadraticCurveTo(0, -830, 150, -860); }), 22, { ink: 2.4 });
  // the arms folded, holding a sceptre
  const arm = P2(q => { q.moveTo(-140, -1320); q.bezierCurveTo(-180, -1180, -150, -1060, -40, -1040); q.lineTo(60, -1050); q.lineTo(60, -1100); q.lineTo(-60, -1100); q.bezierCurveTo(-110, -1120, -110, -1220, -96, -1300); q.closePath(); }); leaf(g, arm, [-190, -1330, 260, 300], o);
  const arm2 = P2(q => { q.moveTo(140, -1320); q.bezierCurveTo(180, -1180, 150, -1080, 40, -1090); q.lineTo(-40, -1110); q.lineTo(-40, -1150); q.lineTo(50, -1150); q.bezierCurveTo(100, -1170, 104, -1240, 96, -1300); q.closePath(); }); leaf(g, arm2, [-50, -1330, 240, 260], o);
  const sc = P2(q => q.rect(-12, -1420, 24, 500)); leaf(g, sc, [-12, -1420, 24, 500], o); const sk = P2(q => q.arc(0, -1430, 30, 0, TAU)); leaf(g, sk, [-30, -1460, 60, 60], o);
  // the head: beard in rows of curls, blank eyes, a tall tiered crown
  const head = P2(q => { q.moveTo(-70, -1400); q.lineTo(-74, -1540); q.quadraticCurveTo(-70, -1600, 0, -1604); q.quadraticCurveTo(70, -1600, 74, -1540); q.lineTo(70, -1400); q.closePath(); }); leaf(g, head, [-80, -1610, 160, 220], o);
  const beard = P2(q => { q.moveTo(-72, -1500); q.lineTo(-80, -1380); q.lineTo(-40, -1350); q.lineTo(40, -1350); q.lineTo(80, -1380); q.lineTo(72, -1500); q.quadraticCurveTo(0, -1470, -72, -1500); q.closePath(); }); leaf(g, beard, [-80, -1510, 160, 170], o);
  g.save(); g.clip(beard); g.strokeStyle = 'rgba(100,54,6,.75)'; g.lineWidth = 2.6; for (let r = 0; r < 5; r++) for (let k = -4; k <= 4; k++) { g.beginPath(); g.arc(k * 19 + (r % 2) * 9, -1480 + r * 26, 8, 0, Math.PI * 1.6); g.stroke(); } g.restore();
  g.fillStyle = 'rgba(70,36,4,.75)'; for (const ex of [-34, 34]) { g.beginPath(); g.ellipse(ex, -1544, 18, 8, 0, 0, TAU); g.fill(); } g.strokeStyle = INK; g.lineWidth = 2.2; for (const ex of [-34, 34]) { g.beginPath(); g.ellipse(ex, -1544, 18, 8, 0, 0, TAU); g.stroke(); }
  g.beginPath(); g.moveTo(0, -1540); g.lineTo(-6, -1500); g.lineTo(6, -1500); g.stroke(); g.beginPath(); g.moveTo(-22, -1478); g.lineTo(22, -1478); g.stroke();
  const crown = P2(q => { q.moveTo(-80, -1590); q.lineTo(-70, -1720); q.lineTo(-56, -1700); q.lineTo(-44, -1800); q.lineTo(-24, -1780); q.lineTo(0, -1850); q.lineTo(24, -1780); q.lineTo(44, -1800); q.lineTo(56, -1700); q.lineTo(70, -1720); q.lineTo(80, -1590); q.closePath(); }); leaf(g, crown, [-80, -1860, 160, 280], o);
  for (const y of [-1620, -1680]) leafCord(g, P2(q => { q.moveTo(-76, y); q.lineTo(76, y); }), 10, { ink: 2 });
  pearls(g, 0, -1650, 0, 1, 5); for (const x of [-40, 0, 40]) { g.fillStyle = VERM; g.beginPath(); g.arc(x, -1650, 9, 0, TAU); g.fill(); g.strokeStyle = INK; g.lineWidth = 1.8; g.stroke(); }
  for (let k = 0; k < 9; k++) gpush(0, -200 - k * 190, 220, .9);
  GPM = old; g.restore();
}

// ---------------------------------------------------------------- the furnace
const MOUTH = () => P2(q => archQ(q, MX0, MX1, GY + 6, MTOP));
function flameShape(q, xc, yb, w, h, sway) { q.moveTo(xc - w / 2, yb); q.bezierCurveTo(xc - w * .55, yb - h * .45, xc - w * .1 + sway * .4, yb - h * .6, xc + sway, yb - h); q.bezierCurveTo(xc + w * .1 + sway * .5, yb - h * .55, xc + w * .58, yb - h * .4, xc + w / 2, yb); q.closePath(); }
function drawFlames(g, x0, x1, yb, h, t, seed, o = {}) {   // a row of tongues: vermilion behind, orange, gold leaf in front
  if (h < 4) return; const n = o.n || 9, dx = (x1 - x0) / n;
  for (const [L, col, colD, hk, wk] of [[0, VERM_D, '#5a1208', 1, 1.6], [1, VERM, VERM_D, .78, 1.35], [2, VERM_L, VERM, .56, 1.15], [3, 'gold', null, .38, 1.0]]) {
    if (o.noGold && L === 3) continue;
    for (let i = 0; i < n + (L % 2); i++) { const ph = h2(i + seed, L * 7 + 3) * 6, xc = x0 + (i + (L % 2 ? 0 : .5)) * dx + 14 * Math.sin(t * 2.3 + ph), hh = h * hk * (.72 + .28 * h2(i + seed, L + 11)) * (.86 + .14 * Math.sin(t * (7 + L) + ph * 2)), w = dx * wk, sw = (16 + 22 * L) * Math.sin(t * (4.5 + L * .7) + ph) * h / 400;
      const p = P2(q => flameShape(q, xc, yb, w, hh, sw));
      if (col === 'gold') { leaf(g, p, [xc - w, yb - hh, w * 2, hh], { lw: 1.8, rimW: 3, dim: o.dim ?? .15, scale: .6 }); gpush(xc + sw * .5, yb - hh * .5, hh * .6, .9); }
      else { g.fillStyle = col; g.fill(p); rimShade(g, p, colD, 6); ink(g, p, 1.8); maskErase(g, p); if (L === 2) { g.strokeStyle = 'rgba(255,236,200,.8)'; g.lineWidth = 2.2 * LWH; g.beginPath(); g.moveTo(xc - w * .18, yb - 10); g.quadraticCurveTo(xc - w * .1, yb - hh * .5, xc + sw * .8, yb - hh * .85); g.stroke(); } } } }
}
function drawFurnaceBody(g, st) {
  if (!vis(5600, GY - 2400, 7400, GY + 60)) return; const t = st.t, heat = st.heat ?? 1;
  // chimney fire and smoke (behind the body)
  const ch = 220 + 260 * heat; drawFlames(g, 6350, 6650, GY - 1480, ch, t, 40, { n: 4 });
  for (let i = 0; i < 4; i++) { const u = ((t * .16 + i / 4) % 1), r = 70 + 110 * u; if (!vis(6300, GY - 2600, 6700, GY - 1400)) break; puff(g, FC + 60 * Math.sin(i * 2 + t * .4) + 120 * u, GY - 1540 - ch * .7 - 700 * u, r, i); }
  const body = P2(q => { q.moveTo(5780, GY + 10); q.lineTo(5800, GY - 900); q.bezierCurveTo(5820, GY - 1200, 6200, GY - 1320, 6330, GY - 1400); q.lineTo(6330, GY - 1520); q.lineTo(6670, GY - 1520); q.lineTo(6670, GY - 1400); q.bezierCurveTo(6800, GY - 1320, 7180, GY - 1200, 7200, GY - 900); q.lineTo(7220, GY + 10); q.closePath(); });
  const wall = new Path2D(); wall.addPath(body); wall.addPath(MOUTH());
  g.save(); g.fillStyle = '#c98a7a'; g.fill(wall, 'evenodd'); g.clip(wall, 'evenodd'); g.strokeStyle = '#8e4f48'; g.lineWidth = 12; g.stroke(body);
  g.strokeStyle = 'rgba(120,60,56,.6)'; g.lineWidth = 3; for (let r = 0, y = GY; y > GY - 1560; y -= 56, r++) { g.beginPath(); g.moveTo(5700, y); g.lineTo(7300, y); g.stroke(); for (let x = 5700 + (r % 2) * 60; x < 7300; x += 120) { g.beginPath(); g.moveTo(x, y); g.lineTo(x, y - 56); g.stroke(); } }
  for (let k = 0; k < 40; k++) triad(g, 5850 + h2(k, 3) * 1300, GY - 100 - h2(k, 4) * 1250, 3, .7, k);
  g.restore(); maskErase(g, body); ink(g, body, 3); hiLine(g, [[5826, GY - 20], [5830, GY - 880], [5870, GY - 1080]], 2.6, .7);
  const lip = P2(q => q.rect(6310, GY - 1540, 380, 34)); paint(g, lip, LILAC, LILAC_D, 5); ink(g, lip, 2.4); pearlLine(g, [[6320, GY - 1523], [6680, GY - 1523]], 18, 2.6, .9);
  // a band of vermilion with gold roundels round the kiln
  const bd = P2(q => q.rect(5800, GY - 900, 1400, 40)); paint(g, bd, VERM, VERM_D, 4); ink(g, bd, 2); for (let x = 5850; x < 7180; x += 90) { if (x > MX0 - 40 && x < MX1 + 40) continue; const c = P2(q => q.arc(x, GY - 880, 11, 0, TAU)); leaf(g, c, [x - 11, GY - 891, 22, 22], { lw: 1.4, rimW: 1.5 }); gpush(x, GY - 880, 30, .7); }
}
function drawFurnaceInside(g, st) {   // the chamber seen through the mouth: back wall, fire, who is in it, front fire, then the arch
  if (!vis(MX0 - 60, MTOP - 80, MX1 + 60, GY + 60)) return; const t = st.t, heat = st.heat ?? 1, m = MOUTH();
  g.save(); g.clip(m);
  g.fillStyle = '#4a1824'; g.fillRect(MX0 - 10, MTOP - 10, MX1 - MX0 + 20, GY - MTOP + 30); rimShade(g, m, '#2a0c18', 60);
  g.strokeStyle = 'rgba(160,60,50,.45)'; g.lineWidth = 3; for (let y = GY - 40; y > MTOP; y -= 60) { g.beginPath(); g.moveTo(MX0, y); g.lineTo(MX1, y); g.stroke(); }
  drawFlames(g, MX0 - 20, MX1 + 20, GY + 4, 150 + 120 * heat, t, 1, { n: 7, dim: st.fdim ?? .4 });
  for (const F of (st.inside || []).slice().sort((a, b) => a.y - b.y)) drawAny(g, F, t);
  if (st.sparks) drawSparks(g, st.sparks, t);
  drawFlames(g, MX0 - 40, MX1 + 40, GY + 14, 34 + 26 * heat, t + 1.7, 9, { n: 12, dim: st.fdim ?? .4 });
  g.restore();
  const fr = P2(q => { archQ(q, MX0 - 44, MX1 + 44, GY + 12, MTOP - 44); archQ(q, MX0, MX1, GY + 12, MTOP); }); leaf(g, fr, [MX0 - 46, MTOP - 46, MX1 - MX0 + 92, GY - MTOP + 60], { lw: 2.4, rimW: 4, rule: 'evenodd', dim: .35 });
  g.save(); g.clip(fr, 'evenodd'); g.strokeStyle = 'rgba(100,54,6,.6)'; g.lineWidth = 3; for (let k = 0; k <= 16; k++) { const a = Math.PI + k / 16 * Math.PI; } for (let y = GY; y > MTOP + 200; y -= 70) { g.beginPath(); g.moveTo(MX0 - 44, y); g.lineTo(MX0, y); g.moveTo(MX1, y); g.lineTo(MX1 + 44, y); g.stroke(); } g.restore();
  for (let y = GY - 60; y > MTOP + 140; y -= 120) { gpush(MX0 - 22, y, 60, .8); gpush(MX1 + 22, y, 60, .8); } gpush(FC, MTOP - 22, 100, 1);
  const sill = P2(q => q.rect(MX0 - 70, GY - 4, MX1 - MX0 + 140, 30)); paint(g, sill, '#8e4f48', '#5a2a28', 5); ink(g, sill, 2.4);
  if (st.burst > 0) drawBurst(g, st.burst, t);
}
function drawBurst(g, k, t) {   // the flame leaping out of the mouth at those who threw them in
  const L = 900 * eo(clamp(k * 1.6)) * (1 - ss(seg(k, .7, 1))), y = GY - 180; if (L < 10) return;
  g.save(); g.translate(MX0 + 120, y); g.scale(-1, 1);
  for (const [w, col, colD, i] of [[1, VERM, VERM_D, 0], [.75, VERM_L, VERM, 1], [.45, 'gold', null, 2]]) { const p = P2(q => { q.moveTo(0, -220 * w); for (let j = 0; j <= 8; j++) { const u = j / 8; q.lineTo(L * u * w + 40, -220 * w * (1 - u * .8) - 40 * Math.sin(u * 9 + t * 9 + i)); } q.lineTo(L * w + 120, 0); for (let j = 8; j >= 0; j--) { const u = j / 8; q.lineTo(L * u * w + 40, 200 * w * (1 - u * .8) + 40 * Math.sin(u * 7 + t * 8 + i)); } q.closePath(); });
    if (col === 'gold') leaf(g, p, [0, -260, L + 200, 520], { lw: 1.8, rimW: 3, dim: .1, scale: .6 }); else { g.fillStyle = col; g.fill(p); rimShade(g, p, colD, 8); ink(g, p, 2); maskErase(g, p); } }
  g.restore();
}
function drawSparks(g, S, t) {   // the cords burning away: gold sparks rising
  for (const s of S) { for (let i = 0; i < 14; i++) { const u = ((s.k * 1.3 + h2(i, s.seed)) % 1), x = s.x + (h2(i, s.seed + 1) - .5) * 90 + 20 * Math.sin(t * 5 + i), y = s.y - 20 - u * 260; if (s.k <= 0 || s.k >= 1.4) continue; const r = 7 * (1 - u), p = P2(q => star8(q, x, y, r * 1.6, .4, i, 4)); leaf(g, p, [x - r * 2, y - r * 2, r * 4, r * 4], { lw: 1, rimW: 1, dim: 0 }); gpush(x, y, 26, 1); } }
}
function drawWood(g, x, y) { for (let k = 0; k < 7; k++) { const r = k < 4 ? 0 : 1, xx = x + (k % 4) * 64 + r * 32 - 100, yy = y - r * 46, p = P2(q => q.ellipse(xx, yy - 22, 34, 24, 0, 0, TAU)); paint(g, p, WOOD, WOOD_D, 6); ink(g, p, 2); g.strokeStyle = '#c9a57a'; g.lineWidth = 2; g.beginPath(); g.arc(xx, yy - 22, 12, 0, TAU); g.stroke(); } }

// ---------------------------------------------------------------- people
const lik = (tx, ty, sh = -168) => { tx -= 6; ty -= sh; const d = clamp(Math.hypot(tx, ty), 14, 87.4), phi = Math.atan2(tx, ty), al = Math.acos(clamp((46 * 46 + d * d - 42 * 42) / (92 * d), -1, 1)), a1 = phi - al, e = [Math.sin(a1) * 46, Math.cos(a1) * 46], q = [Math.sin(phi) * d, Math.cos(phi) * d]; return [a1, Math.atan2(q[0] - e[0], q[1] - e[1]) - a1]; };
const withM = (g, r, fn) => { g.save(); g.transform(r.M.a, r.M.b, r.M.c, r.M.d, r.M.e, r.M.f); fn(); g.restore(); };
function hat(g, r, kind, col, dy = 0) {   // headwear in the figure's own space (standing head at -208)
  withM(g, r, () => { g.translate(0, dy);
    if (kind === 'turban') { const p = P2(q => { q.moveTo(-20, -206); q.bezierCurveTo(-30, -236, -14, -250, 6, -249); q.bezierCurveTo(30, -248, 34, -226, 25, -211); q.quadraticCurveTo(2, -223, -20, -206); q.closePath(); }); paint(g, p, col ? col[2] : '#f4ecdc', col ? col[1] : '#bfa98a', 5); ink(g, p, 2.2); g.strokeStyle = col ? col[1] : '#bfa98a'; g.lineWidth = 2.2; for (const k of [0, 1, 2]) { g.beginPath(); g.moveTo(-20 + k * 6, -212 - k * 10); g.quadraticCurveTo(4, -232 - k * 6, 24 - k * 3, -216 - k * 10); g.stroke(); } }
    else if (kind === 'cap') { const p = P2(q => { q.moveTo(-19, -214); q.lineTo(-14, -262); q.quadraticCurveTo(4, -272, 20, -262); q.lineTo(24, -214); q.quadraticCurveTo(2, -222, -19, -214); q.closePath(); }); paint(g, p, col[0], col[1], 5); ink(g, p, 2.2); pearlLine(g, [[-16, -222], [22, -222]], 7, 1.8, .9); }
    else if (kind === 'band') { leafCord(g, P2(q => { q.moveTo(-17, -222); q.quadraticCurveTo(4, -232, 22, -224); }), 6, { ink: 2 }); }
    else if (kind === 'helm') { const hx = 4, hy = -208, hm = P2(q => { q.moveTo(hx - 23, hy - 2); q.bezierCurveTo(hx - 24, hy - 30, hx - 8, hy - 34, hx, hy - 56); q.bezierCurveTo(hx + 8, hy - 34, hx + 24, hy - 30, hx + 23, hy - 2); q.closePath(); }); paint(g, hm, ASH, ASH_D, 5); ink(g, hm, 2); hiLine(g, [[hx - 14, hy - 8], [hx - 4, hy - 40]], 2, .7); } });
}
function ropes(g, r, kneel = 0) {   // cords bound round the body and the arms held at the sides
  withM(g, r, () => { const hip = lerp(-100, -52, kneel), sh = hip - 72;
    for (const [y, w] of [[sh + 30, 30], [sh + 58, 31], [hip - 6, 28], [hip + 36, 32]]) { const p = P2(q => { q.moveTo(-w - 4, y + 6); q.quadraticCurveTo(0, y + 14, w + 4, y + 2); }); g.lineCap = 'round'; g.strokeStyle = INK; g.lineWidth = 9 + 2 * LWK; g.stroke(p); g.strokeStyle = '#b08a54'; g.lineWidth = 9; g.stroke(p); g.strokeStyle = 'rgba(80,50,20,.8)'; g.lineWidth = 2; for (let x = -w; x < w; x += 9) { g.beginPath(); g.moveTo(x, y + 2 + (x + w) / (2 * w) * -4 + 4); g.lineTo(x + 5, y + 10 + (x + w) / (2 * w) * -4); g.stroke(); } }
    const kn = P2(q => q.arc(-28, sh + 60, 7, 0, TAU)); paint(g, kn, '#b08a54', '#7a5a30', 2); ink(g, kn, 1.6); });
}
function hornShape(g, P, s = 1) {   // a horn: ridged, gold at the mouthpiece and at the bell
  const C = catmull(P, 8), n = C.length, W_ = C.map((_, i) => lerp(6, 34, Math.pow(i / (n - 1), 1.5)) * s), p = tubePath(C, W_, true, false);
  paint(g, p, '#d8b98e', '#8a6238', 5 * s); g.save(); g.clip(p); g.strokeStyle = 'rgba(96,60,30,.75)'; g.lineWidth = 2.2 * s; for (let i = 4; i < n - 3; i += 2) { const a = Math.atan2(C[i + 1][1] - C[i - 1][1], C[i + 1][0] - C[i - 1][0]), w = W_[i] * .6; g.beginPath(); g.moveTo(C[i][0] - Math.sin(a) * w, C[i][1] + Math.cos(a) * w); g.lineTo(C[i][0] + Math.sin(a) * w, C[i][1] - Math.cos(a) * w); g.stroke(); } g.restore(); ink(g, p, 2);
  const band = (i0, i1) => { const b = tubePath(C.slice(i0, i1), W_.slice(i0, i1).map(w => w + 4 * s), false, false); leaf(g, b, [P[0][0] - 60 * s, P[3][1] - 60 * s, 260 * s, 260 * s], { lw: 1.6, rimW: 2, scale: .3 * s }); };
  band(0, 4); band(n - 5, n);
  const e = C[n - 1], a = Math.atan2(e[1] - C[n - 2][1], e[0] - C[n - 2][0]), m = P2(q => q.ellipse(e[0], e[1], 7 * s, 19 * s, a, 0, TAU)); g.fillStyle = '#4a2a18'; g.fill(m); ink(g, m, 1.8);
}
const HORNP = [[17, -196], [44, -188], [76, -202], [104, -250]];
function musician(o) {   // o.inst: 'horn' | 'flute' | 'harp'; o.k: playing 0..1
  const F = { dir: 1, s: 1.02, long: true, hem: -20, ...o }, t = o.t || 0, k = o.k ?? 1;
  if (o.inst === 'horn') { F.armF = lik(44 + 10, -188 + 2); F.armB = lik(44 - 8, -188 + 4); F.tilt = -.12 * k; }
  if (o.inst === 'flute') { F.armF = lik(84, -176 + 2 * Math.sin(t * 9)); F.armB = lik(46, -184); F.tilt = .05; }
  if (o.inst === 'harp') { const pl = Math.sin(t * 11) * 10 * k; F.armF = lik(66 + pl, -150 - pl); F.armB = lik(30, -120); }
  F.after = (g, r) => { hat(g, r, o.hat || 'cap', o.hatc || COLS[2]); withM(g, r, () => {
    if (o.inst === 'horn') { hornShape(g, HORNP); for (const dx of [10, -6]) { const h = P2(q => q.arc(44 + dx, -183, 7.5, 0, TAU)); g.fillStyle = SKIN; g.fill(h); ink(g, h, 1.8); } }
    if (o.inst === 'flute') { const p = P2(q => { q.moveTo(16, -194); q.lineTo(128, -168); q.lineTo(126, -160); q.lineTo(14, -186); q.closePath(); }); paint(g, p, '#d8b98e', '#8a6238', 2); ink(g, p, 1.8); g.fillStyle = INK; for (const x of [70, 86, 102]) { g.beginPath(); g.arc(x, -177 + (x - 70) * .23, 2.4, 0, TAU); g.fill(); } for (const [x, y] of [[84, -172], [46, -182]]) { const h = P2(q => q.arc(x, y, 7, 0, TAU)); g.fillStyle = SKIN; g.fill(h); ink(g, h, 1.6); } }
    if (o.inst === 'harp') { const fr = P2(q => { q.moveTo(30, -110); q.lineTo(40, -260); q.quadraticCurveTo(80, -270, 110, -230); q.lineTo(118, -226); q.quadraticCurveTo(84, -150, 36, -104); q.closePath(); }); g.strokeStyle = INK; g.lineWidth = 1.4; for (let j = 0; j < 8; j++) { const u = j / 8; g.beginPath(); g.moveTo(42 + u * 66, -256 + u * 26); g.lineTo(36 + u * 50, -112 - u * 30 + j * 2); g.stroke(); }
      const neck = tubePath([[34, -104], [40, -262], [112, -228]], [10, 10, 9]); leaf(g, neck, [20, -280, 110, 190], { lw: 1.8, rimW: 2, scale: .4 }); const sb = tubePath([[34, -106], [76, -160], [114, -230]], [14, 12, 8]); paint(g, sb, WOOD, WOOD_D, 3); ink(g, sb, 1.8);
      for (const [x, y] of [[66 + Math.sin(t * 11) * 10 * k, -150 - Math.sin(t * 11) * 10 * k], [30, -120]]) { const h = P2(q => q.arc(x, y, 7, 0, TAU)); g.fillStyle = SKIN; g.fill(h); ink(g, h, 1.6); } } });
    if (o.inst === 'horn') { const q = new DOMPoint(104, -250).matrixTransform(r.M); gpush(q.x, q.y, 44, .8); } };
  return F;
}
function herald(o) { const F = { tun: COLS[5], cloak: [VERM, VERM_D], long: true, hem: -16, hair: '#3a2416', beard: '#3a2416', s: 1.05, dir: -1, armB: [-.2, .4], ...o };
  F.after = (g, r) => { hat(g, r, 'cap', COLS[3]); if (o.scroll) { const q = new DOMPoint(...(o.scrollAt || [40, -150])).matrixTransform(r.M); drawScroll(g, q.x, q.y, o.scroll, 1); } }; return F; }
function drawScroll(g, x, y, k, seal) {
  if (k <= 0) return; const w = 120 * k, h = 78;
  const sh = P2(q => q.rect(x - w / 2, y - h / 2, w, h)); paint(g, sh, VELL, '#c9b386', 5); ink(g, sh, 1.8);
  g.strokeStyle = 'rgba(74,44,22,.75)'; g.lineWidth = 2; for (let j = 0; j < 4; j++) { g.beginPath(); g.moveTo(x - w / 2 + 12, y - 24 + j * 14); g.lineTo(x + w / 2 - 12 - (j === 3 ? 30 : 0), y - 24 + j * 14); g.stroke(); }
  for (const sx of [-1, 1]) { const r = P2(q => q.rect(x + sx * w / 2 - 7, y - h / 2 - 8, 14, h + 16)); paint(g, r, '#dccaa0', '#b39c6c', 3); ink(g, r, 1.6); }
  if (seal > 0) { const c = P2(q => q.arc(x + w / 2 - 22, y + 24, 11, 0, TAU)); paint(g, c, VERM, VERM_D, 3); ink(g, c, 1.4); }
}
function soldier(i, o) { const w = i % 3; return { tun: COLS[(i * 5 + 1) % 6], hair: HAIR[(i * 2) % 5], beard: i % 4 ? HAIR[(i * 2) % 5] : null, s: 1 + .05 * h2(i, 5), armF: [.55, .75], armB: [-.2, .4], shield: w === 0 ? (i % 2 ? [VERDI, VERDI_D] : [LAPIS, LAPIS_D]) : null, spear: w === 1 ? 'front' : null, spearLen: 200, hat: 'helm', ...o }; }
function king(o) { return { ...KING, dir: 1, armF: [.35, .45], armB: [-.1, .3], ...o }; }
const three = (j, o) => ({ ...THREE[j], dir: 1, armF: [.2, .3], armB: [-.15, .3], ...o });
function counsellor(i, o) { return { tun: [COLS[2], COLS[4], COLS[0]][i % 3], long: true, hem: -12, hair: HAIR[(i + 1) % 5], beard: HAIR[(i * 2 + 4) % 5], s: 1.02, armF: [.6, 1.1], armB: [-.2, .4], hat: 'cap', hatc: COLS[(i + 3) % 6], dir: 1, ...o }; }
function drawWings(g, F, t) {   // the fourth: two gold wings behind him
  const s = (F.s || 1) * .72, d = F.dir || 1, shx = F.x, shy = F.y - 176 * (F.s || 1), sp = F.wing ?? 1;
  for (const k of [1, -1]) { const w = P2(q => { q.moveTo(shx - d * 6 * s, shy + 10 * s); q.bezierCurveTo(shx - d * (60 + 40 * k) * s, shy - (120 + 30 * sp) * s, shx - d * (150 + 30 * k) * s, shy - (170 + 40 * sp) * s, shx - d * (180 + 40 * k) * s, shy - 150 * s);
      q.bezierCurveTo(shx - d * (150 + 20 * k) * s, shy - 60 * s, shx - d * (100 + 10 * k) * s, shy + 60 * s, shx - d * 30 * s, shy + 120 * s); q.closePath(); });
    leaf(g, w, [shx - 260 * s, shy - 260 * s, 520 * s, 420 * s], { lw: 2.2, rimW: 4, dim: F.wdim ?? .45, scale: .5 });
    g.save(); g.clip(w); g.strokeStyle = 'rgba(92,48,4,.55)'; g.lineWidth = 2.2; for (let j = 0; j < 7; j++) { g.beginPath(); g.moveTo(shx - d * 20 * s, shy + (100 - j * 12) * s); g.quadraticCurveTo(shx - d * (90 + j * 6) * s, shy - (40 + j * 20) * s, shx - d * (150 + j * 4 + 30 * k) * s, shy - (100 + j * 10) * s); g.stroke(); } g.restore(); }
  gpush(shx - d * 120 * s, shy - 100 * s, 200 * s, 1);
}
function drawAureole(g, x, y, r, dim = .1) { const au = P2(q => q.arc(x, y, r, 0, TAU)); leaf(g, au, [x - r, y - r, 2 * r, 2 * r], { lw: 2.2, rimW: 3, dim, scale: .4 }); g.fillStyle = 'rgba(92,48,4,.6)'; for (let a = 0; a < TAU; a += TAU / 22) { g.beginPath(); g.arc(x + Math.cos(a) * r * .8, y + Math.sin(a) * r * .8, 1.9, 0, TAU); g.fill(); } pearls(g, x, y, r * .92, 24, 1.8, .9); for (const a of [-2.4, -1.57, -.7]) gpush(x + Math.cos(a) * r * .8, y + Math.sin(a) * r * .8, r * .9, .9); }
const FOURTH = { tun: ['#f6f1e6', '#c9bfa8', '#fff'], cloak: [ROSE, ROSE_D], long: true, hem: -10, hair: '#8a5a2a', s: 1.08, bare: true, angel: true };
function drawAny(g, F, t) {   // a figure, the fourth (in layers: aureole and wings, then the robe), or a bowing man
  if (F.bow !== undefined && F.bow > .72) { drawBowed(g, F); return; }
  if (F.angel) { const lay = F.lay ?? 1; if (lay <= 0) return; const s = F.s || 1, hx = F.x + (F.dir || 1) * 4 * s, hy = F.y - 208 * s;
    const ka = clamp(lay * 3); if (ka > 0) { g.save(); g.globalAlpha = 1; drawAureole(g, hx, hy, 46 * s * eo(ka), F.adim ?? .05); g.restore(); }
    
    const kb = clamp(lay * 1.6 - .5); if (kb > 0) drawFigA(g, { ...F, lay: kb }); return; }
  if (F.bow !== undefined && F.bow > 0) { const b = F.bow; F = { ...F, kneel: b > .4 ? 1 : 0, armF: [lerp(.3, 2.6, clamp(b * 2.2)), .2], armB: [lerp(-.2, 2.3, clamp(b * 2.2)), .2], tilt: -.2 * clamp(b * 2) }; }
  drawFigA(g, F);
}
function drawFigA(g, F) { const r = drawFig(g, F); if (!r) return r; if (F.hat) hat(g, r, F.hat, F.hatc, F.kneel > .5 ? 48 : 0); if (F.bound > 0) ropes(g, r, F.kneel || 0); if (F.after) F.after(g, r); return r; }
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
  if (F.hat === 'turban' || F.hat === 'cap') { const c = F.hat === 'turban' ? ['#f4ecdc', '#bfa98a'] : [F.hatc[0], F.hatc[1]], hp = P2(q => { q.moveTo(hx - 14, hy - 12); q.quadraticCurveTo(hx - 8, hy - 32, hx + 14, hy - 26); q.lineTo(hx + 18, hy - 8); q.quadraticCurveTo(hx + 2, hy - 18, hx - 14, hy - 12); q.closePath(); }); paint(g, hp, c[0], c[1], 3); ink(g, hp, 1.8); }
  const armF = tubePath([[24, -64], [74, -30], [118, -8]], [15, 13, 11]); paint(g, armF, T[0], T[1], 4); ink(g, armF, 2); const hn = P2(q => q.arc(124, -8, 7.5, 0, TAU)); g.fillStyle = SKIN; g.fill(hn); ink(g, hn, 1.6);
  g.restore();
}
function puff(g, x, y, r, sd) { const n = 9, p = P2(q => { for (let k = 0; k <= n * 6; k++) { const a = k / (n * 6) * TAU, rr = r * (.86 + .16 * Math.abs(Math.sin(a * n / 2 + sd))); const X = x + Math.cos(a) * rr * 1.15, Y = y + Math.sin(a) * rr * .86; k ? q.lineTo(X, Y) : q.moveTo(X, Y); } q.closePath(); }); g.fillStyle = ['#d9cdd6', '#cbbcc8', '#e4d8da'][sd % 3 | 0]; g.fill(p); rimShade(g, p, 'rgba(110,90,120,.6)', r * .14); ink(g, p, 2.2); maskErase(g, p);
  g.strokeStyle = 'rgba(110,90,120,.6)'; g.lineWidth = 2.6; g.beginPath(); g.arc(x - r * .2, y + r * .05, r * .34, Math.PI * .1, Math.PI * 1.3); g.stroke(); }
function drawSound(g, x, y, a, k, o = {}) {   // the voice of an instrument, of a herald: arcs of gold leaf going out
  const n = o.n || 3, R0 = o.r0 || 30, R1 = o.r1 || 260, sp = o.sp || .5, w = o.w || 8, u = (k % 1 + 1) % 1, gap = o.gap || (R1 - R0) * .13, en = Math.min(1, Math.sin(Math.PI * clamp(u * .94 + .03)) * 1.7);
  for (let i = 0; i < n; i++) { const r = lerp(R0, R1, u) + (i - (n - 1)) * gap; if (r < R0 * .7) continue; const ww = w * en * (1 - .22 * (n - 1 - i)), s_ = sp * (1 - .16 * (n - 1 - i)); if (ww < .8) continue;
    const A_ = Array.from({ length: 13 }, (_, j) => a - s_ + 2 * s_ * j / 12), p = tubePath(A_.map(q => [x + Math.cos(q) * r, y + Math.sin(q) * r]), A_.map((_, j) => ww * (.55 + .45 * Math.sin(Math.PI * j / 12)))); leaf(g, p, [x - r - 20, y - r - 20, r * 2 + 40, r * 2 + 40], { lw: 1.8, rimW: 2, dim: .1 }); if (i === n - 1) gpush(x + Math.cos(a) * r, y + Math.sin(a) * r, o.star || 50, .9); }
}

// ---------------------------------------------------------------- the world at time t
function crowdAt(st) {   // the peoples; st.bowT0: when the wave of bowing starts (null: all standing); the three never bow
  const t = st.t; return WD.crowd.map(c => { const b = st.bowT0 == null ? 0 : clamp((t - st.bowT0 - c.del) / .9); const F = { x: c.x, y: c.y, dir: c.dir, s: c.s, tun: c.tun, hair: c.hair, beard: c.beard, long: c.long, hem: c.long ? -12 : undefined, hat: c.hat, hatc: c.hatc, armF: [.3, .4], armB: [-.15, .35], bob: 1.5 * wob(t, 1.3, c.ph), bow: b };
    if (st.look === 'up' && b === 0) { F.tilt = -.22; } return F; });
}
const wob = (t, f, p = 0) => Math.sin(t * f + p);
function drawWorld(g, st) {
  DIM = st.dim; GP = []; GPM = null; const t = st.t, I = g.getTransform().inverse(), c = [[0, 0], [W, 0], [0, H], [W, H]].map(p => new DOMPoint(p[0], p[1]).matrixTransform(I)); VR = [Math.min(...c.map(p => p.x)), Math.min(...c.map(p => p.y)), Math.max(...c.map(p => p.x)), Math.max(...c.map(p => p.y))];
  drawSky(g); drawStars(g);
  if (st.sun) drawSun(g, st.sun.x, st.sun.y, 120, t);
  for (const k of WD.clouds) drawCloud(g, k); for (const S of WD.far) drawSpire(g, S); drawZiggurat(g); for (const S of WD.back) drawSpire(g, S);
  drawLand(g); drawTufts(g);
  for (const [x, y, s] of [[1880, 2120, 1.4], [2050, 2160, 1.1], [5150, 2100, 1.5], [5360, 2150, 1.15], [7550, 2110, 1.5], [7760, 2160, 1.2], [150, 2120, 1.4]]) drawPalm(g, x, y, s, t);
  drawThrone(g, st);
  drawFurnaceBody(g, st); drawWood(g, 5560, GY + 20);
  drawStatue(g, st);
  const back = (st.figs || []).filter(F => F.y < GY + 30 && vis(F.x - 420, F.y - 560, F.x + 420, F.y + 80)).sort((a, b) => a.y - b.y);
  for (const F of back) { drawAny(g, F, t); if (F.seat) throneArm(g, F.kneel || 0); }
  drawFurnaceInside(g, st);
  for (const s of st.sound || []) drawSound(g, ...s);
  const crowd = st.crowd === false ? [] : crowdAt(st), front = (st.figs || []).filter(F => F.y >= GY + 30), all = crowd.concat(front).filter(F => vis(F.x - 320, F.y - 330, F.x + 320, F.y + 40)).sort((a, b) => a.y - b.y);
  for (const F of all) drawAny(g, F, t);
  for (const s of st.soundF || []) drawSound(g, ...s);
}
