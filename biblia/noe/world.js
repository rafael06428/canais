'use strict';
// Noé e o dilúvio (Gênesis 6–8): one painted world, 6800 × 3100. Left: a city burning at night on the horizon, the hill where the ark
// is built. Right: the mountains of Ararat, a great stepped mountain with a flat summit. The flood is a sea whose level rises over everything.

const WW = 6800, WH = 3100, HOR = 1560, GY = 2250;
const ARY = 1450;                                         // Ararat's summit (the ark's keel rests here)
const ARK0 = { x: 2300, y: GY }, ARK1 = { x: 5000, y: ARY };
const WLMAX = ARY - 260, DRAFT = 90;                      // highest water; how deep the keel sits
const NOE0 = { x: 1500, y: 1820 }, ALTAR = { x: 6020, y: ARY };
let WD = null;
function topAt(x) { return HOR - 24 - 34 * Math.sin(x / 660); }
const ARA = [[3560, 2420], [3720, 2200], [3850, 2190], [3940, 1960], [4080, 1950], [4160, 1730], [4300, 1720], [4380, 1470], [4420, ARY], [6420, ARY], [6470, 1480],
  [6540, 1690], [6680, 1700], [6760, 1930], [6900, 1940], [6990, 2180], [7120, 2190], [7260, 2420]];

function buildWorld() {
  const R = mulberry(77);
  const sky = skyBits(R, topAt, 40);
  const back = [], far = [];
  cluster(far, R, 1900, HOR + 20, 320, 240, 3, [PALE.ro, PALE.lil, PALE.az], { pale: true });
  cluster(far, R, 3200, HOR + 25, 300, 230, 3, [PALE.lil, PALE.az], { pale: true, shift: 1 });
  cluster(far, R, 4300, HOR + 20, 340, 240, 3, [PALE.az, PALE.ro], { pale: true });
  cluster(back, R, 2900, HOR + 40, 460, 280, 3, [MIDP.ro, MIDP.li, MIDP.az]);
  cluster(back, R, 3900, HOR + 45, 560, 300, 4, [MIDP.az, MIDP.ro, MIDP.li], { shift: 1 });
  const clouds = [{ x: 900, y: 520, w: 820, s: 1 }, { x: 2700, y: 330, w: 700, s: .9 }, { x: 4400, y: 520, w: 900, s: 1.1 }, { x: 6100, y: 330, w: 640, s: .85 }].map(c => ({ ...c, bumps: Array.from({ length: 9 }, () => .6 + R() * .7) }));
  const storm = []; for (let i = 0; i < 9; i++) storm.push({ x: -200 + i * 900 + R() * 200, y: 360 + (i % 3) * 170 + R() * 60, w: 1100 + R() * 300, s: 1.5 + R() * .5, side: i < 4 ? -1 : 1, bumps: Array.from({ length: 9 }, () => .6 + R() * .7) });
  const rain = []; for (let i = 0; i < 1500; i++) rain.push([R() * (WW + 2400) - 1200, R() * 3200, .6 + R() * .6]);
  const araS = []; cluster(araS, R, 3760, 2330, 640, 300, 3, [MIDP.li, MIDP.az, MIDP.ro]); cluster(araS, R, 7000, 2330, 700, 320, 3, [MIDP.az, MIDP.li]); cluster(araS, R, 4560, ARY + 10, 300, 200, 2, [MIDP.ro, MIDP.li]);
  const rocks = []; cluster(rocks, R, 3300, GY + 30, 220, 160, 2, [MIDP.az, MIDP.ro]); cluster(rocks, R, 180, GY + 20, 230, 170, 2, [MIDP.li, MIDP.az]);
  const tufts = []; for (let i = 0; i < 260; i++) { const onA = i % 3 === 0, x = onA ? 4440 + R() * 1960 : R() * 3600, y = onA ? ARY - 2 : HOR + 80 + R() * (2900 - HOR); tufts.push([x, y, R(), R()]); }
  const olives = [{ x: 950, y: GY - 60, s: 1.1 }, { x: 3330, y: GY - 30, s: 1 }, { x: 600, y: GY + 260, s: 1.3 }];
  const fam = [   // Noah's family: Noah, his wife, Shem, Ham, Japheth and their wives
    { k: 'noe', tun: [VERM, VERM_D, VERM_L], cloak: [ULTRA, ULTRA_D], long: true, hair: '#e8e2d6', beard: '#ece6da', s: .95 },
    { k: 'mulher', tun: [ROSE, ROSE_D, '#f4c4b6'], cloak: [VERDI, VERDI_D], long: true, hair: '#a9a39a', s: .9 },
    { k: 'sem', tun: [AZUR, AZUR_D, AZUR_L], hair: '#5a3418', beard: '#5a3418', s: .92 },
    { k: 'cao', tun: [VERDI, VERDI_D, '#9fd8c0'], hair: '#2a1a10', beard: '#2a1a10', s: .92 },
    { k: 'jafe', tun: [LILAC, LILAC_D, LILAC_L], hair: '#7a4518', beard: '#7a4518', s: .9 },
    { k: 'w1', tun: MIDP.ro, long: true, hair: '#3a2416', s: .86 },
    { k: 'w2', tun: ['#c9a46a', '#8a6a3a', '#ead2a4'], long: true, hair: '#7a4518', s: .86 },
    { k: 'w3', tun: MIDP.az, long: true, hair: '#2a1a10', s: .86 },
  ];
  const beasts = [];   // two by two
  const kinds = ['lion', 'lion', 'horse', 'horse', 'elephant', 'elephant', 'sheep', 'sheep', 'deer', 'deer'];
  kinds.forEach((k, i) => beasts.push({ k, i, ph: R(), s: k === 'lion' ? .62 : k === 'horse' ? .72 : k === 'elephant' ? .8 : k === 'deer' ? .8 : 1.1, col: k === 'horse' ? (i % 2 ? ['#d8c6a6', '#a8936e'] : ['#efe6d6', '#c9bba3']) : null }));
  WD = { ...sky, back, far, araS, clouds, storm, rain, rocks, tufts, olives, fam, beasts };
}

