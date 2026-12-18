'use strict';
// Noé e o dilúvio: the shots, locked to the voice (TIMING from timing.js). L(i) = line i+1.
const L = i => TIMING[i];
const EP = { title: 'NOÉ', ref: 'Gênesis 6–8', dur: +(L(10).e + 5.2).toFixed(2) };
const H0 = L(10).s + 3.6;                                  // the holy card comes in
const T = (a, b, t) => ss(seg(t, a, b));
const walk = (F, x, k = 22) => { F.step = Math.sin(x / k); F.bob = -Math.abs(Math.sin(x / k)) * 3; };
// key times
const SHUT = () => L(4).s + .4, RISE0 = () => L(5).s + 2.0, DRIFT0 = () => L(6).s, DRIFT1 = () => L(7).s + 2.2, DROP0 = () => L(7).s + 2.0, TOUCH = () => L(7).s + 5.6, DROP1 = () => L(9).s - 1;
const SUNSET = { x: 3500, y: HOR - 70 };
const REL = () => L(8).s + .55, BACK0 = () => L(8).s + 1.9, LAND = () => L(8).s + 6.0, OPEN = () => L(8).e + .4;
const BOLTS = [[33.0, 1250], [35.7, 3600], [37.5, 900], [41.4, 3900], [44.1, 2000]];

// ---------------------------------------------------------------- water and the ark
function waterLevel(t) {
  if (t < RISE0()) return GY + 400;
  if (t < DROP0()) return lerp(GY + 150, WLMAX, eio(seg(t, RISE0(), L(6).e)));
  if (t < TOUCH()) return lerp(WLMAX, ARY - DRAFT, ss(seg(t, DROP0(), TOUCH())));
  return lerp(ARY - DRAFT, GY + 260, eo2(seg(t, TOUCH(), DROP1())));
}
function arkAt(t) {
  const wl = waterLevel(t), u = T(DRIFT0(), DRIFT1(), t), x = lerp(ARK0.x, ARK1.x, u), ground = u > .99 ? ARY : (u < .01 ? GY : 9999);
  const y = Math.min(ground, wl + DRAFT), fl = clamp((ground - (wl + DRAFT)) / 40);
  let door = 0, ramp = 1;
  if (t > L(4).s - .2) { ramp = 1 - T(L(4).s - .2, L(4).s + .3, t); door = T(SHUT(), SHUT() + .9, t); }
  if (t > OPEN()) { door = 1 - T(OPEN(), OPEN() + .8, t); ramp = T(OPEN() + .5, OPEN() + 1.2, t); }
  return { x, y, s: 1, rot: .028 * Math.sin(t * 1.4) * fl + .01 * Math.sin(t * 2.3) * fl, build: T(L(2).s - .3, L(2).e + .4, t), door, ramp };
}
// a path for walkers: polyline, distance d along it
function along(P, d) { for (let i = 1; i < P.length; i++) { const l = Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); if (d <= l || i === P.length - 1) { const u = clamp(d / l); return [lerp(P[i - 1][0], P[i][0], u), lerp(P[i - 1][1], P[i][1], u), Math.sign(P[i][0] - P[i - 1][0])]; } d -= l; } }
const LEN = { noe: 130, mulher: 120, sem: 120, cao: 120, jafe: 120, w1: 110, w2: 110, w3: 120, lion: 200, horse: 190, elephant: 260, sheep: 100, deer: 150 };
function queue() { const q = []; let o = 0; WD.fam.forEach(f => { q.push({ who: f, o }); o += LEN[f.k]; }); WD.beasts.forEach((b, i) => { q.push({ who: b, o, beast: true }); o += LEN[b.k] * (i % 2 ? 1.15 : .55); }); return q; }

