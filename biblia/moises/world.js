'use strict';
// Moisés e o Mar Vermelho (Êxodo 14): one painted world, 5600 × 2700. Egypt's shore on the left, the sea as a band that comes
// toward us down the middle, the far shore (Sinai) on the right. The corridor opens across the band; walls of water above and below it.

const WW = 5600, WH = 2700, GY = 2335;                 // GY: where feet stand on both shores and in the corridor
const HOR = 1450;                                        // the horizon
const SEA = { tl: 2300, tr: 3300, bl: 1650, br: 3950, yb: 3000 };
const seaL = y => lerp(SEA.tl, SEA.bl, (y - HOR) / (SEA.yb - HOR)), seaR = y => lerp(SEA.tr, SEA.br, (y - HOR) / (SEA.yb - HOR));
const MOSES0 = { x: 1880, y: GY }, MOSES1 = { x: 3760, y: GY };
let WD = null;
function topAt(x) { return HOR - 30 - 40 * Math.sin(x / 700); }

function buildWorld() {
  const R = mulberry(23);
  const sky = skyBits(R, topAt, 38);
  const back = [], far = [];
  cluster(far, R, 900, HOR + 20, 380, 260, 4, [PALE.ro, PALE.lil, PALE.az], { pale: true });
  cluster(far, R, 300, HOR + 30, 300, 220, 3, [PALE.lil, PALE.ro], { pale: true, shift: 1 });
  cluster(back, R, 4500, HOR + 30, 760, 330, 4, [MIDP.ro, MIDP.li, MIDP.az]);
  cluster(back, R, 5250, HOR + 40, 600, 280, 4, [MIDP.li, MIDP.az, MIDP.ro], { shift: 1 });
  cluster(back, R, 3950, HOR + 40, 420, 230, 3, [MIDP.az, MIDP.ve]);
  const clouds = [{ x: 1300, y: 600, w: 900, s: 1.1 }, { x: 2900, y: 380, w: 760, s: .9 }, { x: 4600, y: 700, w: 980, s: 1.15 }].map(c => ({ ...c, bumps: Array.from({ length: 9 }, () => .6 + R() * .7) }));
  // the people of Israel: where they camp, where they end up on the far shore
  const cols = [[MIDP.az[0], MIDP.az[1], MIDP.az[2]], [VERDI, VERDI_D, '#9fd8c0'], [ROSE, ROSE_D, '#f4c4b6'], [LILAC, LILAC_D, LILAC_L], [AZUR, AZUR_D, AZUR_L], ['#c9a46a', '#8a6a3a', '#ead2a4']];
  const hair = ['#3a2416', '#5a3418', '#7a4518', '#2a1a10', '#a9a39a'];
  const people = [];
  for (let i = 0; i < 18; i++) { const row = i % 3, kid = i % 7 === 3;
    people.push({ x0: 1120 + (i * 37) % 700 + row * 18, y0: GY - 30 + row * 30, x1: 3950 + (i * 53) % 900, y1: GY - 30 + ((i + 1) % 3) * 30,
      s: kid ? .72 : .95 + R() * .1, tun: cols[i % cols.length], hair: hair[i % hair.length], beard: !kid && i % 3 === 0 ? hair[(i + 2) % hair.length] : null, ph: R(), dir0: 1, k: i }); }
  people.sort((a, b) => a.y0 - b.y0);
  const miriam = { x: 4380, y: GY + 10 };
  const chariots = [0, 1, 2, 3, 4, 5].map(i => ({ i, pharaoh: i === 0, row: i % 2, x2: 900 - i * 320, y2: GY - 10 + (i % 2) * 40, x3: 3380 - i * 290, ph0: R() }));
  const waves = []; for (let r = 0; r < 26; r++) { const y = HOR + 30 + Math.pow(r / 25, 1.5) * (WH + 200 - HOR); for (let k = 0; k < 40; k++) waves.push({ y, u: (k + (r % 2) * .5) / 40, s: .4 + 1.6 * Math.pow(r / 25, 1.3) }); }
  const pebbles = []; for (let i = 0; i < 60; i++) pebbles.push([seaL(GY) - 80 + R() * (seaR(GY) - seaL(GY) + 160), GY - 60 + R() * 120, 3 + R() * 5]);
  const rocks = []; cluster(rocks, R, 250, 2700, 260, 170, 3, [MIDP.ro, MIDP.li]); cluster(rocks, R, 5300, 2720, 300, 180, 3, [MIDP.li, MIDP.az]); cluster(rocks, R, 1150, 2760, 170, 130, 2, [MIDP.az, MIDP.ro]);
  WD = { ...sky, back, far, clouds, rocks, people, miriam, chariots, waves, pebbles };
}

