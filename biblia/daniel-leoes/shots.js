'use strict';
// Daniel na cova dos leões: the shots, locked to the voice (TIMING from timing.js). L(i) = line i+1.
const L = i => TIMING[i];
const EP = { title: 'DANIEL', ref: 'Daniel 6', dur: +(L(11).e + 5.2).toFixed(2) };
const H0 = L(11).s + 3.6;                                  // the holy card comes in
const T = (a, b, t) => ss(seg(t, a, b));
function figLocal(F, p) { const M = new DOMMatrix().translate(F.x, F.y + (F.bob || 0)).rotate((F.rot || 0) * 180 / Math.PI).scale(F.dir * (F.s || 1), F.s || 1), q = new DOMPoint(p[0], p[1]).matrixTransform(M); return [q.x, q.y]; }
const walk = (F, x, k = 24) => { F.step = Math.sin(x / k); F.bob = -Math.abs(Math.sin(x / k)) * 3; };
const DAWN = () => L(8).s - .6;
const ANG = () => L(9).s + 1.7, TOUCH = () => L(9).s + 2.9;   // the angel is painted; its hand touches the lion

// ---------------------------------------------------------------- the people
const DAN = { tun: [VERM, VERM_D, VERM_L], cloak: [ULTRA, ULTRA_D], long: true, hair: '#e8e2d6', beard: '#ece6da', s: 1.06 };
function daniel(t) {   // returns {where: 'surface'|'den', F}
  if (t < L(1).e + .4) return { where: 'surface', F: { ...DAN, x: 1180, y: GY, dir: -1, armF: [.5, .3], armB: [-.1, .2] } };
  if (t < L(3).e + .6) { const k = T(L(3).s + 4.3, L(3).s + 5.1, t), up = T(L(3).s + 5.0, L(3).s + 5.8, t);
    return { where: 'surface', F: { ...DAN, x: 2460, y: HOUSE.floor, dir: 1, kneel: k, armF: [lerp(.4, 2.5, up), lerp(.3, -.5, up)], armB: [lerp(-.1, 2.3, up), lerp(.2, -.4, up)], tilt: -.12 * up } }; }
  if (t < L(6).s) return null;
  if (t < L(10).s - .2) {   // in the den
    const d0 = L(6).s + .2, d1 = L(6).s + 2.8, u = T(d0, d1, t), F = { ...DAN, x: MX + 20, y: lerp(GY + 120, FLOOR - 8, u), dir: -1, armF: [lerp(2.6, .5, T(d1 - .3, d1 + .4, t)), lerp(-.2, .3, T(d1 - .3, d1 + .4, t))], armB: [lerp(2.5, -.1, T(d1 - .3, d1 + .4, t)), .2] };
    if (t > L(7).s + 1.5 && t < L(9).s) { const p = T(L(7).s + 1.5, L(7).s + 2.4, t); F.kneel = p; F.armF = [lerp(.5, 2.4, p), lerp(.3, -.4, p)]; F.armB = [lerp(-.1, 2.2, p), -.3]; F.tilt = -.1 * p; F.dir = 1; }
    if (t >= L(9).s - 1.0) { const p = T(L(9).s - 1, L(9).s + .2, t); F.kneel = 0; F.dir = 1; F.tilt = -.28 * (1 - T(L(9).s + 2.2, L(9).s + 3.2, t)); F.armF = [lerp(.5, 1.9, p), lerp(.3, -.5, p)]; F.armB = [lerp(-.1, 1.6, p), -.3]; F.mouth = t < L(9).e ? .35 + .3 * Math.abs(Math.sin(t * 9)) : 0; }
    return { where: 'den', F };
  }
  const u = T(L(10).s - .2, L(10).s + 2.2, t), F = { ...DAN, x: lerp(MX + 20, MX + 190, T(L(10).s + 2.0, L(10).s + 2.8, t)), y: lerp(FLOOR - 8, GY, u), dir: -1, armF: [lerp(2.7, .5, T(L(10).s + 2.1, L(10).s + 2.7, t)), .2], armB: [lerp(2.6, -.1, T(L(10).s + 2.1, L(10).s + 2.7, t)), .2] };
  if (u > 0 && u < 1 && F.x < MX + 100) return { where: 'den', F, rope: true };
  if (t > L(11).s + .6) { const p = T(L(11).s + .6, L(11).s + 1.6, t); F.dir = 1; F.armF = [lerp(.5, 2.7, p), lerp(.2, -.1, p)]; F.armB = [lerp(-.1, 2.5, p), -.1]; F.tilt = -.12 * p; }
  if (F.x > MX + 150) F.y = GY;
  return { where: 'surface', F };
}
const KING = { tun: [ROSE, ROSE_D, '#f4c4b6'], cloak: [VERDI, VERDI_D], long: true, hair: '#3a3a42', beard: '#4a4a52', crown: true, s: 1.08 };
function king(t) {
  const F = { ...KING, x: KING0.x, y: GY, dir: 1, armF: [.4, .3], armB: [-.15, .2] };
  if (t < L(1).e + .4) { F.armF = [1.0, .6]; return F; }
  if (t < L(3).s) { const u = T(L(2).s + .3, L(2).s + 1.0, t); F.armF = [lerp(.4, 1.5, u), lerp(.3, -.2, u)]; F.scroll = { k: u, seal: T(L(2).s + 2.3, L(2).s + 2.6, t) }; if (t > L(2).s + 1.9) F.armB = [lerp(-.15, 1.3, T(L(2).s + 1.9, L(2).s + 2.4, t)), -.4]; return F; }
  if (t < L(5).s) return null;
  if (t < L(6).s) { const u = T(L(5).s + .3, L(5).s + 1.2, t); F.x = 1000; F.armF = [lerp(.4, 2.85, u), lerp(.3, -1.9, u)]; F.armB = [lerp(-.15, 2.7, u), -1.8]; F.tilt = .14 * u; F.frown = true;
    if (t > L(5).s + 2.6) { const w = T(L(5).s + 2.6, L(5).s + 3.4, t); F.armF = [lerp(2.85, 1.6, w), lerp(-1.9, -.2, w)]; F.armB = [lerp(2.7, -.15, w), lerp(-1.8, .2, w)]; F.tilt = .14; }
    if (t > L(5).s + 4.3) { const w = T(L(5).s + 4.3, L(5).s + 5.2, t); F.armF = [lerp(1.6, .3, w), .5]; F.tilt = lerp(.14, .24, w); }
    return F; }
  if (t < L(7).s) { F.x = MX - 250; F.armF = [lerp(.4, 1.5, T(L(6).s + 3, L(6).s + 3.6, t)), -.1]; F.frown = true; F.tilt = .2;
    if (t > L(6).s + 3.4 && t < L(6).e) { F.mouth = .25 + .3 * Math.abs(Math.sin(t * 8.5)); F.tilt = .26; } return F; }
  if (t < L(7).s + 3.3) { F.x = MX - 190; F.tilt = .2; F.armF = [lerp(.4, 1.25, T(L(7).s + 1.6, L(7).s + 2.4, t)), lerp(.3, .55, T(L(7).s + 1.6, L(7).s + 2.4, t))]; return F; }
  if (t < L(8).s - .4) { F.x = 960; F.tilt = .26; F.armF = [.3, .7]; F.armB = [-.1, .5]; F.frown = true; F.headX = 2; return F; }
  if (t < L(10).s) { const a = L(8).s - .4, b = L(8).s + 2.4, u = seg(t, a, b); F.x = lerp(3350, MX - 210, ss(u)); if (u > 0 && u < 1) { walk(F, F.x, 18); F.armF = [.9, -.6]; F.armB = [-.7, -.5]; F.rot = .06; }
    if (t > b) { const w = T(b, b + .5, t); F.rot = .16 * w; F.armF = [lerp(.4, 1.9, w), lerp(.3, -.5, w)]; F.armB = [lerp(-.15, 1.4, w), -.3]; F.tilt = .22 * w; if (t > L(8).s + 2.6 && t < L(8).e) F.mouth = .4 + .4 * Math.abs(Math.sin(t * 9)); }
    if (t > L(8).e + .4) { F.rot = .12; F.armF = [1.2, .2]; F.tilt = .3; } return F; }
  F.x = MX - 170; F.armF = [lerp(1.2, .4, T(L(10).s, L(10).s + .6, t)), .3];
  if (t > L(10).s + 2.6) { const p = T(L(10).s + 2.6, L(10).s + 3.4, t); F.armF = [lerp(.4, 2.6, p), lerp(.3, -.2, p)]; F.armB = [lerp(-.15, 2.4, p), -.2]; }
  if (t > L(11).s) { const u = T(L(11).s, L(11).s + .8, t); F.armF = [lerp(2.6, 1.5, u), lerp(-.2, -.2, u)]; F.armB = [-.15, .2]; F.scroll = { k: u, seal: T(L(11).s + 1.6, L(11).s + 2.0, t) }; }
  return F;
}
const SAT = [[AZUR, AZUR_D, AZUR_L], [LILAC, LILAC_D, LILAC_L], ['#c9a46a', '#8a6a3a', '#ead2a4'], [VERDI, VERDI_D, '#9fd8c0']], SHAIR = ['#2a1a10', '#5a3418', '#7a4518', '#3a2416'];
function satraps(t) {
  const out = [], mk = (i, x, dir, o = {}) => out.push({ x, y: GY, dir, s: .98, tun: SAT[i], long: true, hair: SHAIR[i], beard: SHAIR[(i + 1) % 4], frown: true, armF: [.3, .3], armB: [-.2, .3], ...o });
  if (t < L(1).e + .4) {   // conspiring at the right of the hall, one points at Daniel
    const w = Math.sin(t * 3);
    mk(0, 1400, -1, { armF: [lerp(.3, 1.7, T(L(1).s + 1.6, L(1).s + 2.2, t)), -.15], brow: 'angry' }); mk(1, 1480, -1, { tilt: .1, headX: 2 * w });
    mk(2, 1590, -1, { tilt: -.06, mouth: t > L(1).s + 3.5 ? .2 + .2 * Math.abs(w) : 0 }); mk(3, 1520, 1, { armF: [1.1, .3], tilt: .1 }); return out; }
  if (t < L(2).e + .6) { mk(0, 1290, -1, { armF: [.9, .5], tilt: .12 }); mk(1, 1380, -1, { tilt: .1 }); mk(2, 1470, -1, { tilt: .1 }); mk(3, 1560, -1, {}); return out; }
  if (t < L(3).e + .6) return out;
  if (t < L(4).e + .6) {   // under Daniel's window, then they run to the king
    const r0 = L(4).s + .9;
    [2800, 2890, 2980].forEach((x0, i) => { const u = seg(t, r0 + i * .12, r0 + i * .12 + 2.4), x = x0 - 1300 * u, F = { x, y: GY, dir: -1, s: .98, tun: SAT[i], long: true, hair: SHAIR[i], beard: SHAIR[(i + 1) % 4], frown: true, tilt: -.25 * (1 - T(r0 - .2, r0 + .2, t)), armF: i === 0 && u === 0 ? [2.5, -.2] : [.9, -.6], armB: [-.7, -.4] };
      if (u > 0 && u < 1) { walk(F, x, 16); F.rot = .07; } out.push(F); }); return out; }
  if (t < L(5).e + .6) { mk(0, 1250, -1, { armF: [lerp(.3, 2.3, T(L(5).s + 3.6, L(5).s + 4.2, t)), -.3], scroll: { k: T(L(5).s + 3.6, L(5).s + 4.2, t), seal: 1 }, brow: 'angry' }); mk(1, 1340, -1, { armF: [1.2, .2] }); mk(2, 1430, -1, {}); return out; }
  if (t < L(7).s) { mk(0, MX - 640, 1, { tilt: .1 }); mk(1, MX - 560, 1, { tilt: .14 }); return out; }
  return out;
}
function guard(t) {
  if (t < L(6).s || t > L(7).s + 3.3) return null;
  return { x: MX - 410, y: GY, dir: 1, s: 1, tun: [ASH, ASH_D, '#c9ccd4'], legs: '#5a4a6a', helm: true, armF: [1.6, -1.2], armB: [-.2, .3], torch: true };
}
function lions(t) {
  const den = t >= L(6).s + 2.6, calmA = T(TOUCH() + .1, TOUCH() + 1.3, t);
  return WD.lions.map((Ln, i) => {
    const o = { x: Ln.x, y: FLOOR - 10, dir: Ln.dir, s: Ln.s, ph: Ln.ph, row: i % 2 ? 6 : 0 };
    if (t < L(9).s - 2) {   // prowling
      const sw = Math.sin(t * .55 + Ln.ph * 6), dx = 70 * sw; o.x = Ln.x + dx; o.mv = 1; o.ph = Ln.ph + t * .9; o.dir = Math.cos(t * .55 + Ln.ph * 6) >= 0 ? 1 : -1;
      if (den) { const a = T(L(6).s + 2.6, L(6).s + 4.5, t), tx = MX + 20 + (Ln.x < MX ? -230 : 230) + (i % 2 ? (Ln.x < MX ? -150 : 150) : 0); o.x = lerp(o.x, tx, a); if (a > .99) { o.mv = .2; o.dir = Ln.x < MX ? 1 : -1; } }
      if (i === 2 && t < 7) o.dir = -1, o.x = Ln.x, o.mv = 0;
      o.mouth = Math.max(0, Math.sin((t - i * 1.7) * 1.3)) ** 6 * .9;
      if (i === 2) o.mouth = Math.max(o.mouth, Math.sin(Math.PI * seg(t, 1.1, 2.9)) * .95);
      if (den && t > L(6).s + 3.4 && t < L(7).e) o.mouth = Math.max(o.mouth, .5 + .4 * Math.sin(t * 2 + i));
      return o; }
    // morning: crouched round Daniel; after the touch they lie down, mouths shut
    const tx = Ln.lie.x, dir = Ln.lie.dir; o.x = tx; o.dir = dir; o.mv = 0; o.lie = lerp(.45, 1, calmA); o.mouth = (1 - calmA) * (.35 + .25 * Math.sin(t * 3 + i)); o.calm = calmA > .7; o.bow = calmA * .6;
    return o;
  });
}
function angel(t) {
  if (t < ANG()) return null; const lay = T(ANG(), ANG() + 1.2, t), r = T(TOUCH() - .5, TOUCH(), t);
  return { x: MX - 160, y: FLOOR - 4, dir: 1, s: 1.08, angel: true, lay, tun: ['#f3eee2', '#c9c0ae', '#ffffff'], cloak: [ROSE, ROSE_D], long: true, hair: '#c99a5a', armF: [lerp(.6, 1.45, r), lerp(.3, -.05, r)], armB: [-.2, .3], tilt: .06, wing: 1 + .06 * Math.sin(t * 2) };
}
function slab(t) { if (t < L(7).s + .1) return 0; if (t < L(10).s - .5) return T(L(7).s + .1, L(7).s + 1.5, t); return 1 - T(L(10).s - .5, L(10).s + .3, t); }