// ---------------------------------------------------------------- people and animals
function famFig(f, x, y, dir, o = {}) { return { x, y, dir, s: f.s, tun: f.tun, cloak: f.cloak, long: f.long, hair: f.hair, beard: f.beard, armF: [.25, .3], armB: [-.15, .3], ...o }; }
function beastAt(b, x, y, dir, mv) { return { k: b.k, x, y, dir, s: b.s, ph: b.ph + x / 260, mv, col: b.col }; }
function people(t) {
  const figs = [], beasts = [], N = WD.fam[0];
  if (t < L(2).s) {   // the hook and God's word: Noah alone on the hill
    const F = famFig(N, NOE0.x, NOE0.y, 1, { staff: true, armF: [.4, .25], armB: [-.15, .2] });
    if (t > L(1).s + .4) { const k = T(L(1).s + .4, L(1).s + 1.3, t), up = T(L(1).s + 1.1, L(1).s + 1.9, t); F.kneel = k; F.staff = k < .5; F.armF = [lerp(.4, 2.3, up), lerp(.25, -.4, up)]; F.armB = [lerp(-.15, 2.0, up), -.3]; F.tilt = -.22 * up; }
    figs.push(F); return { figs, beasts }; }
  if (t < L(3).s) {   // building: the sons hammer, the women carry, Noah directs
    const sw = (k) => ({ armF: [1.7 + .8 * Math.sin(t * 8 + k * 2), -.7 + .3 * Math.sin(t * 8 + k * 2)], hammer: -1.2 + .6 * Math.sin(t * 8 + k * 2) });
    const f = WD.fam;
    figs.push(famFig(f[0], 3330, GY + 40, -1, { staff: true, armB: [lerp(.2, 1.9, T(L(2).s + 1, L(2).s + 1.6, t)), -.3] }));
    figs.push(famFig(f[2], 1700, GY + 50, 1, sw(0))); figs.push(famFig(f[3], 2140, GY + 60, 1, sw(1))); figs.push(famFig(f[4], 2860, GY + 55, -1, sw(2)));
    for (let i = 0; i < 3; i++) { const x = lerp(900, 1500, ((t * .09 + i * .33) % 1)), F = famFig(f[5 + i], x, GY + 80 - i * 14, 1, { basket: true, armB: [.6, -1.1] }); walk(F, x); figs.push(F); }
    figs.push(famFig(f[1], 1180, GY + 30, 1, { armF: [.9, -.2] }));
    return { figs, beasts }; }
  if (t < SHUT() + .2) {   // into the ark, two by two
    const P = [[ARK0.x + 2000, GY + 10], [ARK0.x + 830, GY], [ARK0.x + 470, GY - 40], [ARK0.x + 250, GY - 40]], v = 300, d0 = 1672 + (t - (L(3).s + .3)) * v;
    for (const w of queue()) { const d = d0 - w.o; if (d < -2600) continue; const [x, y] = d < 0 ? [P[0][0] - d, P[0][1]] : along(P, d);
      if (x < ARK0.x + 320) continue;
      if (w.beast) { const B = beastAt(w.who, x, y, -1, 1); B.clip = ARK0.x + 330; beasts.push(B); }
      else { const F = famFig(w.who, x, y, -1, { clip: ARK0.x + 330 }); walk(F, x); if (w.who.k === 'noe') F.staff = true; figs.push(F); } }
    return { figs, beasts }; }
  if (t < OPEN() + .9) return { figs, beasts };
  // out of the ark on the mountain; Noah builds an altar and kneels
  const A0 = ARK1.x, P = [[A0 + 420, ARY - 40], [A0 + 470, ARY - 40], [A0 + 830, ARY]], dest = [ALTAR.x - 110, 5760, 6200, 5670, 6290, 5580, 6380, 5490];
  const bdest = [[5420, 30], [5290, 40], [6400, 34], [6260, 44], [5180, 26], [5020, 34], [6150, 46], [6060, 52], [4880, 30], [4760, 38]];
  queue().forEach((w, j) => { const t0 = OPEN() + 1.1 + j * .34, d = (t - t0) * 250; if (d < 0) return;
    const l1 = 50 + Math.hypot(360, 40); let x, y, dir;
    if (d < l1) { const p = along(P, d); x = p[0]; y = p[1]; dir = 1; }
    else { const ex = w.beast ? bdest[j - 8][0] : dest[j], sx = A0 + 830, far = Math.abs(ex - sx), dd = d - l1; dir = Math.sign(ex - sx) || 1; x = sx + dir * Math.min(dd, far); y = ARY + (w.beast ? bdest[j - 8][1] : (j % 2 ? 14 : 4)) * clamp(dd / 80); }
    const moving = d < l1 + (w.beast ? Math.abs(bdest[j - 8][0] - A0 - 830) : Math.abs(dest[j] - A0 - 830));
    if (w.beast) { const B = beastAt(w.who, x, y, moving ? dir : (j % 2 ? -1 : 1), moving ? 1 : 0); B.clip = A0 + 330; beasts.push(B); }
    else { const F = famFig(w.who, x, y, moving ? dir : (x < ALTAR.x ? 1 : -1), { clip: A0 + 330 }); if (moving) walk(F, x);
      if (w.who.k === 'noe') { F.staff = !moving; if (!moving) { const k = T(t0 + 2.3, t0 + 3.0, t), up = T(L(10).s - .3, L(10).s + .6, t); F.dir = 1; F.staff = false; F.kneel = k; F.armF = [lerp(.6, 2.4, Math.max(k * .5, up)), lerp(.2, -.4, up)]; F.armB = [lerp(-.1, 2.1, up), -.3]; F.tilt = -.18 * up; } }
      else if (!moving && t > L(10).s + .4) F.armF = [lerp(.25, 2.3, T(L(10).s + .4 + j * .1, L(10).s + 1.2 + j * .1, t)), -.2];
      figs.push(F); } });
  return { figs, beasts };
}
// Noah at the window of the ark, releasing the dove and taking it back
function noeWindow(t) {
  if (t < L(8).s - .6 || t > OPEN()) return null;
  const rel = T(REL() - .3, REL() + .2, t), land = T(LAND() - .25, LAND() + .3, t);
  const F = { ...famFig(WD.fam[0], WIN.x - 14, -270, 1), armF: [lerp(1.1, 1.9, rel) - .5 * land, lerp(-.9, -.4, rel)], armB: [lerp(1.0, .4, rel), -.6], tilt: -.1 * rel + .08 * land };
  if (t < REL()) F.dove = { dir: 1, s: .55, ph: 0, flap: .2, leaf: 0 };
  if (t > LAND()) F.dove = { dir: -1, s: .55, ph: .3, flap: lerp(.8, .1, T(LAND(), LAND() + .5, t)), leaf: 1 };
  return F;
}
function arkWin(t) { const F = noeWindow(t); if (!F) return null; return g => { g.save(); g.beginPath(); g.rect(-3000, -3000, 6000, 3000 + WIN.yb); g.clip(); const r = drawFig(g, F); if (F.dove && r) drawDove(g, { ...F.dove, x: r.handF[0] + F.dove.dir * 16, y: r.handF[1] - 12 }); g.restore(); }; }
function handWorld(t) { const A = arkAt(t), F = noeWindow(t) || famFig(WD.fam[0], WIN.x - 14, -270, 1), M = new DOMMatrix().scale(F.dir * F.s, F.s), sh = [6, -100 - 72 + 4], a = F.armF, e = [sh[0] + Math.sin(a[0]) * 46, sh[1] + Math.cos(a[0]) * 46], b = a[0] + a[1], h = [e[0] + Math.sin(b) * 42, e[1] + Math.cos(b) * 42];
  const q = new DOMPoint(h[0], h[1]).matrixTransform(M); return arkLocal(A, [F.x + q.x, F.y + q.y]); }