// ---------------------------------------------------------------- land, the city, the mountain
function drawLand(g, st) {
  const pts = []; for (let x = -3000; x <= WW + 3000; x += 100) pts.push([x, topAt(x)]);
  const land = polyPath(pts.concat([[WW + 3000, 6000], [-3000, 6000]]), true);
  paint(g, land, '#c9987c', '#9c6c58', 24); ink(g, land, 2.6);
  hiLine(g, pts.map(q => [q[0], q[1] + 8]), 2.2, .5);
  const R = mulberry(9); g.strokeStyle = 'rgba(120,70,52,.55)'; g.lineWidth = 2.4;
  for (let i = 0; i < 170; i++) { const x = R() * WW, y = HOR + 60 + R() * (WH - HOR); g.beginPath(); g.moveTo(x - 18, y); g.quadraticCurveTo(x, y - 6, x + 18, y); g.stroke(); }
  for (let i = 0; i < 90; i++) triad(g, R() * WW, HOR + 80 + R() * (WH - HOR), 2.4, .65, R() * 9);
  const near = polyPath([[-3000, 2700], [1200, 2670], [2600, 2720], [4200, 2680], [WW + 1200, 2700], [WW + 3000, 6000], [-3000, 6000]], true);
  paint(g, near, '#b07e66', '#87594a', 18); ink(g, near, 2.4);
}
function drawTufts(g, green, onlyAra) {   // verdigris grass and white-lead flowers coming back after the water
  if (green <= 0) return; const n = Math.floor(WD.tufts.length * green);
  for (let i = 0; i < n; i++) { const [x, y, a, b] = WD.tufts[i]; if (onlyAra !== (x > 4430 && Math.abs(y - (ARY - 2)) < 3)) continue; const h = 16 + a * 18;
    const p = P2(q => { q.moveTo(x - 12, y); q.quadraticCurveTo(x - 10, y - h * .6, x - 14, y - h); q.quadraticCurveTo(x - 2, y - h * .5, x, y - h * 1.2); q.quadraticCurveTo(x + 4, y - h * .5, x + 14, y - h * .9); q.quadraticCurveTo(x + 8, y - h * .4, x + 12, y); q.closePath(); });
    g.fillStyle = VERDI; g.fill(p); ink(g, p, 1.4); if (b > .6) triad(g, x, y - h - 4, 2.2, .9, a * 6); }
}
function drawCity(g, st) {   // a walled city far off, burning (violence on the earth)
  const by = HOR + 70, R = mulberry(31);
  for (let i = 0; i < 8; i++) { const x = 260 + i * 120 + R() * 30, h = 120 + R() * 170, w = 60 + R() * 30;
    const tw = P2(q => q.rect(x - w / 2, by - h, w, h)); paint(g, tw, i % 2 ? '#e6d6cc' : '#d9c4c8', '#b7a196', 5); ink(g, tw, 2);
    const top = P2(q => { q.moveTo(x - w / 2 - 8, by - h); q.lineTo(x, by - h - 60); q.lineTo(x + w / 2 + 8, by - h); q.closePath(); }); paint(g, top, i % 3 ? ROSE : AZUR, i % 3 ? ROSE_D : AZUR_D, 4); ink(g, top, 1.8);
    g.fillStyle = INK; g.fillRect(x - 6, by - h + 30, 12, 22);
    if (st.fire > 0 && i % 2 === 0) drawFlame(g, x, by - h - 40, 38 + 10 * R(), st.t + i, st.fire); }
  const wall = P2(q => { q.moveTo(200, by); q.lineTo(200, by - 90); for (let k = 0; k < 24; k++) { const xx = 200 + k * 45; q.lineTo(xx, by - 90); q.lineTo(xx, by - 106); q.lineTo(xx + 22, by - 106); q.lineTo(xx + 22, by - 90); } q.lineTo(1290, by - 90); q.lineTo(1290, by); q.closePath(); });
  paint(g, wall, '#efe0d6', '#b7a196', 5); ink(g, wall, 2);
  if (st.fire > 0) for (const x of [420, 760, 1080]) drawFlame(g, x, by - 100, 46, st.t * 1.1 + x, st.fire);
}
function drawFlame(g, x, y, r, t, k = 1) {
  const fl = k * (1 + .14 * Math.sin(t * 9) + .07 * Math.sin(t * 23));
  const smoke = P2(q => { q.moveTo(x - r * .3, y - r * 1.8 * fl); q.bezierCurveTo(x - r, y - r * 3, x + r * .8, y - r * 3.6, x + r * .2 + 20 * Math.sin(t), y - r * 4.6); q.bezierCurveTo(x + r * 1.4, y - r * 3.4, x + r * .2, y - r * 2.6, x + r * .4, y - r * 1.8 * fl); q.closePath(); });
  g.fillStyle = 'rgba(108,93,146,.55)'; g.fill(smoke);
  const f = P2(q => { q.moveTo(x - r * .7, y); q.quadraticCurveTo(x - r * .9, y - r * 1.2 * fl, x - r * .1, y - r * 2.1 * fl); q.quadraticCurveTo(x, y - r * 1.2 * fl, x + r * .3, y - r * 1.6 * fl); q.quadraticCurveTo(x + r * .9, y - r * .9 * fl, x + r * .7, y); q.closePath(); });
  g.fillStyle = VERM_L; g.fill(f); ink(g, f, 1.6); g.fillStyle = 'rgba(255,236,170,.95)'; g.beginPath(); g.ellipse(x, y - r * .5, r * .22, r * .5 * fl, 0, 0, TAU); g.fill();
}
function drawArarat(g) {
  const p = polyPath(ARA, true);
  paint(g, p, LILAC, LILAC_D, 26);
  g.save(); g.clip(p); g.fillStyle = rgba(LILAC_D, .45); g.beginPath(); g.moveTo(5200, ARY - 10); g.lineTo(7300, 2500); g.lineTo(5600, 2500); g.closePath(); g.fill();
  const R = mulberry(13); g.strokeStyle = rgba(LILAC_D, .6); g.lineWidth = 2.6;
  for (let i = 0; i < 26; i++) { const x = 3800 + R() * 3200, y = ARY + 80 + R() * 900; g.beginPath(); g.moveTo(x - 60, y + 8); g.quadraticCurveTo(x, y - 8, x + 66, y + 4); g.stroke(); }
  for (let i = 0; i < 40; i++) triad(g, 3900 + R() * 3100, ARY + 60 + R() * 900, 2.6, .7, R() * 9);
  g.strokeStyle = rgba(LILAC_D, .75); g.lineWidth = 3.4;
  for (let i = 0; i < 14; i++) { const x = 4500 + i * 140 + R() * 40, y0 = ARY + 30 + R() * 60, h = 180 + R() * 320; g.beginPath(); g.moveTo(x, y0); g.lineTo(x - 30 - R() * 30, y0 + h); g.stroke();
    g.beginPath(); g.moveTo(x - 70, y0 + h * .45); g.lineTo(x + 50, y0 + h * .45 - 8); g.stroke(); }
  g.strokeStyle = 'rgba(255,252,238,.55)'; g.lineWidth = 2.4; for (let i = 0; i < 10; i++) { const x = 4480 + i * 190, y = ARY + 20 + (i % 3) * 18; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 110, y); g.stroke(); }
  g.restore();
  ink(g, p, 2.8);
  for (let k = 0; k < ARA.length - 1; k++) { const a = ARA[k], b = ARA[k + 1]; if (Math.abs(a[1] - b[1]) < 20 && Math.abs(a[0] - b[0]) > 40) hiLine(g, [[a[0] + 6, a[1] + 6], [b[0] - 6, b[1] + 6]], 2.6, .85); }
  hiLine(g, [[4400, ARY + 20], [4300, 1730], [4160, 1740], [4080, 1960], [3940, 1975]], 3.4, .7);
}
function drawOlive(g, x, y, s, leaves = 1) {
  g.save(); g.translate(x, y); g.scale(s, s);
  const tr = P2(q => { q.moveTo(-14, 0); q.bezierCurveTo(-10, -50, -26, -80, -6, -120); q.lineTo(8, -118); q.bezierCurveTo(-4, -80, 14, -40, 16, 0); q.closePath(); }); paint(g, tr, WOOD, WOOD_D, 4); ink(g, tr, 2);
  if (leaves > 0) { const cr = P2(q => { const n = 12; for (let k = 0; k <= n; k++) { const a = k / n * TAU, r = (k % 2 ? 58 : 72) * leaves; const xx = Math.cos(a) * r * 1.3, yy = -150 + Math.sin(a) * r * .8; k ? q.lineTo(xx, yy) : q.moveTo(xx, yy); } q.closePath(); });
    paint(g, cr, VERDI, VERDI_D, 10); ink(g, cr, 2.2); const R = mulberry(5); for (let i = 0; i < 9; i++) triad(g, (R() - .5) * 140 * leaves, -150 + (R() - .5) * 80 * leaves, 2.4, .85, R() * 9); }
  g.restore();
}