// ---------------------------------------------------------------- land and sea
function drawLand(g) {
  const pts = []; for (let x = -3000; x <= WW + 3000; x += 100) pts.push([x, topAt(x)]);
  const land = polyPath(pts.concat([[WW + 3000, 6000], [-3000, 6000]]), true);
  paint(g, land, '#c9987c', '#9c6c58', 24); ink(g, land, 2.6);
  hiLine(g, pts.map(q => [q[0], q[1] + 8]), 2.2, .5);
  const R = mulberry(9); g.strokeStyle = 'rgba(120,70,52,.55)'; g.lineWidth = 2.4;
  for (let i = 0; i < 160; i++) { const x = R() * WW, y = HOR + 60 + R() * (WH - HOR); g.beginPath(); g.moveTo(x - 18, y); g.quadraticCurveTo(x, y - 6, x + 18, y); g.stroke(); }
  for (let i = 0; i < 90; i++) triad(g, R() * WW, HOR + 80 + R() * (WH - HOR), 2.4, .65, R() * 9);
  const near = polyPath([[-3000, 2640], [1200, 2610], [2600, 2660], [4200, 2620], [WW + 1200, 2640], [WW + 3000, 6000], [-3000, 6000]], true);
  paint(g, near, '#b07e66', '#87594a', 18); ink(g, near, 2.4);
}
// open: 0 = sea whole, 1 = corridor fully open. hole is the corridor rectangle (top, bottom)
function corridor(open) { return { top: GY - 300 * open, bot: GY + 80 * open }; }
function seaPath() { const p = new Path2D(); p.moveTo(SEA.tl, HOR); p.lineTo(SEA.tr, HOR); p.lineTo(SEA.br, SEA.yb); p.lineTo(SEA.bl, SEA.yb); p.closePath(); return p; }
function holeClip(open) { const p = new Path2D(); p.rect(-2000, -2000, WW + 4000, WH + 4000); if (open > .002) { const c = corridor(open); p.rect(-2000, c.top, WW + 4000, c.bot - c.top); } return p; }
function drawCorridorFloor(g, open) {
  if (open < .002) return; const c = corridor(open);
  const fl = P2(q => { q.moveTo(seaL(c.top), c.top); q.lineTo(seaR(c.top), c.top); q.lineTo(seaR(c.bot), c.bot); q.lineTo(seaL(c.bot), c.bot); q.closePath(); });
  g.fillStyle = '#d6c8a8'; g.fill(fl); g.save(); g.clip(fl);
  for (const [x, y, r] of WD.pebbles) if (y > c.top && y < c.bot) { g.fillStyle = '#b8aa8c'; g.beginPath(); g.ellipse(x, y, r * 1.4, r, 0, 0, TAU); g.fill(); }
  g.strokeStyle = 'rgba(140,118,84,.5)'; g.lineWidth = 2.4; for (let x = seaL(c.top); x < seaR(c.top); x += 90) { g.beginPath(); g.moveTo(x, GY + 20); g.quadraticCurveTo(x + 22, GY + 12, x + 44, GY + 20); g.stroke(); }
  g.restore();
}
function drawSea(g, st) {
  const open = st.open, t = st.t, p = seaPath();
  g.save(); g.clip(holeClip(open), 'evenodd'); g.fillStyle = AZUR; g.fill(p); g.clip(p);
  const gr = g.createLinearGradient(0, HOR, 0, SEA.yb); gr.addColorStop(0, 'rgba(20,40,110,.55)'); gr.addColorStop(1, 'rgba(60,110,170,0)'); g.fillStyle = gr; g.fillRect(SEA.bl - 400, HOR, SEA.br - SEA.bl + 800, SEA.yb - HOR);
  // rows of scalloped waves in white lead, larger toward us, drifting
  g.strokeStyle = 'rgba(255,252,238,.8)'; g.lineCap = 'round';
  for (const w of WD.waves) { const L = seaL(w.y), Rr = seaR(w.y), x = L + ((w.u + t * .015 * w.s) % 1) * (Rr - L), r = 9 * w.s; g.lineWidth = 2.2 * Math.sqrt(w.s) * LWH; g.beginPath(); g.arc(x, w.y, r, Math.PI * 1.1, Math.PI * 1.9); g.stroke(); }
  // the east wind: long streaks running from right to left
  if (st.wind > 0) { g.strokeStyle = `rgba(255,252,238,${.6 * st.wind})`; g.lineWidth = 3 * LWH; for (let k = 0; k < 24; k++) { const y = HOR + 60 + (k * 97) % (SEA.yb - HOR - 100), ph = ((t * .35 + k * .137) % 1), x = lerp(SEA.br + 300, SEA.bl - 300, ph), len = 260 + 120 * Math.sin(k);
      g.beginPath(); g.moveTo(x, y); g.bezierCurveTo(x + len * .3, y - 14, x + len * .6, y + 10, x + len, y - 4); g.stroke(); } }
  g.restore();
  g.save(); g.clip(holeClip(open), 'evenodd'); rimShade(g, p, AZUR_D, 22); g.strokeStyle = INK; g.lineWidth = 2.6 * LWK; g.lineJoin = 'round'; g.stroke(p); g.restore();
  if (MK) { MK.g.save(); MK.g.setTransform(MK.pre.multiply(g.getTransform())); MK.g.clip(holeClip(open), 'evenodd'); MK.g.globalCompositeOperation = 'destination-out'; MK.g.fillStyle = '#000'; MK.g.fill(p); MK.g.restore(); }
  if (open > .002) {   // the walls: a deep face under the far wall's crest, a crest of white lead on the near wall
    const c = corridor(open), face = P2(q => { q.moveTo(seaL(c.top) - 20, c.top); q.lineTo(seaR(c.top) + 20, c.top); q.lineTo(seaR(c.top) + 20, c.top - 160 * open); q.lineTo(seaL(c.top) - 20, c.top - 160 * open); q.closePath(); });
    g.save(); g.clip(seaPath()); g.fillStyle = AZUR_D; g.fill(face); g.strokeStyle = 'rgba(255,252,238,.55)'; g.lineWidth = 2.4 * LWH;
    for (let x = seaL(c.top); x < seaR(c.top); x += 46) { const ph = (t * 1.6 + x * .01) % 1; g.beginPath(); g.moveTo(x, c.top - 160 * open + 10); g.bezierCurveTo(x + 8, c.top - 110 * open, x - 8, c.top - 60 * open, x + 4 * Math.sin(ph * TAU), c.top - 6); g.stroke(); }
    g.restore();
    for (const [y, sgn] of [[c.top, -1], [c.bot, 1]]) { g.fillStyle = 'rgba(255,252,238,.92)'; for (let x = seaL(y); x < seaR(y); x += 26) { const r = 8 + 4 * Math.sin(x * .07 + t * 5); g.beginPath(); g.arc(x, y + sgn * 2, r * (sgn < 0 ? 1 : .8), 0, TAU); g.fill(); }
      g.strokeStyle = INK; g.lineWidth = 1.6 * LWK; g.beginPath(); g.moveTo(seaL(y), y); g.lineTo(seaR(y), y); g.stroke(); }
  }
  if (st.spray > 0) { const c = { y: GY - 100 }, R = mulberry(5); g.fillStyle = `rgba(255,252,238,${.9 * Math.sin(Math.PI * st.spray)})`;
    for (let i = 0; i < 160; i++) { const x = lerp(seaL(c.y), seaR(c.y), R()), y = c.y - R() * 380 * st.spray - 40, r = 4 + R() * 10; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); } }
}