function doveFlight(t) {
  if (t > REL() && t < BACK0()) { const u = seg(t, REL(), BACK0() - .3), h = handWorld(REL()); return { x: lerp(h[0], h[0] - 1700, eo2(u)), y: lerp(h[1] - 20, h[1] - 700, u * u * .6 + u * .4), dir: -1, s: 1.1, ph: t * 4.2, flap: 1, leaf: 0, rot: -.18 }; }
  if (t >= BACK0() && t < LAND()) { const h = handWorld(LAND()), u = seg(t, BACK0(), LAND());
    const tr = track([[BACK0(), [1300, 1130]], [L(8).s + 3.3, [2700, 1170]], [L(8).s + 4.3, [3440, 1270]], [L(8).s + 5.1, [4000, 1190]], [LAND(), [h[0] - 26, h[1] - 18]]]), p = tr(t);
    return { x: p[0], y: p[1] + 14 * Math.sin(t * 3), dir: 1, s: lerp(1.0, .7, T(L(8).s + 5, LAND(), t)), ph: t * 4.4, flap: lerp(1, .5, T(LAND() - .6, LAND(), t)), leaf: 1, rot: .04 * Math.sin(t * 2) }; }
  return null;
}


// ---------------------------------------------------------------- inserts: extra shots cut inside the lines (more planos)
function qpos(k, t) { const P = [[ARK0.x + 2000, GY + 10], [ARK0.x + 830, GY], [ARK0.x + 470, GY - 40], [ARK0.x + 250, GY - 40]], d = 1672 + (t - (L(3).s + .3)) * 300 - queue()[k].o; return d < 0 ? [P[0][0] - d, P[0][1]] : along(P, d); }
const lz = (a, b, u) => Math.exp(lerp(Math.log(a), Math.log(b), u));
function insert(t, st, A, lights) {
  const I = (a, b) => t >= a && t < b, u = (a, b) => seg(t, a, b);
  // L1: a tower's flames close
  if (I(0, 1.9)) return { x: 762, y: HOR - 20, z: lz(2.3, 2.7, u(0, 1.9)), r: 0 };
  // L2: the hand of God close; Noah's face looking up; then the two together
  if (I(L(1).s, L(1).s + 2.0)) return { x: NOE0.x + 230, y: 1130, z: lz(1.5, 1.7, u(L(1).s, L(1).s + 2)), r: 0 };
  if (I(L(1).s + 2.0, L(1).s + 3.6)) return { x: NOE0.x + 30, y: NOE0.y - 150, z: lz(2.4, 2.6, u(L(1).s + 2, L(1).s + 3.6)), r: 0 };
  // L3: a son with the mallet; the house rising; the roof and the gold; Noah and the finished ark
  if (I(L(2).s + 2.0, L(2).s + 3.6)) return { x: 2150, y: GY - 60, z: lz(1.9, 2.1, u(L(2).s + 2, L(2).s + 3.6)), r: 0 };
  if (I(L(2).s + 3.6, L(2).s + 5.1)) return { x: ARK0.x - 40, y: GY - 420, z: lz(1.25, 1.35, u(L(2).s + 3.6, L(2).s + 5.1)), r: 0 };
  if (I(L(2).s + 5.1, L(2).s + 6.4)) return { x: lerp(ARK0.x - 300, ARK0.x + 300, u(L(2).s + 5.1, L(2).s + 6.4)), y: GY - 640, z: 1.15, r: 0 };
  if (I(L(2).s + 6.4, L(3).s)) return { x: 3050, y: GY - 260, z: lz(.95, 1.0, u(L(2).s + 6.4, L(3).s)), r: 0 };
  // L4: the family on the gangplank; the lions; the elephants
  if (I(L(3).s, L(3).s + 2.3)) return { x: ARK0.x + 640, y: GY - 120, z: lz(1.3, 1.4, u(L(3).s, L(3).s + 2.3)), r: 0 };
  if (I(L(3).s + 2.3, L(3).s + 4.5)) { const p = qpos(8, t); return { x: p[0] - 60, y: p[1] - 110, z: 1.55, r: 0 }; }
  if (I(L(3).s + 4.5, L(3).s + 6.6)) { const p = qpos(12, t); return { x: Math.max(p[0] - 40, ARK0.x + 700), y: p[1] - 130, z: 1.3, r: 0 }; }
  // L5 → L6: the shut ark under the gathering storm
  if (I(L(4).e + .3, L(5).s)) return { x: ARK0.x + 100, y: GY - 420, z: lz(.62, .56, u(L(4).e + .3, L(5).s)), r: 0 };
  // L6: a fountain bursts; the sky opens; rain on the roof
  if (I(L(5).s, L(5).s + 1.8)) return { x: 3080, y: GY - 230, z: lz(1.25, 1.1, u(L(5).s, L(5).s + 1.8)), r: 0 };
  if (I(L(5).s + 1.8, L(5).s + 3.8)) { const w = eio(u(L(5).s + 1.8, L(5).s + 3.8)); return { x: 2500, y: lerp(720, 1250, w), z: lz(1.0, .8, w), r: 0 }; }
  if (I(L(5).s + 3.8, L(5).s + 5.4)) return { x: ARK0.x + 60, y: A.y - 420, z: lz(1.1, 1.2, u(L(5).s + 3.8, L(5).s + 5.4)), r: 0 };
  // L7: a mountain top goes under; the ark riding the waves
  if (I(L(6).s + 2.1, L(6).s + 4.1)) return { x: 3900, y: lerp(1180, 1120, u(L(6).s + 2.1, L(6).s + 4.1)), z: 1.15, r: 0 };
  if (I(L(6).s + 4.1, L(7).s)) return { x: A.x + 60, y: A.y - 380, z: lz(.95, 1.05, u(L(6).s + 4.1, L(7).s)), r: A.rot * .5 };
  // L8: the light breaks; the wind on the water; the keel touches the summit
  if (I(L(7).s, L(7).s + 2.5)) { lights.push({ type: 'b', x: lerp(-800, 7600, seg(t, L(7).s, L(7).s + 4.5)), y: 1000, nx: .92, ny: .38, w: 520, a: 1.0 * T(L(7).s - .2, L(7).s + 2.4, t) }); return { x: A.x - 200, y: 950, z: lz(.48, .44, u(L(7).s, L(7).s + 2.5)), r: 0 }; }
  if (I(L(7).s + 2.5, TOUCH() - 1.0)) return { x: lerp(A.x - 900, A.x - 600, u(L(7).s + 2.5, TOUCH() - 1)), y: st.wl + 40, z: 1.1, r: 0 };
  if (I(TOUCH() - 1.0, TOUCH() + 1.5)) { const th = seg(t, TOUCH() - .1, TOUCH() + .5); if (th > 0 && th < 1) lights.push({ type: 'o', x: ARK1.x, y: ARY, rad: 40 + 1100 * eo(th), w: 70, a: 1.1 * (1 - th) });
    return { x: ARK1.x + 150, y: ARY - 160, z: lz(1.15, 1.25, u(TOUCH() - 1, TOUCH() + 1.5)), r: 0 }; }
  // L10: the door opens; out on the mountain; the altar; Noah kneels
  if (I(OPEN() + .1, L(9).s)) return { x: ARK1.x + 460, y: ARY - 200, z: lz(1.45, 1.35, u(OPEN(), L(9).s)), r: 0 };
  if (I(L(9).s, L(9).s + 2.0)) return { x: ARK1.x + 760, y: ARY - 150, z: 1.25, r: 0 };
  if (I(L(9).s + 2.0, L(9).s + 3.8)) return { x: ALTAR.x - 20, y: ARY - 160, z: lz(1.8, 1.95, u(L(9).s + 2, L(9).s + 3.8)), r: 0 };
  if (I(L(9).s + 3.8, L(10).s)) return { x: ALTAR.x - 120, y: ARY - 170, z: lz(1.35, 1.45, u(L(9).s + 3.8, L(10).s)), r: 0 };
  // L11: the sun; then the whole painting (main code)
  if (I(L(10).s, L(10).s + 1.7)) { const S_ = st.sun || { x: 6200, y: 500 }; return { x: S_.x - 60, y: S_.y + 90, z: lz(1.5, 1.7, u(L(10).s, L(10).s + 1.7)), r: 0 }; }
  return null;
}