// ---------------------------------------------------------------- the sky: storm clouds, rain, lightning, the fountains of the deep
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
function drawFountains(g, st) {
  if (st.fount <= 0) return; const t = st.t;
  for (const [x, h0] of [[700, 1], [1350, .8], [3050, .9], [3500, 1.1], [7000, .9]]) {
    const h = 520 * h0 * st.fount, w = 44, sway = 14 * Math.sin(t * 3 + x);
    const p = P2(q => { q.moveTo(x - w, GY + 120); q.bezierCurveTo(x - w * .6, GY - h * .4, x - w * 1.2 + sway, GY - h * .8, x - w * 2.2 + sway, GY - h);
      for (let k = 0; k < 9; k++) { const u = k / 8; q.lineTo(x - w * 2.2 + u * w * 4.4 + sway, GY - h - (k % 2 ? 70 : 10) * Math.sin(u * Math.PI + .3)); }
      q.bezierCurveTo(x + w * 1.2 + sway, GY - h * .8, x + w * .6, GY - h * .4, x + w, GY + 120); q.closePath(); });
    paint(g, p, AZUR_L, AZUR, 10); ink(g, p, 2.2);
    g.save(); g.clip(p); g.strokeStyle = 'rgba(255,252,238,.85)'; g.lineWidth = 2.4 * LWH; for (let k = 0; k < 8; k++) { const yy = GY + 100 - ((t * 500 + k * 90) % (h + 200)); g.beginPath(); g.arc(x + sway * .5, yy, 18, Math.PI * 1.1, Math.PI * 1.9); g.stroke(); } g.restore();
    for (let k = 0; k < 16; k++) { const a = k / 15 * Math.PI, ph = (t * 1.3 + k * .37) % 1, rr = 5 + 3 * Math.sin(t * 7 + k); g.fillStyle = 'rgba(255,252,238,.92)'; g.beginPath(); g.arc(x + sway + Math.cos(a) * (w * 2.4 + 60 * ph), GY - h - 40 * Math.sin(a) + 260 * ph * ph, rr, 0, TAU); g.fill(); }
  }
}
function drawHandOfGod(g, x, y, k, t) {   // a hand from a cloud, gold rays fanning down; k paints it in from the top
  if (k <= 0) return;
  g.save(); g.beginPath(); g.rect(x - 2000, y - 500, 4000, 500 + 1600 * k); g.clip();
  for (let i = -2; i <= 2; i++) { const a = Math.PI / 2 + .26 + i * .09, L = 640, w = .022, ray = P2(q => { q.moveTo(x, y + 60); q.lineTo(x + Math.cos(a - w) * L, y + 60 + Math.sin(a - w) * L); q.lineTo(x + Math.cos(a + w) * L, y + 60 + Math.sin(a + w) * L); q.closePath(); });
    leaf(g, ray, [x - 500, y, 1000, L + 80], { lw: 1.4, rimW: 2 }); }
  gpush(x, y + 300, 300, 1);
  // the hand: sleeve, palm turned down in blessing
  const sl = P2(q => { q.moveTo(x - 34, y - 70); q.lineTo(x + 34, y - 70); q.lineTo(x + 26, y + 10); q.lineTo(x - 26, y + 10); q.closePath(); }); paint(g, sl, VERM, VERM_D, 5); ink(g, sl, 2);
  pearlLine(g, [[x - 24, y + 4], [x + 24, y + 4]], 10, 2, .9);
  const hd = P2(q => { q.moveTo(x - 22, y + 8); q.bezierCurveTo(x - 26, y + 40, x - 18, y + 58, x - 6, y + 92); q.quadraticCurveTo(x, y + 100, x + 4, y + 90); q.lineTo(x + 6, y + 60); q.quadraticCurveTo(x + 14, y + 86, x + 22, y + 82); q.bezierCurveTo(x + 26, y + 60, x + 24, y + 30, x + 22, y + 8); q.closePath(); });
  paint(g, hd, SKIN, SKIN_D, 4); ink(g, hd, 2);
  drawCloud(g, { x, y: y - 70, w: 520, s: 1.1, bumps: [1, .8, 1.2, .9, 1.1, .7, 1, 1.2, .9] });
  g.restore();
}