// ---------------------------------------------------------------- the world at time t (st built by the shots)
function drawWorld(g, st) {
  const t = st.t; DIM = st.dim; GP = [];
  drawSky(g); drawStars(g); for (const c of WD.clouds) drawCloud(g, c);
  for (const S of WD.far) drawSpire(g, S); for (const S of WD.back) drawSpire(g, S);
  drawLand(g);
  drawCorridorFloor(g, st.open);
  for (const S of WD.rocks) drawSpire(g, S);
  if (st.pillar) drawPillar(g, st.pillar.x, GY + 20, 980, st.pillar.fire, t);
  // Egypt: the chariots (drawn before the sea so the closing water covers those inside it)
  for (const C of st.chariots || []) drawChariot(g, C, t);
  if (st.veil > 0 && st.pillar) { const vx = st.pillar.x - 90, gr = g.createLinearGradient(vx - 400, 0, vx, 0); gr.addColorStop(0, `rgba(8,12,46,${.6 * st.veil})`); gr.addColorStop(1, 'rgba(8,12,46,0)'); g.fillStyle = gr; g.fillRect(-1500, -500, vx + 1500, WH + 1500); }
  // Israel
  for (const P of st.people || []) drawFig(g, P);
  if (st.moses) drawFig(g, st.moses);
  drawSea(g, st);
  if (st.wheel) { const [x, y, a] = st.wheel; drawWheel(g, x, y, 34, a); }
}