// ---------------------------------------------------------------- shots
function shot(t) {
  const A = arkAt(t), wl = waterLevel(t), pp = people(t);
  const stormK = T(L(4).e + .2, L(5).s + 1.6, t) * (1 - T(L(7).s + .2, L(7).s + 2.6, t));
  const rain = T(L(5).s + 1.8, L(5).s + 3.2, t) * (1 - T(L(7).s - .2, L(7).s + 1.2, t));
  const bolt = BOLTS.find(([b]) => t > b && t < b + .32);
  const eve = T(BACK0() - .2, BACK0() + .3, t) * (1 - T(L(8).e + .4, L(8).e + 1.6, t));
  let night = t < L(2).s ? lerp(.5, .38, T(L(1).s, L(1).s + 1.5, t)) : (t < L(4).s ? 0 : .55 * stormK);
  if (eve > 0) night = Math.max(night, .22 * eve);
  const st = { t, dim: lerp(.4, .72, night / .55), wl, wind: T(L(7).s + 1.4, L(7).s + 2.4, t) * (1 - T(L(7).e - 1, L(7).e + .6, t)), storm: stormK, rain,
    fount: T(L(5).s + .1, L(5).s + 1.1, t) * (t < L(7).s ? 1 : 0), fire: t < L(5).s ? 1 - T(L(4).s, L(5).s, t) : 0, green: T(DROP1() - 3, L(10).s + 1, t),
    bolt: bolt ? { x: bolt[1], y1: Math.min(GY, wl), seed: Math.round(bolt[0] * 10) } : null,
    ark: A.build > 0 ? { ...A, win: arkWin(t) } : null, figs: pp.figs, beasts: pp.beasts, dove: doveFlight(t),
    hand: t > L(1).s && t < L(2).s ? { x: NOE0.x + 230, y: 1010, k: T(L(1).s + .1, L(1).s + 1.8, t) } : null,
    altar: t > OPEN() + 2 ? { k: T(OPEN() + 2.2, OPEN() + 3.8, t), fire: T(L(9).s + 2.4, L(9).s + 3.2, t) } : null,
    sun: (t > L(7).s + 1.5 && t < BACK0() - .2) || t > L(8).e + .4 ? { x: lerp(6300, 6100, T(L(9).s, EP.dur, t)), y: lerp(620, 470, T(L(9).s, EP.dur, t)) } : (eve > 0 ? SUNSET : null) };
  const lights = [], pools = [];
  if (st.fire > 0) { for (const x of [420, 760, 1080, 300, 540]) pools.push([x, HOR - 60, 520, .2 * st.fire]); lights.push({ type: 'r', x: 700, y: HOR - 80, r: 900, a: .55 * st.fire }); }
  if (st.sun) lights.push({ type: 'r', x: st.sun.x, y: st.sun.y, r: 1100, a: .85 * (1 - night) });
  if (bolt) { lights.push({ type: 'r', x: bolt[1], y: 900, r: 1900, a: 1.3 }); }
  if (st.hand) { lights.push({ type: 'r', x: st.hand.x, y: st.hand.y + 400, r: 900, a: .8 * st.hand.k }); }
  if (st.altar && st.altar.fire > 0) { lights.push({ type: 'r', x: ALTAR.x, y: ALTAR.y - 160, r: 700, a: .7 * st.altar.fire }); pools.push([ALTAR.x, ALTAR.y - 160, 700, .2 * st.altar.fire]); }
  const amb = lerp(.36, .14, night / .55);
  const fitV = c => { if (!VERT) return c; const z = c.z * (1 + .3 * (1 - ss(seg(c.z, .6, .9)))); return { ...c, z, y: Math.max(c.y, -1050 + 960 / (z * ZV)) }; };
  const S = (c, extra = {}) => ({ c: fitV(c), st, amb, lights, pools, night, ...extra });
  const ins = insert(t, st, A, lights); if (ins) return S(ins);
  // 1 (hook): the burning city at night; the camera finds one man on the hill
  if (t < L(1).s) { const u = eio(seg(t, 1.9, 3.4)), c0 = { x: 760, y: HOR - 120, z: 1.3 }, c1 = { x: NOE0.x + 40, y: NOE0.y - 210, z: 1.3 };
    if (t > 2.6) lights.push({ type: 'b', x: lerp(NOE0.x - 500, NOE0.x + 500, seg(t, 2.6, 5.4)), y: NOE0.y - 200, nx: .94, ny: -.34, w: 90, a: 1.1 });
    return S({ x: lerp(c0.x, c1.x, u), y: lerp(c0.y, c1.y, u), z: Math.exp(lerp(Math.log(c0.z), Math.log(c1.z), u)) * (1 + .05 * seg(t, 3.4, L(1).s)), r: 0 }); }
  // 2: God speaks: a hand from the cloud, gold rays on Noah
  if (t < L(2).s) { const u = seg(t, L(1).s, L(2).s); const d = eio(seg(t, L(1).s + 2.0, L(1).s + 3.6)); return S({ x: lerp(1700, 1580, d), y: lerp(1280, 1560, d), z: lerp(1.05, 1.15, d) * (1 + .04 * u), r: 0 }); }
  // 3: the ark is built: keel, ribs, planks, the house, the roof, the gold
  if (t < L(3).s) { const u = eio(seg(t, L(2).s, L(3).s)); lights.push({ type: 'b', x: lerp(800, 3800, T(L(2).e - .4, L(3).s, t)), y: 1900, nx: .92, ny: .38, w: 300, a: .9 * T(L(2).e - .6, L(2).e, t) });
    return S({ x: lerp(2280, 2380, u), y: lerp(1930, 1880, u), z: lerp(.55, .6, u), r: 0 }); }
  // 4: two by two up the gangplank
  if (t < L(4).s) { const u = eio(seg(t, L(3).s, L(4).s)); return S({ x: lerp(3500, 2980, u), y: lerp(1990, 2010, u), z: lerp(.62, .78, u), r: 0 }); }
  // 5: the Lord shut the door
  if (t < L(4).e + .3) { const u = seg(t, L(4).s, L(4).e + .3), dx = ARK0.x + 400, dy = GY - 170;
    const sh = seg(t, SHUT() + .8, SHUT() + 2.8); if (sh > 0 && sh < 1) lights.push({ type: 'o', x: dx, y: dy, rad: 20 + 700 * eo(sh), w: 50, a: 1.3 * (1 - sh) });
    lights.push({ type: 'b', x: dx, y: lerp(1200, 2400, T(SHUT() - .2, SHUT() + 1.4, t)), nx: 0, ny: 1, w: 120, a: .9 });
    return S({ x: dx + 40, y: dy + 90, z: lerp(1.45, 1.62, u), r: 0 }); }
  // 6: the fountains of the deep, the windows of heaven: the storm; the water rises round the ark
  if (t < L(6).s) { const u = seg(t, L(4).e + .3, L(6).s); return S({ x: lerp(2450, 2650, u), y: lerp(1780, 1640, u), z: lerp(.5, .43, eio(u)), r: 0 }); }
  // 7: the water over the mountains; the ark goes on the water
  if (t < L(7).s) { const u = seg(t, L(6).s, L(7).s); return S({ x: clamp(A.x + 300, 2700, 5100), y: lerp(1480, 1300, u), z: lerp(.42, .38, u), r: .015 * Math.sin(t * .9) }); }
  // 8: God remembered Noah: the wind, the water goes down, the ark rests on Ararat
  if (t < L(8).s) { const lit = T(L(7).s - .2, L(7).s + 2.4, t); lights.push({ type: 'b', x: lerp(-800, 7600, seg(t, L(7).s, L(7).s + 4.5)), y: 1000, nx: .92, ny: .38, w: 520, a: 1.0 * lit });
    const tl = TOUCH(), th = seg(t, tl - .1, tl + .5); if (th > 0 && th < 1) lights.push({ type: 'o', x: ARK1.x, y: ARY, rad: 40 + 1100 * eo(th), w: 70, a: 1.1 * (1 - th) });
    const w = T(L(7).s + 6.3, L(8).s - .2, t), c0 = { x: A.x + 120, y: A.y - 420, z: lerp(.6, .66, seg(t, L(7).s, tl)) }, c1 = { x: 4200, y: 1500, z: .37 };
    return S({ x: lerp(c0.x, c1.x, w), y: lerp(c0.y, c1.y, w), z: Math.exp(lerp(Math.log(c0.z), Math.log(c1.z), w)), r: 0 }); }
  // 9 (peak): the dove goes out; at evening it comes back with an olive leaf of gold
  if (t < L(9).s) { const hw = handWorld(t);
    if (t < BACK0()) { const D = st.dove, f = T(REL() + .2, BACK0() - .1, t); return S({ x: lerp(hw[0] - 120, hw[0] - 520, f), y: lerp(hw[1] + 40, hw[1] - 200, f), z: lerp(1.5, 1.2, f), r: 0 }); }
    if (t < LAND() + .2 && st.dove) { const D = st.dove, pk = T(L(8).s + 3.75, L(8).s + 4.3, t) * (1 - T(L(8).s + 5.0, L(8).s + 5.6, t)), fol = T(L(8).s + 2.5, L(8).s + 3.6, t), end = T(L(8).s + 5.2, LAND(), t);
      const lx = D.x + 80 * D.s, ly = D.y - 10 * D.s, c0 = { x: 2500, y: 1250, z: .62 }, cf = { x: D.x + 160, y: D.y + 60, z: 1.25 }, cp = { x: lx - 10, y: ly + 30, z: 3.1 }, ce = { x: hw[0] - 60, y: hw[1] + 70, z: 1.5 };
      lights.push({ type: 'b', x: lerp(lx - 220, lx + 220, seg(t, L(8).s + 4.2, L(8).s + 4.9)), y: ly, nx: .9, ny: .44, w: 24, a: 1.6 * pk });
      let c = { x: lerp(c0.x, cf.x, fol), y: lerp(c0.y, cf.y, fol), z: Math.exp(lerp(Math.log(c0.z), Math.log(cf.z), fol)) };
      c = { x: lerp(c.x, cp.x, pk), y: lerp(c.y, cp.y, pk), z: Math.exp(lerp(Math.log(c.z), Math.log(cp.z), pk)) };
      c = { x: lerp(c.x, ce.x, end), y: lerp(c.y, ce.y, end), z: Math.exp(lerp(Math.log(c.z), Math.log(ce.z), end)) };
      return S({ ...c, r: 0 }); }
    return S({ x: hw[0] - 60, y: hw[1] + 70, z: lerp(1.5, 1.6, seg(t, LAND(), L(9).s)), r: 0 }); }
  // 10: out of the ark; the altar
  if (t < L(10).s) { const u = seg(t, L(9).s, L(10).s); return S({ x: lerp(5520, 5700, eio(u)), y: lerp(1170, 1180, u), z: lerp(.74, .7, u), r: 0 }); }
  // 11: seedtime and harvest, summer and winter, day and night; then the holy card on Noah at the altar
  const N = pp.figs.find(f => f.tun === WD.fam[0].tun) || { x: ALTAR.x - 110, y: ARY };
  const pf = eio(seg(t, H0, H0 + 1.1)), w = eio(seg(t, L(10).s + 1.7, L(10).s + 3.5));
  const ca = { x: lerp(5700, 4300, w), y: lerp(1180, 1450, w), z: Math.exp(lerp(Math.log(.7), Math.log(.31), w)) }, cb = { x: N.x + 40, y: N.y - 150, z: lerp(1.95, 2.05, seg(t, H0 + 1.1, EP.dur)) };
  const c = { x: lerp(ca.x, cb.x, pf), y: lerp(ca.y, cb.y, pf), z: Math.exp(lerp(Math.log(ca.z), Math.log(cb.z), pf)), r: 0 };
  if (t < H0) lights.push({ type: 'b', x: lerp(-600, 7600, seg(t, L(10).s + .3, H0)), y: 1500, nx: .92, ny: .38, w: 520, a: 1.0 });
  if (t > H0 + 2.6) lights.push({ type: 'b', x: lerp(c.x - 1500, c.x + 1500, T(H0 + 2.6, EP.dur - .2, t)), y: c.y, nx: .9, ny: -.44, w: 260, a: .8 * Math.sin(Math.PI * seg(t, H0 + 2.6, EP.dur - .2)) });
  return S(c, { overlay: g => { if (pf > 0) drawQuatrefoil(g, lerp(4.3, .8, pf), .3, (o, m) => holyPlaques(o, t, H0 + 1.2, m)); } });
}
function episodeEvents() {
  const ev = [], E = (t, type, o = {}) => ev.push({ t: +t.toFixed(3), type, ...o });
  E(0.05, 'fire'); E(2.7, 'light'); E(L(1).s + .2, 'voice_of_god'); E(L(1).s + .6, 'kneel');
  E(L(2).s - .3, 'build'); for (let k = 0; k < 16; k++) E(L(2).s + .2 + k * .42, 'hammer', { k }); E(L(2).e + .2, 'gild');
  E(L(3).s - .4, 'procession'); for (let k = 0; k < 18; k++) E(L(3).s + k * .45, 'step');
  E(SHUT(), 'door_swing'); E(SHUT() + .85, 'door_shut');
  E(L(4).e + .2, 'storm'); E(L(5).s + .1, 'fountains'); E(L(5).s + 1.8, 'rain'); for (const [b] of BOLTS) E(b, 'thunder'); E(RISE0(), 'flood');
  E(L(6).s, 'waves'); E(L(7).s, 'clear'); E(L(7).s + 1.4, 'wind'); E(TOUCH(), 'rest');
  E(L(8).s - 1.6, 'silence'); E(REL(), 'flutter'); E(BACK0(), 'evening'); E(L(8).s + 4.1, 'leaf'); E(LAND(), 'flutter');
  E(OPEN(), 'door_swing'); E(OPEN() + 1.1, 'procession'); E(OPEN() + 2.2, 'stones'); E(L(9).s + 2.4, 'altar_fire');
  E(L(10).s, 'promise'); E(H0, 'push_frame'); E(H0 + 1.75, 'write'); E(H0 + 2.3, 'gild'); E(H0 + 2.6, 'band');
  for (const s of [1.9, L(1).s, L(1).s + 2, L(1).s + 3.6, L(2).s, L(2).s + 2, L(2).s + 3.6, L(2).s + 5.1, L(2).s + 6.4, L(3).s, L(3).s + 2.3, L(3).s + 4.5, L(3).s + 6.6, L(4).s, L(4).e + .3, L(5).s, L(5).s + 1.8, L(5).s + 3.8, L(5).s + 5.4,
    L(6).s, L(6).s + 2.1, L(6).s + 4.1, L(7).s, L(7).s + 2.5, TOUCH() - 1, TOUCH() + 1.5, L(8).s, BACK0(), L(8).s + 3.75, LAND(), OPEN() + .1, L(9).s, L(9).s + 2, L(9).s + 3.8, L(10).s, L(10).s + 1.7, H0]) E(s, 'cut');
  return ev;
}