// ---------------------------------------------------------------- the ark: hull of planks, three storeys, a door in the side, a house on top
// A: {x, y (keel), s, rot, build 0..1, door 0 open .. 1 shut, ramp 0..1}
const HULL = () => P2(q => { q.moveTo(-790, -390); q.quadraticCurveTo(-700, -310, -600, -305); q.lineTo(600, -305); q.quadraticCurveTo(700, -310, 790, -390); q.bezierCurveTo(770, -200, 600, -10, 360, 0); q.lineTo(-360, 0); q.bezierCurveTo(-600, -10, -770, -200, -790, -390); q.closePath(); });
const DOOR = { x0: 330, x1: 470, yb: -40, yt: -300 };
const WIN = { x: 330, yb: -350, yt: -520, w: 104 };      // Noah's window in the house
const HW = 'rgb(154,96,58)', HW_D = 'rgb(104,58,30)';
function arkLocal(A, p) { const M = new DOMMatrix().translate(A.x, A.y).rotate((A.rot || 0) * 180 / Math.PI).scale(A.s || 1), q = new DOMPoint(p[0], p[1]).matrixTransform(M); return [q.x, q.y]; }
function archP(q, x0, x1, yb, yt) { const m = (x0 + x1) / 2, w = x1 - x0; q.moveTo(x0, yb); q.lineTo(x0, yt + w * .5); q.quadraticCurveTo(x0, yt + w * .05, m, yt); q.quadraticCurveTo(x1, yt + w * .05, x1, yt + w * .5); q.lineTo(x1, yb); q.closePath(); }
function drawArk(g, A, t, inside) {
  const b = A.build ?? 1; if (b <= 0) return;
  g.save(); g.translate(A.x, A.y); if (A.rot) g.rotate(A.rot); g.scale(A.s || 1, A.s || 1);
  const hull = HULL();
  // 1. keel and ribs
  const rb = seg(b, 0, .3), nR = 13;
  if (b < .7) { const kl = P2(q => q.rect(-360, -16, 720 * rb, 16)); paint(g, kl, HW, HW_D, 3); ink(g, kl, 2);
    for (let i = 0; i < nR; i++) { if (i / nR > rb * 1.05) break; const x = -720 + i * 120, yb = Math.abs(x) < 360 ? 0 : -Math.pow((Math.abs(x) - 360) / 430, 1.6) * 380;
      const r = P2(q => { q.moveTo(x - 9, yb); q.quadraticCurveTo(x - 9 - Math.sign(x) * 14, (yb - 305) / 2, x - 9, -305 - (Math.abs(x) > 600 ? 40 : 0)); q.lineTo(x + 9, -305 - (Math.abs(x) > 600 ? 40 : 0)); q.quadraticCurveTo(x + 9 - Math.sign(x) * 14, (yb - 305) / 2, x + 9, yb); q.closePath(); });
      paint(g, r, HW, HW_D, 4); ink(g, r, 2); } }
  // 2. planks laid from stern to prow
  const pk = seg(b, .25, .65);
  if (pk > 0) { g.save(); g.beginPath(); g.rect(-820, -420, 1640 * pk, 440); g.clip();
    paint(g, hull, HW, HW_D, 14);
    g.save(); g.clip(hull); g.strokeStyle = rgba('#3e2210', .55); g.lineWidth = 2.6;
    for (let y = -262; y < 0; y += 44) { g.beginPath(); g.moveTo(-800, y - 30); g.quadraticCurveTo(0, y + 22, 800, y - 30); g.stroke(); }
    const R = mulberry(3); for (let i = 0; i < 46; i++) { const x = -700 + R() * 1400, y = -260 + R() * 240; g.beginPath(); g.moveTo(x, y - 8); g.lineTo(x, y + 14); g.stroke(); }
    g.fillStyle = 'rgba(40,20,8,.75)'; for (let i = 0; i < 70; i++) { const x = -700 + R() * 1400, y = -270 + R() * 250; g.beginPath(); g.arc(x, y, 2.4, 0, TAU); g.fill(); }
    g.restore(); ink(g, hull, 2.8);
    hiLine(g, [[-770, -372], [-650, -312], [600, -312], [760, -366]], 2.6, .8);
    // portholes of the lower storeys
    for (const yy of [-230, -130]) for (let x = -540; x <= 300; x += 140) { if (yy === -130 && x > 200) continue; const w = P2(q => archP(q, x - 22, x + 22, yy + 40, yy - 20)); g.fillStyle = ULTRA_D; g.fill(w); ink(g, w, 1.8); }
    // the door: its dark opening, the panel swinging on its left hinge
    const op = P2(q => archP(q, DOOR.x0, DOOR.x1, DOOR.yb, DOOR.yt)); g.fillStyle = '#141838'; g.fill(op); ink(g, op, 2.2);
    if (inside) inside(g);
    const d = A.door ?? 1, a = (1 - d) * 2.0, dw = DOOR.x1 - DOOR.x0, xe = DOOR.x0 + dw * Math.cos(a), sk = dw * Math.sin(a) * .16;
    const pn = P2(q => { q.moveTo(DOOR.x0, DOOR.yb); q.lineTo(DOOR.x0, DOOR.yt + dw * .5); q.quadraticCurveTo(DOOR.x0, DOOR.yt, (DOOR.x0 + xe) / 2, DOOR.yt - sk); q.quadraticCurveTo(xe, DOOR.yt - sk, xe, DOOR.yt + dw * .5 - sk); q.lineTo(xe, DOOR.yb + sk); q.closePath(); });
    if (Math.abs(xe - DOOR.x0) > 4) { paint(g, pn, mixHex(HW, '#ffffff', .12), HW_D, 6); g.strokeStyle = rgba('#3e2210', .6); g.lineWidth = 2.4; for (let k = 1; k < 4; k++) { const xx = lerp(DOOR.x0, xe, k / 4); g.beginPath(); g.moveTo(xx, DOOR.yt + 40); g.lineTo(xx, DOOR.yb); g.stroke(); } ink(g, pn, 2.2);
      leafCord(g, P2(q => { for (const yy of [DOOR.yb - 50, DOOR.yt + 90]) { q.moveTo(DOOR.x0, yy); q.lineTo(lerp(DOOR.x0, xe, .7), yy + (yy > -100 ? sk * .5 : -sk * .5)); } }), 5, { ink: 1.6 }); gpush(DOOR.x0 + 30, DOOR.yt + 120, 60, .9); }
    g.restore(); }
  // the gangplank to the ground
  if ((A.ramp || 0) > 0 && pk >= 1) { const rp = A.ramp, fx = DOOR.x1 + lerp(10, 360, rp), fy = lerp(DOOR.yb + 10, 0, rp);
    const rm = P2(q => { q.moveTo(DOOR.x0 + 20, DOOR.yb); q.lineTo(DOOR.x1, DOOR.yb - 4); q.lineTo(fx + 10, fy - 14); q.lineTo(fx, fy); q.lineTo(DOOR.x0 + 30, DOOR.yb + 16); q.closePath(); });
    paint(g, rm, mixHex(HW, '#ffffff', .1), HW_D, 4); ink(g, rm, 2); g.strokeStyle = rgba('#3e2210', .6); g.lineWidth = 2; for (let k = 1; k < 6; k++) { const u = k / 6; g.beginPath(); g.moveTo(lerp(DOOR.x0 + 25, fx + 4, u), lerp(DOOR.yb + 8, fy - 6, u) - 8); g.lineTo(lerp(DOOR.x0 + 25, fx + 4, u) + 4, lerp(DOOR.yb + 8, fy - 6, u) + 8); g.stroke(); } }
  // 3. the house on the deck: rose walls, arched windows
  const hs = seg(b, .62, .84);
  if (hs > 0) { g.save(); g.beginPath(); g.rect(-900, -305 - 260 * hs, 1800, 260 * hs + 2); g.clip();
    const wall = P2(q => q.rect(-440, -560, 880, 258)); paint(g, wall, ROSE, ROSE_D, 10);
    g.save(); g.clip(wall); g.strokeStyle = rgba(ROSE_D, .5); g.lineWidth = 2.2; for (let y = -520; y < -300; y += 44) { g.beginPath(); g.moveTo(-440, y); g.lineTo(440, y); g.stroke(); } g.restore(); ink(g, wall, 2.4);
    for (const x of [-330, -165, 0, 165]) { const w = P2(q => archP(q, x - 40, x + 40, -350, -500)); g.fillStyle = ULTRA_D; g.fill(w); ink(g, w, 2);
      const fr = P2(q => { archP(q, x - 52, x + 52, -340, -512); archP(q, x - 40, x + 40, -350, -500); }); leaf(g, fr, [x - 52, -512, 104, 172], { lw: 1.6, rimW: 2, rule: 'evenodd' }); }
    const nw = P2(q => archP(q, WIN.x - WIN.w / 2, WIN.x + WIN.w / 2, WIN.yb, WIN.yt)); g.fillStyle = '#141838'; g.fill(nw); ink(g, nw, 2);
    const fr = P2(q => { archP(q, WIN.x - WIN.w / 2 - 14, WIN.x + WIN.w / 2 + 14, WIN.yb + 12, WIN.yt - 14); archP(q, WIN.x - WIN.w / 2, WIN.x + WIN.w / 2, WIN.yb, WIN.yt); });
    leaf(g, fr, [WIN.x - 70, WIN.yt - 14, 140, WIN.yb - WIN.yt + 30], { lw: 1.6, rimW: 2, rule: 'evenodd' }); gpush(WIN.x, WIN.yt + 40, 80, 1);
    if (A.win) A.win(g);
    for (const x of [-460, 420]) { const p = P2(q => q.rect(x, -575, 40, 275)); paint(g, p, mixHex(ROSE, '#ffffff', .15), ROSE_D, 5); ink(g, p, 2); }
    g.restore(); }
  // 4. the roof, tiles, gold ridge
  const rf = seg(b, .82, .97);
  if (rf > 0) { g.save(); g.beginPath(); g.rect(-900, -560 - 200 * rf, 1800, 200 * rf + 2); g.clip();
    const roof = P2(q => { q.moveTo(-530, -560); q.lineTo(-400, -730); q.lineTo(400, -730); q.lineTo(530, -560); q.closePath(); }); paint(g, roof, VERM, VERM_D, 12);
    g.save(); g.clip(roof); g.strokeStyle = rgba(VERM_D, .8); g.lineWidth = 2.6; for (let y = -716; y < -560; y += 30) { g.beginPath(); g.moveTo(-600, y); g.lineTo(600, y); g.stroke(); for (let x = -600 + ((y / 30) % 2) * 18; x < 600; x += 36) { g.beginPath(); g.moveTo(x, y); g.lineTo(x, y + 30); g.stroke(); } } g.restore();
    ink(g, roof, 2.6); hiLine(g, [[-510, -566], [-396, -720]], 2.4, .7);
    g.restore(); }
  // 5. gold laid last: the gunwale fillet, the ridge, the finials
  const gl = seg(b, .95, 1);
  if (gl > 0) { g.save(); g.beginPath(); g.rect(-900, -900, 1800 * gl, 1000); g.clip();
    leafCord(g, P2(q => { q.moveTo(-770, -366); q.quadraticCurveTo(-690, -312, -600, -310); q.lineTo(600, -310); q.quadraticCurveTo(690, -312, 770, -366); }), 9, { ink: 2 });
    leafCord(g, P2(q => { q.moveTo(-400, -732); q.lineTo(400, -732); }), 10, { ink: 2 });
    for (const x of [-400, 400]) { const fn = P2(q => q.arc(x, -752, 20, 0, TAU)); leaf(g, fn, [x - 20, -772, 40, 40], { lw: 1.6, rimW: 2 }); gpush(x, -752, 50, .9); }
    for (const x of [-790, 790]) { const fn = P2(q => q.arc(x, -398, 16, 0, TAU)); leaf(g, fn, [x - 16, -414, 32, 32], { lw: 1.6, rimW: 2 }); }
    gpush(0, -320, 700, .8); gpush(0, -732, 400, .8);
    g.restore(); }
  g.restore();
}

