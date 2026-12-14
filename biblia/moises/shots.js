'use strict';
// Moisés e o Mar Vermelho: the shots, locked to the voice (TIMING from voice/timing.js). L(i) = line i+1.
const L = i => TIMING[i];
const EP = { title: 'MOISÉS', ref: 'Êxodo 14', dur: +(L(10).e + 5.6).toFixed(2) };
const H0 = L(10).s + 3.6;                                  // the holy card comes in
function figLocal(F, p) { const M = new DOMMatrix().translate(F.x, F.y + (F.bob || 0)).rotate((F.rot || 0) * 180 / Math.PI).scale(F.dir * (F.s || 1), F.s || 1), q = new DOMPoint(p[0], p[1]).matrixTransform(M); return [q.x, q.y]; }
const T = (a, b, t) => ss(seg(t, a, b));

// ---------------------------------------------------------------- the people
function moses(t) {
  const F = { x: MOSES0.x, y: MOSES0.y, dir: -1, s: 1.08, tun: [VERM, VERM_D, VERM_L], cloak: [ULTRA, ULTRA_D], long: true, hair: '#e8e2d6', beard: '#ece6da', staff: true, armF: [.35, .25], armB: [-.15, .2] };
  if (t > L(2).s && t < L(4).s) F.armB = [lerp(-.15, .9, T(L(3).s, L(3).s + .6, t)), -.2];                              // calm hand to the people
  if (t >= L(5).s) { F.dir = 1; F.armF = [lerp(.35, 2.0, T(L(5).s + .2, L(5).s + 1.2, t)), lerp(.25, -.25, T(L(5).s + .2, L(5).s + 1.2, t))]; }   // over the sea
  const c0 = L(6).s + .9, c1 = c0 + 5.6;                                                                              // he goes first
  if (t > c0) { const u = T(c0, c1, t); F.x = lerp(MOSES0.x, MOSES1.x, u); F.armF = [lerp(2.0, .35, T(c0, c0 + .8, t)), .25]; const mv = t < c1; F.step = mv ? Math.sin(F.x / 24) : 0; F.bob = mv ? -Math.abs(Math.sin(F.x / 24)) * 3 : 0; }
  if (t > L(8).s - .2) { F.dir = -1; F.armF = [lerp(.35, 2.1, T(L(8).s + .2, L(8).s + 1.1, t)), -.3]; }
  if (t > L(10).s) { F.dir = 1; F.armF = [.35, .25]; F.armB = [lerp(-.15, 2.7, T(L(10).s + .5, L(10).s + 1.3, t)), .1]; }
  return F;
}
function people(t) {
  const c0 = L(6).s + 1.7;
  const order = WD.people.map((p, i) => [p, i]).sort((a, b) => b[0].x0 - a[0].x0);   // those nearest the sea go first
  const out = [];
  order.forEach(([p], k) => {
    const a = c0 + k * .33, u = T(a, a + 6.2, t), x = lerp(p.x0, p.x1, u), mv = u > 0 && u < 1;
    const inSea = x > seaL(GY) - 60 && x < seaR(GY) + 60;
    const y = inSea ? GY : (x < seaL(GY) ? p.y0 : p.y1) + (inSea ? 0 : 0);
    const F = { x, y: lerp(y, GY, inSea ? 1 : 0), dir: u > .02 && u < .99 ? 1 : (u >= .99 ? -1 : 1), s: p.s, tun: p.tun, hair: p.hair, beard: p.beard, step: mv ? Math.sin(x / 22 + p.ph * 6) : 0, bob: mv ? -Math.abs(Math.sin(x / 22 + p.ph * 6)) * 3 : 0, armF: [.2, .3], armB: [-.2, .3] };
    if (t > L(2).s - .2 && t < L(4).s) { const a2 = T(L(2).s, L(2).s + .5, t) * (1 - T(L(3).s + 1, L(3).s + 2, t)); F.armF = [lerp(.2, 2.5 + .25 * Math.sin(t * 6 + p.ph * 9), a2), .3]; F.frown = true; F.tilt = -.08; }
    if (t > L(10).s && p.k % 2 === 0) F.armF = [lerp(.2, 2.6, T(L(10).s + .3 + p.ph, L(10).s + 1 + p.ph, t)), .2];
    if (t < L(5).s && t > L(4).s) F.dir = -1;   // they look back at the army
    out.push(F);
  });
  if (t > L(9).s) { const m = WD.miriam, d = Math.sin(t * 5); out.push({ x: m.x + d * 8, y: m.y, dir: d > 0 ? 1 : -1, s: 1, tun: [ROSE, ROSE_D, '#f4c4b6'], cloak: [VERDI, VERDI_D], long: true, hair: '#3a2416', tambourine: true, armF: [2.7 + .2 * Math.sin(t * 10), .3], armB: [-1.2, .4], bob: -Math.abs(Math.sin(t * 5)) * 8 }); }
  return out.sort((a, b) => a.y - b.y);
}
function chariots(t) {
  if (t > L(9).s + 1.2) return [];
  return WD.chariots.map(C => {
    let x = C.x2, ph = C.ph0 + t * .3;
    if (t < L(1).s) { x = C.x2 - (L(1).s - t) * 420; ph = C.ph0 + t * 2.4; }
    const a = L(7).s - .3, b = L(8).s - .4;
    if (t > a) { const u = T(a, b, t); x = lerp(C.x2, C.x3, u); ph = C.ph0 + t * (u < 1 ? 2.4 : .3); }
    const inSea = x > seaL(GY) - 40;
    return { x, y: inSea ? GY - 20 + C.row * 30 : C.y2, dir: 1, ph, pharaoh: C.pharaoh, s: 1.1 };
  }).sort((a, b) => a.y - b.y);
}
function seaOpen(t) { return t < L(9).s - .3 ? T(L(5).e + .1, L(6).s + 1.3, t) : 1 - ei(seg(t, L(9).s - .3, L(9).s + .55)); }
function pillarAt(t) {
  if (t > H0) return null;
  let x = 2080; x = lerp(x, 820, T(L(4).s + .3, L(4).s + 3.6, t)); x = lerp(x, 4180, T(L(6).s + 2.4, L(7).e + .6, t));
  return { x, fire: t < L(8).s ? 1 : 1 - T(L(8).s, L(8).s + 1.2, t) };
}
function wheelAt(t) { const a = L(9).s + 1.2, b = L(9).e + 1.8; if (t < a || t > b) return null; const u = seg(t, a, b); return [2950, GY + 170 + 50 * (1 - eo(seg(u, 0, .25))) + 120 * ei(seg(u, .55, 1)), t * .6]; }