// ---------------------------------------------------------------- shots
function shot(t) {
  const dawn = T(DAWN(), DAWN() + 2.2, t);
  const dn = daniel(t), K = king(t), G = guard(t), A = angel(t);
  const figs = satraps(t); if (K) figs.push(K); if (G) figs.push(G); if (dn && dn.where === 'surface') figs.push(dn.F);
  const den = []; if (dn && dn.where === 'den') den.push(dn.F); if (A) den.push(A);
  let night = t < L(5).s ? 0 : t < DAWN() ? T(L(5).s + 1, L(5).e + .4, t) : 1 - dawn;
  if (t < L(1).s) night = .45;
  const sunY = t < L(5).s ? 760 : lerp(780, HOR + 150, T(L(5).s, L(5).e + .3, t));
  const st = { t, dim: lerp(.45, .75, night), figs, den, lions: lions(t), slab: slab(t), seal: T(L(7).s + 2.5, L(7).s + 2.9, t), lamp: t > L(7).s + 3.3 && t < L(8).s ? { x: 1120, k: 1 } : null,
    sun: t >= L(1).s && t < L(6).s ? { x: 1760, y: sunY } : (t > DAWN() + .6 && t < H0 + 2 ? { x: lerp(6500, 5600, T(DAWN(), L(11).s, t)), y: lerp(HOR + 120, 560, T(DAWN(), L(11).e, t)) } : null),
    shaftLight: t > L(8).s + 1 && t < L(10).s + 2 ? T(L(8).s + 1, L(8).s + 3, t) : 0, rope: dn && dn.rope ? 1 : 0, ropeEnd: dn && dn.rope ? dn.F.y - 190 : 0 };
  const lights = [], pools = [];
  if (st.sun) lights.push({ type: 'r', x: st.sun.x, y: st.sun.y, r: 900, a: .9 * (1 - night) });
  if (G) { const r = figLocal(G, [6 + Math.sin(1.6) * 46, -172 + Math.cos(1.6) * 46]); lights.push({ type: 'r', x: G.x + 60, y: GY - 300, r: 700, a: .7 }); pools.push([G.x + 60, GY - 280, 900, .2]); }
  if (st.lamp) { lights.push({ type: 'r', x: 1120, y: GY - 280, r: 460, a: .65 }); pools.push([1120, GY - 280, 600, .18]); }
  if (A) { lights.push({ type: 'r', x: A.x - 60, y: A.y - 260, r: 520, a: .9 * A.lay });
    const tc = TOUCH(), hp = [MX - 30, FLOOR - 150];
    for (const [d, k] of [[0, 1], [.4, .8]]) { const u = seg(t, tc + d, tc + d + 2.6); if (u > 0 && u < 1) lights.push({ type: 'o', x: hp[0], y: hp[1], rad: 30 + 1500 * eo(u), w: 90, a: 1.25 * k * (1 - u * .6) }); }
    if (t > tc + 1.6) lights.push({ type: 'r', x: hp[0], y: hp[1], r: 900, a: .55 * T(tc + 1.6, tc + 2.6, t) }); }
  if (st.shaftLight > 0) lights.push({ type: 'b', x: MX, y: 2400, nx: 1, ny: 0, w: 170, a: .55 * st.shaftLight });
  const amb = lerp(.14, .1, night);
  const S = (c, extra = {}) => ({ c, st, amb, lights, pools, night, ...extra });
  // 1 (hook): a lion's eyes and gold mane in the dark, a roar; pull out to the den
  if (t < L(1).s) { const Ln = st.lions[2], hx = Ln.x + Ln.dir * Ln.s * 110, hy = Ln.y - Ln.s * 142, e = eio(seg(t, 2.4, 7.4)), z = Math.exp(lerp(Math.log(3.2), Math.log(.72), e));
    lights.push({ type: 'b', x: lerp(hx - 300, hx + 400, seg(t, .2, 4)), y: hy, nx: .94, ny: .34, w: 60, a: 1.3 * (1 - T(3.5, 5, t)) });
    lights.push({ type: 'r', x: MX, y: 2300, r: 900, a: .35 * T(3, 6, t) });
    return S({ x: lerp(hx - 10, 4350, e), y: lerp(hy + 60, 2440, e), z, r: 0 }); }
  // 2: the palace, the princes conspiring
  if (t < L(2).s) { const u = eio(seg(t, L(1).s, L(2).s - .4)); lights.push({ type: 'r', x: 1000, y: GY - 450, r: 900, a: .2 });
    return S({ x: lerp(1420, 1180, u), y: GY - 200, z: 1.05, r: 0 }); }
  // 3: the king and the decree, sealed
  if (t < L(3).s) { const hd = figLocal(K, [4, -208]), z = lerp(2.2, 2.45, seg(t, L(2).s, L(3).s)), sl = L(2).s + 2.5;
    if (t > sl) { const u = seg(t, sl, sl + 1.6); lights.push({ type: 'o', x: hd[0] + 150, y: hd[1] + 90, rad: 10 + 260 * eo(u), w: 30, a: 1.2 * (1 - u) }); }
    lights.push({ type: 'r', x: 1000, y: GY - 450, r: 900, a: .2 });
    return S({ x: hd[0] + 70, y: hd[1] + 150 / z, z, r: 0 }); }
  // 4: Daniel's house and Jerusalem; push in; the light crosses the window three times
  if (t < L(4).s) { const p = eio(seg(t, L(3).s + .3, L(3).s + 4.8)), c0 = { x: 2780, y: GY - 520, z: .62 }, c1 = { x: 2520, y: HOUSE.floor - 140, z: 1.55 };
    for (let k = 0; k < 3; k++) { const a = L(3).s + 5.4 + k * 1.0; const u = seg(t, a, a + 1.0); if (u > 0 && u < 1) lights.push({ type: 'b', x: lerp(2900, 2200, u), y: HOUSE.floor - 300, nx: .9, ny: .44, w: 90, a: 1.2 * Math.sin(Math.PI * u) }); }
    lights.push({ type: 'r', x: 2655, y: HOUSE.floor - 300, r: 380, a: .4 });
    return S({ x: lerp(c0.x, c1.x, p), y: lerp(c0.y, c1.y, p), z: Math.exp(lerp(Math.log(c0.z), Math.log(c1.z), p)), r: 0 }); }
  // 5: the men under the window run to the king
  if (t < L(5).s) { const u = eio(seg(t, L(4).s + .6, L(5).s)); return S({ x: lerp(2650, 2050, u), y: GY - 330, z: .9, r: 0 }); }
  // 6: the palace at sunset, the king distressed
  if (t < L(6).s) { const u = seg(t, L(5).s, L(6).s); return S({ x: lerp(1180, 1240, u), y: lerp(GY - 360, GY - 400, u), z: lerp(.78, .72, u), r: 0 }); }
  // 7: the den in section at night: Daniel let down; the king speaks at the mouth
  if (t < L(7).s) { const u = seg(t, L(6).s, L(7).s); return S({ x: lerp(4300, 4280, u), y: 2380, z: lerp(.66, .7, u), r: 0 }); }
  // 8: the stone and the king's seal; then the king alone by the lamp
  if (t < L(7).s + 3.3) { const sx = MX + 40, sy = GY - 64, u = seg(t, L(7).s + 2.6, L(7).s + 4.2);
    if (u > 0) lights.push({ type: 'o', x: sx, y: sy, rad: 10 + 420 * eo(u), w: 40, a: 1.3 * (1 - u) }), lights.push({ type: 'r', x: sx, y: sy, r: 260, a: .8 * (1 - u * .5) });
    return S({ x: lerp(MX - 60, MX - 20, seg(t, L(7).s, L(7).s + 3.3)), y: GY - 150, z: lerp(1.7, 1.95, seg(t, L(7).s, L(7).s + 3.3)), r: 0 }); }
  if (t < DAWN()) { const hd = figLocal(K, [4, -208]); return S({ x: hd[0] + 90, y: GY - 200, z: lerp(1.5, 1.6, seg(t, L(7).s + 3.3, DAWN())), r: 0 }); }
  // 9: dawn: the king runs to the den and cries out at the stone
  if (t < L(8).e + .6) { lights.push({ type: 'b', x: lerp(7000, 3800, T(DAWN(), L(9).s, t)), y: GY, nx: -.9, ny: -.4, w: 500, a: .8 });
    return S({ x: clamp(K.x + 130, 3500, MX - 60), y: GY - 250, z: 1.4, r: 0 }); }
  // 10: silence: down the shaft into the den; Daniel alive; the angel; the touch
  if (t < L(10).s - .2) { const u = eio(seg(t, L(8).e + .6, L(9).s + .2)), c0 = { x: MX - 60, y: GY - 250, z: 1.4 }, c1 = { x: MX - 70, y: FLOOR - 220, z: 1.15 };
    const pz = T(TOUCH() + .3, L(10).s - .2, t);
    return S({ x: lerp(c0.x, c1.x, u), y: lerp(c0.y, c1.y, u), z: lerp(c0.z, c1.z, u) * (1 + .08 * pz), r: 0 }); }
  // 11: taken up out of the den; the morning light crosses
  if (t < L(11).s) { lights.push({ type: 'b', x: lerp(5600, 3300, T(L(10).s + 1.5, L(11).s, t)), y: GY, nx: -.9, ny: -.4, w: 320, a: .9 });
    const w = T(L(10).s + 2.2, L(10).s + 3.8, t); return S({ x: lerp(MX + 40, MX + 20, w), y: lerp(GY + 60, GY - 170, w), z: lerp(.95, 1.3, w), r: 0 }); }
  // 12: the whole painting, the decree; then the holy card on Daniel
  const pf = eio(seg(t, H0, H0 + 1.1)), F = dn.F;
  const ca = { x: 3200, y: 1880, z: lerp(.335, .315, seg(t, L(11).s, H0)) }, cb = { x: F.x + 40, y: F.y - 150, z: lerp(1.95, 2.05, seg(t, H0 + 1.1, EP.dur)) };
  const c = { x: lerp(ca.x, cb.x, pf), y: lerp(ca.y, cb.y, pf), z: Math.exp(lerp(Math.log(ca.z), Math.log(cb.z), pf)), r: 0 };
  if (t < H0) lights.push({ type: 'b', x: lerp(-600, 7000, seg(t, L(11).s + .3, H0)), y: 1800, nx: .92, ny: .38, w: 520, a: 1.0 });
  if (t > H0 + 2.6) lights.push({ type: 'b', x: lerp(c.x - 1500, c.x + 1500, T(H0 + 2.6, EP.dur - .2, t)), y: c.y, nx: .9, ny: -.44, w: 260, a: .8 * Math.sin(Math.PI * seg(t, H0 + 2.6, EP.dur - .2)) });
  return S(c, { overlay: g => { if (pf > 0) drawQuatrefoil(g, lerp(4.3, .8, pf), .3, (o, m) => holyPlaques(o, t, H0 + 1.2, m)); } });
}
function episodeEvents() {
  const ev = [], E = (t, type, o = {}) => ev.push({ t: +t.toFixed(3), type, ...o });
  E(1.1, 'roar'); E(L(1).s, 'palace'); E(L(1).s + 1.6, 'point'); E(L(2).s + 2.5, 'seal'); E(L(3).s, 'house'); E(L(3).s + 4.4, 'kneel');
  for (let k = 0; k < 3; k++) E(L(3).s + 5.4 + k, 'light');
  E(L(4).s + .9, 'run'); for (let k = 0; k < 10; k++) E(L(4).s + .9 + k * .24, 'step');
  E(L(5).s, 'dusk'); E(L(6).s, 'den'); E(L(6).s + 2.7, 'land'); E(L(6).s + 3.5, 'growl'); E(L(7).s + .1, 'stone'); E(L(7).s + 2.6, 'seal'); E(L(7).s + 3.3, 'lamp');
  E(DAWN(), 'dawn'); for (let k = 0; k < 10; k++) E(DAWN() + .2 + k * .28, 'step'); E(L(8).s + 2.6, 'cry'); E(L(8).e + .6, 'descend');
  E(ANG(), 'angel'); E(TOUCH(), 'touch'); E(L(10).s - .5, 'stone'); E(L(10).s, 'rope'); E(L(10).s + 2.6, 'joy'); E(L(11).s, 'decree');
  E(H0, 'push_frame'); E(H0 + 1.75, 'write'); E(H0 + 2.3, 'gild'); E(H0 + 2.6, 'band');
  for (const s of [L(1).s, L(2).s, L(3).s, L(4).s, L(5).s, L(6).s, L(7).s, L(7).s + 3.3, DAWN(), L(10).s, L(11).s]) E(s, 'cut');
  return ev;
}