// ---------------------------------------------------------------- the water of the flood
function drawWater(g, st) {
  const WL = st.wl, t = st.t; if (WL > GY + 160) return;
  const top = []; for (let x = -3000; x <= WW + 3000; x += 40) top.push([x, WL + 9 * Math.sin(x / 70 + t * 2.2) + 6 * Math.sin(x / 23 - t * 3.1)]);
  const p = polyPath(top.concat([[WW + 3000, 7000], [-3000, 7000]]), true);
  paint(g, p, AZUR, AZUR_D, 20);
  g.save(); g.clip(p);
  const gr = g.createLinearGradient(0, WL, 0, WL + 1600); gr.addColorStop(0, 'rgba(60,110,170,0)'); gr.addColorStop(1, 'rgba(20,40,110,.5)'); g.fillStyle = gr; g.fillRect(-3000, WL, WW + 6000, 6000);
  g.strokeStyle = 'rgba(255,252,238,.78)'; g.lineCap = 'round';
  for (let r = 0; r < 22; r++) { const y = WL + 46 + r * 74, sc = .9 + r * .05; g.lineWidth = 2.4 * LWH; g.beginPath();
    for (let x = -1200 + ((r * 37 + t * 40 * (r % 2 ? 1 : -1)) % 120); x < WW + 1200; x += 120) { g.moveTo(x - 16 * sc + 16 * sc * Math.cos(Math.PI * 1.1), y + 16 * sc * Math.sin(Math.PI * 1.1)); g.arc(x, y, 16 * sc, Math.PI * 1.1, Math.PI * 1.9); }
    g.stroke(); }
  if (st.wind > 0) { g.strokeStyle = `rgba(255,252,238,${.7 * st.wind})`; g.lineWidth = 3.2 * LWH; for (let k = 0; k < 40; k++) { const y = WL + 40 + (k * 97) % 1400, ph = (t * .32 + k * .137) % 1, x = lerp(WW + 1200, -1200, ph), len = 300 + 120 * Math.sin(k);
      g.beginPath(); g.moveTo(x, y); g.bezierCurveTo(x + len * .3, y - 14, x + len * .6, y + 10, x + len, y - 4); g.stroke(); } }
  g.restore();
  ink(g, polyPath(top), 2.6);
  g.fillStyle = 'rgba(255,252,238,.92)'; for (let i = 0; i < top.length; i += 2) { const [x, y] = top[i]; g.beginPath(); g.arc(x, y + 3, 5 + 3 * Math.sin(x * .05 + t * 4), 0, TAU); g.fill(); }
}