// ---------------------------------------------------------------- shots
function track(F, dx, dy, z) { return { x: F.x + dx, y: F.y + dy, z, r: 0 }; }
function shot(t) {
  const pl = pillarAt(t), open = seaOpen(t), dawn = T(L(8).s, L(8).s + 1.5, t);
  const st = { t, dim: t < L(8).s ? .7 : .4, open, wind: T(L(5).s + .6, L(5).s + 1.6, t) * (1 - T(L(6).s, L(6).s + 1.2, t)), spray: seg(t, L(9).s - .3, L(9).s + 1.4),
    pillar: pl, veil: T(L(4).s + 2, L(4).s + 3.6, t) * (1 - T(L(6).s + 2.4, L(6).s + 4, t)), chariots: chariots(t), people: people(t), moses: moses(t), wheel: wheelAt(t) };
  const lights = [], pools = [];
  if (pl && pl.fire > 0) { lights.push({ type: 'r', x: pl.x, y: GY - 520, r: 1250, a: .95 * pl.fire }); pools.push([pl.x, GY - 450, 1300, .22 * pl.fire]); }
  if (t > L(8).s - .2) lights.push({ type: 'b', x: lerp(6400, -900, T(L(8).s - .2, L(9).e + 1, t)), y: 1800, nx: -.92, ny: -.38, w: 520, a: 1.0 });
  const amb = lerp(.26, .44, dawn);
  const S = (c, extra = {}) => ({ c, st, amb, lights, pools, night: 1 - dawn, ...extra });
  // 1: a gold wheel, then the chariots racing
  if (t < L(1).s) { const C = st.chariots.find(c => c.pharaoh), wx = C.x - 4.4, wy = C.y - 31, e = eio(seg(t, .3, 6.8));
    const z = Math.exp(lerp(Math.log(4.6), Math.log(.85), e)); lights.push({ type: 'b', x: wx + lerp(-80, 120, seg(t, 0, 2.6)), y: wy, nx: 1, ny: .2, w: 22, a: 1.6 * (1 - T(2.2, 3, t)) });
    return S({ x: lerp(wx, C.x + 260, e), y: lerp(wy, C.y - 330, e), z, r: lerp(-.18, 0, e) }); }
  if (t < L(2).s) { const u = eio(seg(t, L(1).s, L(2).s - .3)); return S({ x: lerp(2900, 800, u), y: 1860, z: lerp(.52, .6, u), r: 0 }); }
  if (t < L(3).s) return S({ x: lerp(1480, 1560, seg(t, L(2).s, L(3).s)), y: 2060, z: 1.15, r: 0 });
  if (t < L(4).s) { const F = st.moses, hd = figLocal(F, [4, -208]), z = lerp(2.5, 2.75, seg(t, L(3).s, L(4).s)); return S({ x: hd[0] - 60, y: hd[1] + (540 - 400) / z, z, r: 0 }); }
  if (t < L(5).s) return S({ x: lerp(1500, 1250, seg(t, L(4).s, L(5).s)), y: 1800, z: .52, r: 0 });
  if (t < L(6).s) return S({ x: lerp(2380, 2520, seg(t, L(5).s, L(6).s)), y: 1980, z: lerp(.95, .85, seg(t, L(5).s, L(6).s)), r: 0 });
  if (t < L(7).s) { const lead = st.people.reduce((a, p) => p.x > a ? p.x : a, 0), fx = clamp((lead + MOSES0.x) / 2, 2300, 3600), w = T(L(6).s + 1.6, L(6).s + 2.6, t);
    return S({ x: lerp(2800, fx, w), y: lerp(1850, 2080, w), z: lerp(.55, .82, w), r: 0 }); }
  if (t < L(8).s) { const C = st.chariots.find(c => c.pharaoh) || { x: 2800, y: GY }, w = T(L(8).s - 1.2, L(8).s - .2, t);
    return S({ x: lerp(clamp(C.x + 300, 1200, 3300), 2950, w), y: lerp(2080, 1850, w), z: lerp(.9, .52, w), r: 0 }); }
  if (t < L(9).s) return S({ x: 3620, y: 2060, z: lerp(1.05, 1.15, seg(t, L(8).s, L(9).s)), r: 0 });
  if (t < L(10).s) { const w = T(L(9).s + 1.1, L(9).s + 1.6, t), wh = st.wheel || [2950, GY + 170];
    return S({ x: lerp(2900, wh[0], w), y: lerp(1850, GY + 110, w), z: Math.exp(lerp(Math.log(.55), Math.log(2.8), w)), r: 0 }); }
  const pf = eio(seg(t, H0, H0 + 1.1)), F = st.moses;
  const ca = { x: lerp(4300, 4250, seg(t, L(10).s, H0)), y: 1990, z: .8 }, cb = { x: F.x + 40, y: F.y - 150, z: lerp(1.95, 2.05, seg(t, H0 + 1.1, EP.dur)) };
  const c = { x: lerp(ca.x, cb.x, pf), y: lerp(ca.y, cb.y, pf), z: Math.exp(lerp(Math.log(ca.z), Math.log(cb.z), pf)), r: 0 };
  if (t > H0 + 2.6) lights.push({ type: 'b', x: lerp(c.x - 1500, c.x + 1500, T(H0 + 2.6, EP.dur - .2, t)), y: c.y, nx: .9, ny: -.44, w: 260, a: .8 * Math.sin(Math.PI * seg(t, H0 + 2.6, EP.dur - .2)) });
  return S(c, { overlay: g => { if (pf > 0) drawQuatrefoil(g, lerp(4.3, .8, pf), .3, (o, m) => holyPlaques(o, t, H0 + 1.2, m)); } });
}
function episodeEvents() {
  const ev = [], E = (t, type, o = {}) => ev.push({ t: +t.toFixed(3), type, ...o });
  E(0.05, 'chariots'); E(L(1).s, 'sea_bed'); E(L(2).s, 'murmur'); E(L(4).s + .3, 'pillar'); E(L(5).s + .2, 'staff'); E(L(5).s + .6, 'wind');
  E(L(5).e + .1, 'part'); for (let k = 0; k < 24; k++) E(L(6).s + 1.7 + k * .28, 'step');
  E(L(7).s - .3, 'chase'); E(L(8).s - .2, 'dawn'); E(L(8).s + .2, 'staff'); E(L(9).s - .3, 'collapse'); E(L(9).s + 1.2, 'wheel'); E(L(9).e + .2, 'silence');
  E(L(10).s, 'joy'); E(H0, 'push_frame'); E(H0 + 1.75, 'write'); E(H0 + 2.3, 'gild'); E(H0 + 2.6, 'band');
  for (const s of [L(1).s, L(2).s, L(3).s, L(4).s, L(5).s, L(6).s, L(7).s, L(8).s, L(9).s, L(10).s]) E(s, 'cut');
  return ev;
}