// ---------------------------------------------------------------- animals
function drawElephant(g, x, y, dir, s, ph, mv) {
  g.save(); g.translate(x, y); g.scale(dir * s, s); const C0 = ASH, C1 = ASH_D;
  for (const [lx, o, fr] of [[-60, 0, 0], [40, .5, 0], [-40, .5, 1], [60, 0, 1]]) { const a = mv * Math.sin((ph + o) * TAU) * .3, lg = tubePath([[lx, -90], [lx + Math.sin(a) * 14, -45], [lx + Math.sin(a) * 22, -4]], [30, 26, 26]);
    paint(g, lg, fr ? C0 : C1, mixHex(C1, '#000000', .25), 4); ink(g, lg, 2.2); }
  const body = P2(q => { q.moveTo(-96, -90); q.bezierCurveTo(-100, -170, 70, -186, 96, -120); q.bezierCurveTo(104, -90, 90, -64, 60, -60); q.lineTo(-70, -58); q.bezierCurveTo(-96, -62, -100, -76, -96, -90); q.closePath(); });
  paint(g, body, C0, C1, 10); ink(g, body, 2.4);
  const head = P2(q => { q.moveTo(70, -160); q.bezierCurveTo(110, -190, 150, -170, 146, -130); q.bezierCurveTo(150, -100, 160, -60, 170, -30 + 6 * Math.sin(ph * TAU)); q.lineTo(156, -26); q.bezierCurveTo(140, -60, 128, -90, 104, -96); q.bezierCurveTo(80, -100, 66, -130, 70, -160); q.closePath(); });
  paint(g, head, C0, C1, 6); ink(g, head, 2.2);
  const ear = P2(q => q.ellipse(84, -128, 26, 36, -.2, 0, TAU)); paint(g, ear, mixHex(C0, ROSE, .25), C1, 5); ink(g, ear, 2);
  const tusk = P2(q => { q.moveTo(132, -104); q.quadraticCurveTo(156, -92, 166, -110); q.quadraticCurveTo(150, -100, 136, -112); q.closePath(); }); g.fillStyle = WHITE; g.fill(tusk); ink(g, tusk, 1.6);
  g.fillStyle = INK; g.beginPath(); g.arc(122, -146, 3.4, 0, TAU); g.fill();
  const cloth = P2(q => { q.moveTo(-50, -164); q.quadraticCurveTo(0, -176, 40, -166); q.lineTo(34, -108); q.lineTo(-44, -106); q.closePath(); }); paint(g, cloth, VERM, VERM_D, 5); ink(g, cloth, 2); pearlLine(g, [[-42, -114], [32, -116]], 10, 2, .9);
  hiLine(g, [[-84, -120], [-20, -168], [50, -164]], 2.4, .7);
  g.restore();
}
function drawDeer(g, x, y, dir, s, ph, mv) {
  g.save(); g.translate(x, y); g.scale(dir * s, s); const C0 = '#c98a5a', C1 = '#8e5a34';
  for (const [lx, o] of [[-40, 0], [-28, .5], [34, .25], [46, .75]]) { const a = mv * Math.sin((ph + o) * TAU) * .45, lg = tubePath([[lx, -64], [lx + Math.sin(a) * 14, -32], [lx + Math.sin(a) * 20, -2]], [9, 7, 6]); paint(g, lg, C1, mixHex(C1, '#000000', .2), 2); ink(g, lg, 1.8); }
  const body = P2(q => { q.moveTo(-54, -82); q.bezierCurveTo(-50, -108, 40, -108, 56, -88); q.bezierCurveTo(64, -74, 56, -60, 40, -58); q.lineTo(-44, -58); q.bezierCurveTo(-60, -62, -60, -74, -54, -82); q.closePath(); });
  paint(g, body, C0, C1, 7); ink(g, body, 2.2);
  const nk = P2(q => { q.moveTo(36, -96); q.lineTo(60, -142); q.bezierCurveTo(74, -150, 88, -140, 90, -130); q.lineTo(70, -124); q.lineTo(56, -84); q.closePath(); }); paint(g, nk, C0, C1, 5); ink(g, nk, 2);
  leafCord(g, P2(q => { q.moveTo(64, -146); q.lineTo(52, -186); q.moveTo(57, -168); q.lineTo(40, -178); q.moveTo(70, -146); q.lineTo(86, -184); q.moveTo(80, -170); q.lineTo(96, -176); }), 4, { ink: 1.4 });
  g.fillStyle = INK; g.beginPath(); g.arc(76, -136, 2.6, 0, TAU); g.fill();
  for (let i = 0; i < 5; i++) triad(g, -30 + i * 16, -86, 1.8, .85, i);
  g.restore();
}
function drawBeast(g, B, t) {
  if (B.k === 'lion') return drawLion(g, { x: B.x, y: B.y, dir: B.dir, s: B.s, mv: B.mv, ph: B.ph, mouth: 0 }, t);
  if (B.k === 'horse') { g.save(); g.translate(B.x, B.y); g.scale(B.s, B.s); drawHorse(g, 0, 0, B.dir, B.mv ? B.ph : .1, B.col); g.restore(); return; }
  if (B.k === 'elephant') return drawElephant(g, B.x, B.y, B.dir, B.s, B.ph, B.mv);
  if (B.k === 'deer') return drawDeer(g, B.x, B.y, B.dir, B.s, B.ph, B.mv);
  if (B.k === 'sheep') { g.save(); g.translate(B.x, B.y); g.scale(B.s, B.s); drawSheep(g, 0, 0, B.dir, 1, B.mv ? t : 0); g.restore(); }
}
// the dove: white lead body, flapping wings, an olive leaf of gold leaf in its beak
function drawDove(g, D) {
  const s = D.s || 1, fl = D.flap || 0;
  g.save(); g.translate(D.x, D.y); g.rotate(D.rot || 0); g.scale(D.dir * s, s);
  const wing = k => P2(q => { const a = fl * k; q.moveTo(-6, -4); q.bezierCurveTo(-20, -30 - 40 * a, -50, -54 - 50 * a, -70, -48 - 70 * a); q.bezierCurveTo(-54, -30 - 30 * a, -40, -10, -20, 8); q.closePath(); });
  const wb = wing(Math.sin(D.ph * TAU) * .5 + .5); paint(g, wb, '#d9d6e6', '#9c98b4', 4); ink(g, wb, 1.8);
  const tail = P2(q => { q.moveTo(-30, 0); q.lineTo(-66, -8); q.lineTo(-68, 10); q.lineTo(-30, 10); q.closePath(); }); paint(g, tail, WHITE, '#c9c0ae', 3); ink(g, tail, 1.6);
  const body = P2(q => { q.moveTo(-36, 4); q.bezierCurveTo(-30, -18, 10, -22, 26, -14); q.bezierCurveTo(36, -24, 52, -22, 54, -8); q.bezierCurveTo(54, 2, 44, 6, 36, 6); q.bezierCurveTo(20, 18, -20, 18, -36, 4); q.closePath(); });
  paint(g, body, WHITE, '#c9c0ae', 5); ink(g, body, 2);
  const wf = wing(Math.sin(D.ph * TAU + .6) * .5 + .5); g.save(); g.translate(14, 0); paint(g, wf, WHITE, '#b9b4c8', 5); ink(g, wf, 2);
  g.strokeStyle = 'rgba(120,115,150,.6)'; g.lineWidth = 1.6; for (let k = 0; k < 3; k++) { g.beginPath(); g.moveTo(-14 - k * 10, -6 - k * 4); g.lineTo(-40 - k * 8, -40 - k * 6 - 40 * fl); g.stroke(); } g.restore();
  const bk = P2(q => { q.moveTo(53, -12); q.lineTo(64, -8); q.lineTo(53, -4); q.closePath(); }); g.fillStyle = '#e08a5a'; g.fill(bk); ink(g, bk, 1.2);
  g.fillStyle = INK; g.beginPath(); g.arc(44, -11, 2.4, 0, TAU); g.fill();
  if (D.leaf > 0) { const k = D.leaf, lf = P2(q => { q.moveTo(60, -8); q.quadraticCurveTo(76, -26 * k, 98 * k + 2, -12 * k - 6); q.quadraticCurveTo(80, 4 * k, 60, -8); q.closePath(); });
    leaf(g, lf, [56, -40, 50, 40], { lw: 1.4, rimW: 1.5 }); g.strokeStyle = 'rgba(92,48,4,.7)'; g.lineWidth = 1.2; g.beginPath(); g.moveTo(62, -8); g.lineTo(92 * k, -12 * k - 4); g.stroke();
    const M = g.getTransform(); gpush(D.x + D.dir * 80 * s, D.y - 10 * s, 40 * s, 1.2); }
  g.restore();
}
function drawHammer(g, h, a) { g.save(); g.translate(h[0], h[1]); g.rotate(a); const hd = P2(q => { q.rect(-4, -40, 8, 46); }); paint(g, hd, WOOD, WOOD_D, 2); ink(g, hd, 1.4); const m = P2(q => q.rect(-14, -50, 28, 14)); paint(g, m, ASH, ASH_D, 3); ink(g, m, 1.6); g.restore(); }
function drawAltar(g, x, y, k, fire, t) {   // stones laid one by one; fire on top
  if (k <= 0) return; const st = [[-60, 0], [0, 0], [60, 0], [-30, -44], [30, -44], [0, -88]];
  const n = Math.ceil(k * st.length);
  for (let i = 0; i < n; i++) { const [dx, dy] = st[i], p = P2(q => q.rect(x + dx - 30 - (dy > -80 ? 0 : 10), y + dy - 44, 60 + (dy > -80 ? 0 : 20), 44)); paint(g, p, i % 2 ? '#e6d6cc' : '#d9c4c8', '#b7a196', 6); ink(g, p, 2); hiLine(g, [[x + dx - 24, y + dy - 38], [x + dx + 20, y + dy - 38]], 1.8, .7); }
  if (fire > 0) drawFlame(g, x, y - 132, 44, t, fire);
}

// ---------------------------------------------------------------- the world at time t
function drawWorld(g, st) {
  const t = st.t; DIM = st.dim; GP = [];
  drawSky(g); drawStars(g);
  if (st.sun) drawSun(g, st.sun.x, st.sun.y, 100, t);
  for (const c of WD.clouds) drawCloud(g, c);
  if (st.storm > 0) for (const c of WD.storm) drawStormCloud(g, c, st.storm);
  for (const S of WD.far) drawSpire(g, S);
  for (const S of WD.back) drawSpire(g, S);
  drawLand(g, st);
  drawCity(g, st);
  drawTufts(g, st.green, false);
  for (const O of WD.olives) drawOlive(g, O.x, O.y, O.s);
  drawArarat(g);
  for (const S of WD.araS) drawSpire(g, S);
  drawTufts(g, st.green, true);
  for (const S of WD.rocks) drawSpire(g, S);
  if (st.bolt) drawBolt(g, st.bolt);
  drawFountains(g, st);
  if (st.ark) drawArk(g, st.ark, t, st.inside);
  if (st.altar) drawAltar(g, ALTAR.x, ALTAR.y, st.altar.k, st.altar.fire, t);
  const ground = [];
  for (const B of st.beasts || []) ground.push({ y: B.y, f: () => drawBeast(g, B, t), clip: B.clip });
  for (const F of st.figs || []) ground.push({ y: F.y, f: () => { const r = drawFig(g, F); if (F.hammer && r) drawHammer(g, r.handF, F.hammer); if (F.dove && r) drawDove(g, { ...F.dove, x: r.handF[0] + F.dir * 20, y: r.handF[1] - 18 }); }, clip: F.clip });
  ground.sort((a, b) => a.y - b.y);
  for (const o of ground) { if (o.clip) { g.save(); g.beginPath(); g.rect(o.clip, -5000, 20000, 15000); g.clip(); o.f(); g.restore(); } else o.f(); }
  drawWater(g, st);
  drawRain(g, st);
  if (st.hand) drawHandOfGod(g, st.hand.x, st.hand.y, st.hand.k, t);
  if (st.dove) drawDove(g, st.dove);
}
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

function drawSun(g, x, y, r, t) {
  for (let k = 0; k < 16; k++) { const a = k / 16 * TAU + t * .02, r1 = r * 1.12, r2 = r * (k % 2 ? 1.5 : 1.75), ray = P2(q => { q.moveTo(x + Math.cos(a - .08) * r1, y + Math.sin(a - .08) * r1); q.lineTo(x + Math.cos(a) * r2, y + Math.sin(a) * r2); q.lineTo(x + Math.cos(a + .08) * r1, y + Math.sin(a + .08) * r1); q.closePath(); });
    leaf(g, ray, [x - r2, y - r2, r2 * 2, r2 * 2], { lw: 1.6, rimW: 2 }); }
  const d = P2(q => q.arc(x, y, r, 0, TAU)); leaf(g, d, [x - r, y - r, 2 * r, 2 * r], { lw: 2.4, rimW: 5 }); pearls(g, x, y, r * .86, 22, 2.6, .85); gpush(x, y, r * 3, 1.2);
}
