'use strict';
// Jesus anda sobre as águas: the shots, locked to the voice (TIMING from timing.js). L(i) = line i+1, B(i, k) = start of its k-th subtitle.
const L = i => TIMING[i];
const B = (i, k) => { const l = TIMING[i], n = l.sub.reduce((s, p) => s + p.length, 0); let t = l.s; for (let j = 0; j < k; j++) t += (l.e - l.s) * l.sub[j].length / n; return t; };
const EP = { title: 'VEM', ref: 'Mateus 14', dur: +(L(12).e + 7.2).toFixed(2) };
const T = (a, b, t) => ss(seg(t, a, b));
const lz = (a, b, u) => Math.exp(lerp(Math.log(a), Math.log(b), u));
const wob = (t, f, p = 0) => Math.sin(t * f + p);
// ---------------------------------------------------------------- key times
const SEEN = 2.05, NEAR = 3.65;
const SHORE = L(1).s - .55, PUSH = B(1, 1) - .35, CROWD = B(1, 1) + .95, CLIMB = B(1, 2) - .1, PRAY = B(1, 2) + .95, LOOK = L(1).e - .1;
const STORM0 = L(2).s - .25, BOW = B(2, 1) - .75, ROW = B(2, 1) + .2, GALE = B(2, 2) - .05, HANDS = B(2, 2) + 1.1;
const RISE = L(2).e + .25, TOUCH = L(3).s + .05, LAID = TOUCH + .75, WALK = B(3, 1) - .1, WALK2 = B(3, 1) + 1.55;
const SAW = L(3).e + .25, GLOW = L(4).s + .5, CRY = B(4, 1) - .1, CRYW = CRY + 1.15;
const STILL = L(4).e + .2, HEARD = L(5).s + 1.55, SELF = B(5, 1) - .15, SOFT = SELF + 1.3;
const PSAYS = L(6).s - .35, ASK = B(6, 1) - .2, DARKW = B(6, 1) + 1.5;
const COME = L(7).s - .7, OVER = L(7).e + .1, FOOT = L(8).s + .45, FOOTL = FOOT + .6, STAND = FOOT + 1.4, STEPS = L(8).e + .15, MID = STEPS + 1.25;
const GUST = L(9).s - .25, FEAR = GUST + 1.5, OUT = B(9, 1) - .35, SINK = OUT + 1.35, CALL = B(9, 2) - .25;
const ABYSS = L(9).e + .1, REACH = L(10).s - .15, GRIP = REACH + .95, LIFT = REACH + 1.95, FACE = B(10, 1) + .25, BOTH = FACE + 1.5;
const BACK = L(10).e + .3, ABOARD = L(11).s + .1, CALM = B(11, 0) + 1.45, MIRR = L(11).e + .05;
const WORSH = L(12).s - .6, KNEEL = WORSH + 1.1, SON = B(12, 1) - .05, SON2 = SON + 1.25, WIDE = L(12).e + .75, H0 = WIDE + 2.1;
const PX0 = BX - 335, PX1 = JX + 238, W0 = STAND - .1, TURN = GUST + .75, DOWN0 = OUT + .1;

// ---------------------------------------------------------------- arms that reach a point
function ik(F, which, p) { const s = F.s || 1, k = F.kneel || 0, shY = lerp(-100, -52, k) - 72 + 4, x0 = which === 'F' ? 6 : -6; let tx = (p[0] - F.x) * F.dir / s - x0, ty = (p[1] - F.y - (F.bob || 0)) / s - shY, d = Math.hypot(tx, ty); const D = clamp(d, 14, 87.4), phi = Math.atan2(tx, ty), al = Math.acos(clamp((46 * 46 + D * D - 42 * 42) / (92 * D), -1, 1)), a1 = phi - al * (F.elbow || 1), e = [Math.sin(a1) * 46, Math.cos(a1) * 46], q = [Math.sin(phi) * D, Math.cos(phi) * D], b = Math.atan2(q[0] - e[0], q[1] - e[1]); return [a1, b - a1]; }
const mix2 = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k)];

// ---------------------------------------------------------------- the sea and the boat
function seaState(t) {
  let K = 1; if (t >= SHORE && t < RISE) K = t < STORM0 ? (t < LOOK ? .1 : .55) : 1; if (t >= RISE && t < WALK) K = .42; if (t > CALM - .2) K = 1 - T(CALM, CALM + 1.5, t); if (t > WIDE) K = 0;
  return { K: t < SHORE ? .95 : K, hush: [], hx: [], mir: t > CALM ? T(CALM + .7, CALM + 2.4, t) : 0 };
}
function boatPose(x, t, S, o = {}) { const a = (seaY(x - 300, t, S) + seaB(x - 300, t, S) + 50) / 2, b = (seaY(x + 300, t, S) + seaB(x + 300, t, S) + 50) / 2; return { x, y: (a + b) / 2 + 14, rot: Math.atan2(b - a, 600) * .8 + .035 * S.K * Math.sin(t * 1.5) + .006 * Math.sin(t * 1.1), wind: clamp(S.K * 1.2), row: 0, crew: [], ...o }; }
function crewAt(t, mode) {
  return WD.crew.map(c => { const F = { ...c }, i = c.i, p = i * 1.7, R = h2(i, 21);
    if (mode === 'row') { const a = t * 3.4 + (i % 4) * .25; Object.assign(F, { dir: -1, kneel: 1, armF: [1.2 + .28 * Math.cos(a), .35], armB: [1.0 + .28 * Math.cos(a), .4], rot: .12 * Math.cos(a), brow: 'fear', mouth: i % 3 === 0 ? .3 : 0 }); }
    else if (mode === 'ease') Object.assign(F, { dir: 1, kneel: c.row ? 1 : 0, armF: [.5, .5], armB: [.2, .4] });
    else if (mode === 'turn') { const k = T(SAW + .25 + R * .6, SAW + .65 + R * .6, t); Object.assign(F, { dir: k > .5 ? -1 : 1, kneel: c.row ? 1 - k : .0, armF: mix2([1.1, .4], i % 3 === 0 ? [1.5, .05] : [.8, .9], k), armB: [.3, .5], wide: k > .5, brow: 'fear' }); }
    else if (mode === 'scared') Object.assign(F, { dir: i % 4 === 3 && c.x > 0 ? 1 : -1, wide: true, brow: 'fear', mouth: .55 + .45 * Math.abs(wob(t, 8, p)), armF: i % 2 ? [2.5 + .14 * wob(t, 11, p), -.4] : [2.0 + .12 * wob(t, 10, p), 1.1], armB: [2.2 + .14 * wob(t, 9, p), .7], tilt: -.12, rot: .05 + .03 * wob(t, 13, p) });
    else if (mode === 'look') Object.assign(F, { dir: -1, armF: i % 3 === 0 ? [1.0, 1.4] : [.4, .6], armB: [.2, .5], kneel: 0, wide: i % 2 === 0, tilt: .04 * wob(t, 1.3, p) });
    else if (mode === 'help') { const k = clamp(1 - Math.abs(c.x + 100) / 240); Object.assign(F, { dir: c.x > -90 ? -1 : 1, armF: mix2([.5, .6], [1.35, .1], k), armB: mix2([.3, .5], [1.1, .2], k) }); }
    else if (mode === 'calm') Object.assign(F, { dir: i % 2 ? -1 : 1, armF: [.3, .4], armB: [.1, .4], tilt: -.16 });
    else if (mode === 'worship') { const k = T(WORSH + .15 + R * .5, WORSH + .95 + R * .5, t), u = T(SON - .3 + R * .3, SON + .5 + R * .3, t); Object.assign(F, { dir: c.x > -30 ? -1 : 1, kneel: k, armF: mix2(mix2([.3, .4], [1.5, 1.15], k), [2.35, -.15], u * (i % 2)), armB: mix2(mix2([.1, .4], [1.35, 1.2], k), [2.1, -.1], u * (i % 2)), tilt: lerp(.14 * k, -.2, u), mouth: t > SON && t < L(12).e ? .15 + .3 * Math.abs(wob(t, 7, p * .2)) : 0 }); }
    return F; });
}
// ---------------------------------------------------------------- Jesus
const jmove = { blow: .75 };
function waterWalk(F, x, t, S, sp = 20.4) { F.x = x; F.y = seaY(x, t, S) + 5; F.step = Math.sin(x / sp); F.bob = -Math.abs(Math.cos(x / sp)) * 2.5; return F; }
function jesusX(t) {
  if (t < SHORE) return 3820 + t * 92;
  if (t >= LAID - 1 && t < WALK) return 2668 + (t - LAID) * 78;
  if (t >= WALK && t < SAW) return 3150 + (t - WALK) * 96;
  if (t >= SAW && t < STILL) return lerp(4080, 4420, seg(t, SAW, STILL));
  return JX + 100 * T(REACH - .1, GRIP, t) ;
}
function jesusAt(t, S) {
  const fl = t * 8, J = { ...JES, dir: 1, blow: clamp(S.K * .8), flap: fl, armF: [.35 + .1 * wob(t, 1.7), .35], armB: [-.15, .3] };
  if (t < SHORE) return waterWalk({ ...J, armF: [.45, .5] }, jesusX(t), t, S);
  if (t < CROWD) { const k = T(SHORE + .3, SHORE + .9, t); return { ...J, blow: .12, x: 2500, y: gy(2500) + 10, armF: [lerp(.4, 1.62, k), lerp(.4, -.1, k)], armB: [-.1, .3] }; }
  if (t < CLIMB) { const k = T(CROWD - .2, CROWD + .5, t); return { ...J, blow: .12, dir: -1, x: 2440, y: gy(2440) + 10, armF: [lerp(.4, 1.9, k), lerp(.4, .25, k)], armB: [lerp(-.1, .9, k), .5] }; }
  if (t < PRAY) { const x = 1560 - (t - CLIMB) * 120; return { ...J, blow: .2, dir: -1, x, y: gy(x) + 12, step: Math.sin(x / 19), bob: -Math.abs(Math.cos(x / 19)) * 3, rot: .1, armF: [.6 + .3 * Math.sin(x / 19), .6], armB: [-.5, .5] }; }
  if (t < RISE) { const k = T(PRAY + .1, PRAY + 1.0, t); return { ...J, blow: .1, x: PRAYX, y: gy(PRAYX) + 10, kneel: 1, armF: [lerp(1.2, 2.3, k), lerp(1.0, -.1, k)], armB: [lerp(1.0, 2.05, k), lerp(1.1, -.1, k)], tilt: -.2 * k }; }
  if (t < TOUCH) { const k = T(RISE + .05, RISE + .8, t); return { ...J, blow: .25, x: PRAYX, y: gy(PRAYX) + 10, kneel: 1 - k, armF: mix2([2.3, -.1], [.4, .4], k), armB: mix2([2.05, -.1], [-.1, .3], k), tilt: lerp(-.2, .06, k) }; }
  if (t < WALK) { const x = jesusX(t), w = { ...J, blow: .3 }; if (x < 2625) return { ...w, x, y: gy(x) + 6, step: Math.sin(x / 20.4) }; return waterWalk(w, x, t, S); }
  if (t < STILL) return waterWalk(J, jesusX(t), t, S);
  const x = jesusX(t), F = { ...J, x, y: seaY(x, t, S) + 5 };
  if (t < PSAYS) { const k = T(STILL + .5, STILL + 1.3, t), v = T(SELF - .1, SELF + .5, t); F.armF = mix2([.35, .35], mix2([2.15, .35], [1.5, .55], v), k); F.armB = mix2([-.15, .3], [-.55, -.1], v); F.mouth = t > L(5).s + 1.2 && t < L(5).e ? .12 + .22 * Math.abs(wob(t, 8)) : 0; return F; }
  if (t < COME) { F.armF = [.6, .5]; F.armB = [-.2, .3]; return F; }
  if (t < GUST) { const k = T(COME + .1, COME + .75, t); F.armF = mix2([.6, .5], [1.42, .06], k); F.armB = mix2([-.2, .3], [-.5, -.1], k); F.mouth = t > L(7).s + .55 && t < L(7).e + .05 ? .4 : 0; return F; }
  if (t < REACH - .1) { F.armF = [1.1, .3]; F.armB = [-.3, .2]; return F; }
  return F;
}
// ---------------------------------------------------------------- Peter
const depth = t => t < OUT ? 0 : t < LIFT ? 14 * T(DOWN0, OUT + 1.0, t) + 150 * Math.pow(seg(t, OUT + .7, REACH), .85) : 164 * (1 - eio(seg(t, LIFT - .1, LIFT + 1.25)));
const peterX = t => t < STAND ? PX0 : lerp(PX0, PX1, seg(t, W0, GUST + .2));
function peterAt(t, S) {
  const P = { ...PET, dir: -1, blow: 0, flap: t * 8 };
  if (t < OVER) return null;
  if (t < FOOT) { const u = eio(seg(t, OVER + .15, FOOT + .1)); return { ...P, x: BX - 318 - 10 * u, y: lerp(SL - 96, SL - 46, u), step: lerp(.2, 1.1, u), armF: [1.2, .3], armB: [-1.1, -.4], tilt: .14 }; }
  const x = peterX(t), y = seaY(x, t, S) + 5;
  if (t < STAND) { const u = T(FOOT, FOOTL, t), v = T(FOOTL + .2, STAND, t); return { ...P, x, y: lerp(SL - 46, y, u), step: lerp(1.1, .25, v), armF: [1.3, .3], armB: [-1.2, -.3], tilt: .16 }; }
  if (t < GUST) return { ...P, x, y, step: Math.sin((x - PX0) / 15) * .8, bob: -Math.abs(Math.cos((x - PX0) / 15)) * 2, armF: [1.25 + .22 * wob(t, 3.1), .2], armB: [-1.2 + .22 * wob(t, 3.1, 1), -.2], rot: .05 * wob(t, 2.6), wide: t < STEPS + .6 };
  const F = { ...P, x, y: y + depth(t), brow: 'fear', wide: true };
  if (t < OUT) { const tr = t > TURN; F.dir = tr ? 1 : -1; const k = T(TURN, TURN + .4, t); F.blow = tr ? .8 : 0; F.armF = mix2([1.2, .2], [1.9 + .1 * wob(t, 12), .9], k); F.armB = mix2([-1.2, -.2], [-.9 + .1 * wob(t, 11), -.6], k); F.tilt = -.1 * k; F.mouth = .35 * k; F.rot = -.07 * k + .02 * wob(t, 14); return F; }
  const sh = .12 * wob(t, 9), c = T(CALL - .35, CALL + .1, t), th = t < REACH ? 1 : 0;
  F.dir = t < CALL - .5 && t < SINK + .3 ? 1 : -1; F.kick = 1; F.step = t < LIFT ? .7 * Math.sin(t * 6) * T(OUT + .5, SINK, t) : .2;
  F.armF = mix2([2.1 + sh, .5], [2.35 + sh * .8, .1], c); F.armB = [-2.0 + sh, -.5]; F.mouth = t < REACH ? .4 + .5 * Math.abs(wob(t, 7)) : t < LIFT ? .3 : 0; F.tilt = -.18; F.rot = .05 * wob(t, 3.4) * th; F.bub = t > SINK && t < LIFT;
  return F;
}
function handsMeet(J, P, t) {   // from REACH on: his hand takes Peter's
  const k = T(REACH - .05, GRIP, t), lift = T(LIFT, LIFT + 1.1, t), m0 = [J.x + 84, J.y - 128], m1 = [(J.x + P.x) / 2, J.y - 150], m = mix2(m0, m1, lift);
  J.armF = mix2([1.1, .3], ik(J, 'F', [m[0], m[1]]), k); J.armB = mix2([-.3, .2], [-.6, -.1], k); J.rot = .1 * k * (1 - lift); const m2 = [m[0] + 6, m[1] + 4];
  P.armF = mix2(P.armF, ik({ ...P, elbow: -1 }, 'F', m2), T(GRIP - .3, GRIP + .05, t)); if (t > LIFT) { P.armB = mix2(P.armB, [.3, .7], lift); P.rot = 0; P.tilt = lerp(-.18, -.06, lift); P.wide = lift < .6; P.brow = lift < .8 ? 'fear' : null; }
}
// ---------------------------------------------------------------- footsteps of gold
function jesusRings(t, S, X) { const out = []; for (let x = 2668; x <= X + 24; x += 64) out.push({ x: x + 8, y: seaY(x + 8, t, S) + 10, k: clamp((X + 24 - x) / 70) }); return out; }
function peterRings(t, S) {
  const out = [], n = 5; for (let i = 0; i <= n; i++) { const x = lerp(PX0, PX1, i / n), t0 = i === 0 ? FOOTL - .08 : lerp(W0, GUST + .2, i / n) - .12, off = OUT + .05 + i * .2; if (t < t0) continue; const lit = t < off ? 1 : 1 - seg(t, off, off + .55); out.push({ x: x - 4, y: seaY(x, t, S) + 10, k: clamp((t - t0) / .7), lit, s: .9 }); }
  return out;
}
// ---------------------------------------------------------------- the shot table: [start, camera(u, t, C)]
const at = (p, dx, dy, z, o = {}) => ({ x: p[0] + dx, y: p[1] + dy, z, ...o });
const SH = [
  // L1 (hook): bare feet on a storm sea, each step lays gold on the water; a small figure and a small boat; he comes on
  [0, (u, t, C) => ({ x: C.J.x + 22, y: C.J.y - lz(16, 118, eio(u)), z: lz(5.2, 2.3, eio(u)), vz: lz(7.6, 3.0, eio(u)), vy: C.J.y - lz(16, 100, eio(u)) })],
  [SEEN, (u, t, C) => ({ x: lerp(4700, 4640, u), y: 1330, z: lz(.66, .7, u), vx: lerp(4560, 4520, u), vz: .78 })],
  [NEAR, (u, t, C) => ({ x: C.J.x + 70, y: C.J.y - 190, z: lz(1.55, 1.7, u), vz: 1.8 })],
  // L2: the beach at sunset, the boat; the crowd; the mountain; alone
  [SHORE, (u) => ({ x: lerp(2950, 2990, u), y: 1270, z: lz(.98, 1.05, u), vx: 2760, vz: 1.05 })],
  [PUSH, (u, t, C) => { const p = boatW(C.A, [-120, -220]); return at(p, 60, 10, lz(1.75, 1.9, u)); }],
  [CROWD, (u) => ({ x: lerp(2270, 2230, u), y: 1330, z: lz(1.25, 1.32, u), vz: 1.55, vx: 2290 })],
  [CLIMB, (u, t, C) => ({ x: C.J.x - 60, y: C.J.y - 150, z: 1.35, vz: 1.6 })],
  [PRAY, (u) => ({ x: PRAYX + 30, y: 500, z: lz(1.5, 1.72, eio(u)), vz: lz(1.7, 1.9, u) })],
  [LOOK, (u) => ({ x: lerp(1500, 2650, eio(u)), y: lerp(760, 1080, eio(u)), z: lz(.8, .6, u), vx: lerp(1230, 2500, eio(u)), vy: lerp(820, 1080, eio(u)), vz: .9 })],
  // L3: the boat in the middle of the sea
  [STORM0, (u, t) => ({ x: lerp(5460, 5400, u), y: 1240, z: lz(.62, .7, u), r: .02 * wob(t, 1.9), vz: .8 })],
  [BOW, (u, t, C) => { const p = boatW(C.A, [480, -260]); return at(p, -40, 70, lz(1.5, 1.65, u), { r: .03 * wob(t, 2.2) }); }],
  [ROW, (u, t, C) => { const p = boatW(C.A, [-90, -190]); return at(p, 0, 0, lz(1.9, 2.1, u), { r: .025 * wob(t, 2) }); }],
  [GALE, (u, t, C) => { const p = boatW(C.A, [-60, -720]); return at(p, -60, 40, lz(1.15, 1.05, u), { r: .03 * wob(t, 2.1), vz: 1.3 }); }],
  [HANDS, (u, t, C) => { const p = boatW(C.A, [-240, -200]); return at(p, 0, 6, lz(3.1, 3.4, u), { r: .02 * wob(t, 2) }); }],
  // L4: the fourth watch: he rises from prayer; the first step laid in gold; the road of gold
  [RISE, (u, t, C) => ({ x: PRAYX + lerp(60, 130, u), y: 505, z: lz(1.35, 1.25, u), vz: 1.6, vx: PRAYX + 40 })],
  [TOUCH, (u, t, C) => ({ x: 2690, y: 1496, z: lz(4.0, 4.6, u), vz: lz(5.6, 6.3, u), vx: 2676 })],
  [WALK, (u, t, C) => ({ x: C.J.x + lerp(-120, 20, u), y: 1330, z: lz(.92, .98, u), vz: 1.12, vx: C.J.x - 60 })],
  [WALK2, (u, t, C) => ({ x: C.J.x + 60, y: C.J.y - 170, z: lz(1.8, 1.95, u) })],
  // L5: they see him
  [SAW, (u, t, C) => { const p = boatW(C.A, [-150, -220]); return at(p, -50, 0, lz(1.35, 1.5, u), { r: .02 * wob(t, 2) }); }],
  [GLOW, (u, t, C) => ({ x: lerp(4640, 4600, u), y: 1300, z: lz(.9, 1.0, u), vx: 4560, vz: 1.0 })],
  [CRY, (u, t, C) => { const p = boatW(C.A, [-225, -232]); return at(p, 20, 6, lz(2.6, 2.85, u), { r: .025 * wob(t, 3) }); }],
  [CRYW, (u, t, C) => ({ x: lerp(4960, 4930, u), y: 1290, z: lz(.82, .78, u), r: .012 * wob(t, 2), vx: 5040, vz: .95 })],
  // L6: "Sou eu. Não temais."
  [STILL, (u, t, C) => ({ x: JX + 30, y: C.J.y - 165, z: lz(1.45, 1.75, eio(u)), vz: lz(1.7, 2.0, u) })],
  [HEARD, (u, t, C) => { const p = boatW(C.A, [-180, -200]); return at(p, -30, -10, lz(1.4, 1.5, u)); }],
  [SELF, (u, t, C) => ({ x: JX + 34, y: C.J.y - 142, z: lz(2.25, 2.45, u) })],
  [SOFT, (u) => ({ x: lerp(4960, 4990, u), y: 1300, z: lz(.86, .92, u), vx: 4900, vz: .95 })],
  // L7: Peter
  [PSAYS, (u, t, C) => { const p = boatW(C.A, [-372, -232]); return at(p, 10, 14, lz(2.3, 2.5, u)); }],
  [ASK, (u, t, C) => ({ x: lerp(4850, 4870, u), y: 1330, z: lz(1.12, 1.2, u), vx: 4850, vz: 1.45 })],
  [DARKW, (u, t, C) => ({ x: lerp(5120, 5090, u), y: lerp(1500, 1640, eio(u)), z: lz(1.25, 1.1, u) })],
  // L8: "Vem."
  [COME, (u, t, C) => ({ x: JX + 64, y: C.J.y - 176, z: lz(1.8, 2.25, eio(u)) })],
  // L9: he goes down from the boat and walks
  [OVER, (u, t, C) => ({ x: BX - 320, y: 1400, z: lz(1.7, 1.85, u) })],
  [FOOT, (u, t, C) => ({ x: PX0 - 16, y: SL - 22, z: lz(3.8, 4.4, u), vz: lz(4.8, 5.6, u) })],
  [STAND, (u, t, C) => ({ x: lerp(4900, 4870, u), y: 1330, z: lz(1.1, 1.2, u), vx: 4880, vz: 1.35 })],
  [STEPS, (u, t, C) => ({ x: C.P.x - 22, y: C.P.y - 22, z: 3.9, vz: 5.4 })],
  [MID, (u, t, C) => ({ x: lerp(4815, 4800, u), y: C.J.y - 155, z: lz(1.55, 1.7, u) })],
  // L10: the wind; fear; the gold goes out; he sinks
  [GUST, (u, t, C) => ({ x: lerp(4960, 5010, u), y: 1270, z: lz(.95, .86, u), r: .02 * wob(t, 2), vx: 4960, vz: 1.0 })],
  [FEAR, (u, t, C) => ({ x: C.P.x + 14, y: C.P.y - 150, z: lz(2.1, 2.5, u), r: .02 * wob(t, 3) })],
  [OUT, (u, t, C) => ({ x: lerp(4950, 4870, eio(u)), y: SL - 24, z: lz(1.9, 2.3, u), vx: lerp(4910, 4850, u) })],
  [SINK, (u, t, C) => ({ x: PX1 + 10, y: lerp(1500, 1560, u), z: lz(1.5, 1.35, u), vz: 1.6 })],
  [CALL, (u, t, C) => ({ x: PX1 - 20, y: SL - 62, z: lz(2.2, 2.5, u) })],
  // L11: the deep under him, silence; the hand
  [ABYSS, (u, t, C) => ({ x: lerp(4850, 4860, u), y: lerp(1690, 1640, u), z: lz(1.05, 1.25, u), vz: 1.3 })],
  [REACH, (u, t, C) => ({ x: C.gx, y: C.gy, z: lz(2.0, 2.25, eio(u)), vz: lz(1.95, 2.15, eio(u)) })],
  [LIFT, (u, t, C) => ({ x: 4832, y: lerp(1430, 1390, eio(u)), z: lz(1.55, 1.35, eio(u)), vz: 1.75 })],
  [FACE, (u, t, C) => ({ x: 4832, y: C.J.y - 160, z: lz(2.15, 2.35, u) })],
  [BOTH, (u, t, C) => ({ x: lerp(4980, 4960, u), y: 1310, z: lz(.84, .9, u), vx: 4900, vz: 1.0 })],
  // L12: into the boat; the wind ceased; the stars in the water
  [BACK, (u, t, C) => ({ x: C.J.x - 20, y: C.J.y - 160, z: lz(1.5, 1.6, u), vz: 1.75 })],
  [ABOARD, (u, t, C) => { const p = boatW(C.A, [-110, -200]); return at(p, 0, 0, lz(1.6, 1.75, u)); }],
  [CALM, (u, t, C) => ({ x: lerp(5400, 5380, u), y: lerp(1260, 1230, u), z: lz(1.0, .76, eio(u)), vx: 5400, vz: lz(1.1, .9, u) })],
  [MIRR, (u, t, C) => ({ x: lerp(5640, 5560, u), y: 1440, z: lz(.64, .68, u), vx: 5700, vz: .74 })],
  // L13: they worship him
  [WORSH, (u, t, C) => { const p = boatW(C.A, [-30, -230]); return at(p, 0, 0, lz(1.2, 1.32, u), { vz: 1.45 }); }],
  [KNEEL, (u, t, C) => { const p = boatW(C.A, [-175, -190]); return at(p, 30, 0, lz(2.5, 2.7, u)); }],
  [SON, (u, t, C) => { const p = boatW(C.A, [-30, -262]); return at(p, 0, 6, lz(2.0, 2.15, u)); }],
  [SON2, (u, t, C) => ({ x: 5400, y: lerp(1290, 1330, u), z: lz(.95, .78, eio(u)), vz: lz(1.15, .95, u) })],
  [WIDE, () => ({ card: 1 })],
];
function shotIdx(t) { let i = 0; while (i < SH.length - 1 && t >= SH[i + 1][0]) i++; return i; }
function shot(t) {
  const si = shotIdx(t), t0 = SH[si][0], t1 = si < SH.length - 1 ? SH[si + 1][0] : EP.dur, u = seg(t, t0, t1), S = seaState(t), card = si === SH.length - 1;
  const lights = [], pools = [], st = { t, sea: S, boats: [], figs: [], under: [], rings: [], splash: [] }, C = {};
  const onSea = !(t >= SHORE && t < LAID - .6), jx = card ? 3700 : jesusX(t), inBoat = t >= ABOARD;
  // the water lies down a little around the one who walks on it
  if (onSea && !inBoat) S.hush.push([jx, 230, .8]); S.hx.push([jx - 130, jx + 150]);
  if (t >= FOOT && t < BACK) { S.hush.push([peterX(t), 150, .7 * (1 - T(OUT, SINK, t)) + .5 * T(LIFT, FACE, t)]); S.hx.push([peterX(t) - 130, peterX(t) + 120]); }
  if (t >= OVER && t < STAND) S.hush.push([PX0, 220, .6]);
  if (t >= STORM0) S.hx.push([BX - 430, BX + 120]);
  // the boat
  if (t >= SHORE && t < STORM0) { const x = t < PUSH ? lerp(3150, 3175, u) : t < LOOK ? 3200 + (t - PUSH) * 55 : lerp(4150, 4300, u); C.A = boatPose(x, t, S, { row: t >= PUSH ? 1 : 0, crew: [...crewAt(t, t < PUSH ? 'ease' : 'row').map(F => t < PUSH ? F : { ...F, brow: null, mouth: 0 }), { ...PET, x: -372, y: -40, dir: t < PUSH + .8 ? -1 : 1, armF: [t < PUSH ? 1.9 : 1.5, .2], armB: [.3, .4] }] }); }
  else { const mode = t < SHORE || (t < SAW) ? 'row' : t < CRY && t < GLOW ? 'turn' : t < HEARD ? 'scared' : t < ABOARD ? 'look' : t < CALM ? 'help' : t < WORSH ? 'calm' : 'worship';
    const crew = crewAt(t, mode), pet = { ...PET, x: -378, y: -40, dir: -1 };
    if (t < SAW) Object.assign(pet, { kneel: 1, armF: [1.2, .3], armB: [1, .4], brow: 'fear' });
    else if (t < STILL) Object.assign(pet, { armF: [lerp(.6, 1.45, T(SAW + .4, SAW + .8, t)), .1], armB: [.8, 1.2], wide: true, brow: 'fear', mouth: t > CRY ? .6 : .2 });
    else if (t < OVER) { const a = T(PSAYS + .1, PSAYS + .7, t), b = T(ASK, ASK + .5, t); Object.assign(pet, { armF: mix2(mix2([.7, .9], [1.0, 1.5], a), [1.5, .1], b), armB: mix2([.4, .6], [.9, .5], a), rot: .1 * a, mouth: t > PSAYS + .3 && t < L(6).e ? .12 + .3 * Math.abs(wob(t, 8)) : 0 }); }
    if (t < OVER) crew.push(pet);
    if (inBoat) { const k = T(ABOARD, ABOARD + .6, t), w = T(WORSH, WORSH + .7, t), o = T(SON - .2, SON + .6, t), p2 = T(SON - .2, SON + .5, t);
      const J = { ...JES, x: -30, y: lerp(-96, -44, k), dir: -1, blow: .5 * S.K, flap: t * 8, armF: mix2([.5, .5], [1.15, .35], o), armB: mix2([-.2, .3], [-1.1, -.3], o) }; if (t < WORSH - .1) J.dir = t < CALM ? -1 : 1;
      const P = { ...PET, x: -176, y: lerp(-110, -40, k), dir: 1, kneel: w, armF: mix2([.9, .6], mix2([1.5, 1.1], [2.2, 0], p2), w), armB: mix2([.5, .6], mix2([1.35, 1.2], [1.95, 0], p2), w), tilt: lerp(0, lerp(.1, -.2, p2), w), mouth: t > SON && t < L(12).e ? .2 + .25 * Math.abs(wob(t, 7)) : 0 };
      for (const [i, nx] of [[10, 141], [7, -137]]) { const c = crew.find(q => q.i === i); crew.splice(crew.indexOf(c), 1); Object.assign(c, { x: nx, y: -72, s: .86, row: 0 }); crew.unshift(c); }
      const i0 = crew.findIndex(c => c.row === 1); crew.splice(i0, 0, J); crew.push(P); C.jb = J; }
    C.A = boatPose(BX, t, S, { row: t < SAW ? 1 : 0, crew, oars: t < WORSH }); }
  st.boats.push(C.A);
  // Jesus, Peter, the footsteps
  C.J = inBoat ? { x: JX, y: SL } : jesusAt(t, S); C.P = peterAt(t, S) || { x: PX0, y: SL };
  let peter = inBoat ? null : peterAt(t, S);
  if (!inBoat && t >= BACK) { const x = 4900 + (t - BACK) * 105; C.J = waterWalk({ ...JES, dir: 1, blow: .7, flap: t * 8, armF: [.5, .5] }, x, t, S); peter = waterWalk({ ...PET, dir: 1, blow: .6, flap: t * 8 + 2 }, x - 124, t, S, 17); const m = [x - 62, C.J.y - 132]; C.J.armB = ik(C.J, 'B', m); peter.armF = ik(peter, 'F', [m[0] + 3, m[1] + 3]); peter.armB = [-.3, .3]; S.hush.length = 0; S.hush.push([x - 50, 280, .75]); S.hx.push([x - 280, x + 160]); C.P = peter; }
  else if (!inBoat && t >= REACH - .1 && peter) handsMeet(C.J, peter, t);
  if (!inBoat) st.figs.push(C.J);
  if (peter) { if (t >= OUT && t < LIFT + 1.15) { peter.tint = .56; st.under.push(peter); } else st.figs.push(peter); }
  if (onSea && !card) st.rings.push(...jesusRings(t, S, t < BACK ? jx : inBoat ? JX + 100 : C.J.x));
  if (t >= FOOTL - .1 && t < LIFT) st.rings.push(...peterRings(t, S));
  if (t >= LIFT && !card) { const k = T(LIFT + .9, LIFT + 1.5, t); if (k > 0) st.rings.push({ x: PX1, y: seaY(PX1, t, S) + 10, k, s: .95 }); if (t >= BACK && !inBoat) for (let x = JX + 160; x < C.J.x - 104; x += 58) st.rings.push({ x, y: seaY(x, t, S) + 14, k: clamp((C.J.x - 104 - x) / 50), s: .85 }); }
  if (t >= ABOARD && t < WIDE) for (let x = JX + 160; x < 5060; x += 64) st.rings.push({ x, y: seaY(x, t, S) + 10, k: 1, s: .95 });
  // the evening beach
  if (t >= SHORE && t < PRAY) { st.sun = { x: 3800, y: lerp(1290, 1380, seg(t, SHORE, PRAY)) }; lights.push({ type: 'r', x: 3800, y: 1300, r: 1900, a: .95 }); pools.push([3760, 1330, 1150, .26]);
    if (t < CLIMB + .5) { const gone = t < CROWD ? 0 : (t - CROWD) * 46; for (const c of WD.crowd) { const w = t >= CROWD - .1, x = c.x - gone * c.sp; st.figs.push({ ...c, x, y: gy(x) + 14 + c.dy, dir: w && c.ph < 4.6 ? -1 : 1, step: w && c.ph < 4.6 ? .8 * Math.sin(x / 13) : 0, armF: c.ph > 3 && c.ph < 5.4 ? [2.2 + .25 * wob(t, 6, c.ph), .2] : [.3, .4], armB: [-.1, .4] }); } } }
  // night
  let night = .4; if (t >= SHORE && t < PRAY) night = .06; else if (t >= PRAY && t < STORM0) night = .34; else if (t >= RISE && t < WALK) night = .36; else if (t >= ABYSS && t < REACH) night = .5; else if (t >= REACH && t < BACK) night = .3; else if (t > CALM) night = lerp(.36, .16, T(CALM, CALM + 2.4, t));
  const calmK = T(CALM, CALM + 2.2, t); st.storm = t < SHORE ? 1 : t < LOOK ? 0 : t < STORM0 ? .55 : t < TOUCH && t >= RISE ? .4 : 1 - calmK; if (t > WIDE) st.storm = 0;
  st.wind = t >= SHORE && t < STORM0 ? 0 : t >= RISE && t < WALK ? 0 : (t >= STILL && t < GUST ? .55 : 1) * (1 - T(CALM - .25, CALM + .5, t)); if (t >= GUST && t < REACH) st.wind = 1.25; if (t >= ABYSS && t < REACH) st.wind = 0;
  if (t >= PRAY && t < STORM0) st.moon = { x: 640, y: 300 }; if (t >= RISE && t < TOUCH) st.moon = { x: 1330, y: 290 };
  if (calmK > 0) st.moon = { x: 6180, y: 860, k: 1 }; if (calmK > 0) lights.push({ type: 'r', x: 5950, y: 900, r: 2600, a: .75 * calmK });
  const amb = lerp(.34, .14, clamp(night / .5)); st.dim = lerp(.35, .66, clamp(night / .5));
  // the light that comes with him
  const glow = (x, y, r, a, p) => { lights.push({ type: 'r', x, y, r, a }); pools.push([x, y, r * .62, p]); };
  if (inBoat && !card) { const p = boatW(C.A, [-30, -220]); glow(p[0], p[1], lerp(620, 900, T(WORSH, SON, t)), 1.05, .26); }
  else if (!card) { const sea = onSea; glow(C.J.x, C.J.y - 150, sea ? 780 : t >= PRAY ? 520 : 360, sea ? 1.1 : .9, sea ? .3 : t >= PRAY ? .2 : .06); }
  if (t >= PRAY && t < STORM0) lights.push({ type: 'r', x: 900, y: 250, r: 900, a: .7 });
  if (t >= LAID - .05 && t < LAID + 1.3) lights.push({ type: 'o', x: 2676, y: SL + 8, rad: 520 * eo(seg(t, LAID - .05, LAID + 1.2)), w: 60, a: 1.4 * (1 - seg(t, LAID, LAID + 1.3)) });
  if (t >= STILL && t < PSAYS) { const r = seg(t, L(5).s + .3, SELF); lights.push({ type: 'o', x: JX, y: SL - 120, rad: 1500 * eo2(r), w: 170, a: 1.3 * (1 - .6 * r) }); if (t > HEARD) lights.push({ type: 'r', x: BX - 300, y: SL - 200, r: 620, a: .7 }); }
  if (t >= FOOTL - .05 && t < FOOTL + 1.2) lights.push({ type: 'o', x: PX0, y: SL + 8, rad: 420 * eo(seg(t, FOOTL, FOOTL + 1.1)), w: 50, a: 1.3 * (1 - seg(t, FOOTL, FOOTL + 1.2)) });
  if (t >= STORM0 && t < SAW) { glow(BX - 60, SL - 220, 560, .55, .12); }
  // the great wave behind Peter
  if (t >= GUST && t < OUT) { const k = T(GUST + .1, GUST + 1.5, t), x = lerp(5330, 5110, T(GUST, OUT, t)); st.bigBack = null; st.wave = [x, lerp(SL + 190, SL + 20, k), lerp(90, 215, k)]; }
  if (t >= SINK && t < SINK + 1.3) st.splash.push({ x: PX1, y: SL + 8, k: seg(t, SINK - .1, SINK + 1.2), s: .42 });
  if (t >= LIFT - .05 && t < LIFT + 1.3) { st.splash.push({ x: PX1 + 74, y: SL + 10, k: seg(t, LIFT - .1, LIFT + 1.2), s: .24 }, { x: PX1 - 66, y: SL + 10, k: seg(t, LIFT - .05, LIFT + 1.1), s: .18 }); }
  if (t >= BOW && t < ROW) { const p = boatW(C.A, [520, 60]); st.splash.push({ x: p[0] + 30, y: SL + 10, k: seg(t, BOW - .1, BOW + 1.35), s: .95 }); }
  if (t >= LIFT && t < FACE + .6) lights.push({ type: 'o', x: 4780, y: SL - 60, rad: 1300 * eo2(seg(t, LIFT, FACE + .4)), w: 130, a: 1.3 * (1 - seg(t, LIFT, FACE + .6)) });
  // the two hands
  C.gx = 4760; C.gy = 1290;
  if (t >= REACH && t < LIFT) { st.figs = []; st.under = []; st.boats = []; st.rings = []; st.storm = 1; const k = ei(seg(t, REACH, GRIP)) * .55 + .45 * ss(seg(t, REACH, GRIP)); st.grip = { x: C.gx, y: C.gy + lerp(10, -10, T(GRIP, LIFT, t)), k }; lights.length = 0; pools.length = 0; lights.push({ type: 'r', x: C.gx - 60, y: C.gy - 20, r: 420, a: 1.1 }); pools.push([C.gx - 40, C.gy - 20, 420, .3]); const r = seg(t, GRIP - .04, GRIP + .85); if (r > 0 && r < 1) { lights.push({ type: 'o', x: C.gx, y: C.gy, rad: 520 * eo(r), w: 46, a: 1.5 * (1 - r) }); st.halo = { x: C.gx, y: C.gy, k: r }; } }
  let c = card ? { card: 1 } : SH[si][1](u, t, C);
  const S_ = (cc, extra = {}) => { let q = { ...cc }; if (VERT) { if (cc.vx !== undefined) q.x = cc.vx; if (cc.vy !== undefined) q.y = cc.vy; q.z = cc.vz !== undefined ? cc.vz : cc.card0 ? q.z : q.z * 1.12; q.y = Math.max(q.y, -1100 + 960 / (q.z * ZV)); } q.r = q.r || 0; return { c: q, st, amb, lights, pools, night, ...extra }; };
  if (!card) return S_(c);
  // the whole painting: every moment at once; then the holy card: the hand held out, "Vem"
  const CX = 3960, CJ = { ...JES, x: CX, y: seaY(CX, t, S) + 5, dir: 1, blow: .12, armF: [1.42, .06], armB: [-.5, -.1] };
  const pray = { ...JES, x: PRAYX, y: gy(PRAYX) + 10, dir: 1, kneel: 1, armF: [2.3, -.1], armB: [2.05, -.1], tilt: -.2 }, hj = { ...JES, x: JX, y: seaY(JX, t, S) + 5, dir: 1 }, hp = { ...PET, x: PX1, y: seaY(PX1, t, S) + 5 + 120, dir: -1, armB: [-2, -.5], tilt: -.18 }; const m = [JX + 88, SL - 132]; hj.armF = ik(hj, 'F', m); hp.armF = ik({ ...hp, elbow: -1 }, 'F', m);
  st.figs = [CJ]; const pf = eio(seg(t, H0, H0 + 1.1)), w = eio(seg(t, WIDE, H0)); if (pf < .8) { st.figs.push(pray, hj); hp.tint = .56; st.under = [hp]; }
  for (let x = 2668; x < 5050; x += 64) st.rings.push({ x, y: seaY(x, t, S) + 10, k: 1 });
  st.sun = null; st.moon = { x: 5960, y: 560 }; S.hush = [];
  const ca = VERT ? { x: lerp(5350, 4230, w), y: lerp(1400, 1330, w), z: lz(.8, .72, w) } : { x: lerp(3900, 3440, w), y: lerp(1330, 1260, w), z: lz(.42, .36, w) };
  const cb = { x: CX + 36, y: CJ.y - 148, z: lerp(1.85, 1.95, seg(t, H0 + 1.1, EP.dur)) };
  const cc = { x: lerp(ca.x, cb.x, pf), y: lerp(ca.y, cb.y, pf), z: lz(ca.z, cb.z, pf), r: 0, card0: 1 };
  lights.push({ type: 'r', x: CX, y: SL - 150, r: 760, a: .9 }, { type: 'r', x: JX + 60, y: SL - 100, r: 600, a: .8 }, { type: 'r', x: PRAYX, y: 480, r: 500, a: .8 }, { type: 'r', x: BX, y: SL - 250, r: 700, a: .8 }); pools.push([CX, SL - 150, 460, .2]);
  if (t < H0 + .5) lights.push({ type: 'b', x: lerp(-200, 7600, seg(t, WIDE, H0 + .4)), y: 1500, nx: .92, ny: .38, w: 560, a: 1.1 });
  if (t > H0 + 2.4) lights.push({ type: 'b', x: lerp(cc.x - 1500, cc.x + 1500, T(H0 + 2.4, EP.dur - .2, t)), y: cc.y, nx: .9, ny: -.44, w: 260, a: .8 * Math.sin(Math.PI * seg(t, H0 + 2.4, EP.dur - .2)) });
  return S_(cc, { overlay: pf > 0 ? g => drawQuatrefoil(g, lerp(4.3, .8, pf), .3, (o, mk) => holyPlaques(o, t, H0 + 1.1, mk)) : null });
}
function episodeEvents() {
  const ev = [], E = (t, type, o = {}) => ev.push({ t: +t.toFixed(3), type, ...o });
  E(0, 'feet'); for (let x = 2668; x < 4400; x += 64) { const q = (x - 3820) / 92; if (q >= 0 && q < SHORE) E(q, 'ring', { i: Math.round(x / 64) }); }
  E(SHORE, 'shore'); E(PUSH, 'push'); for (let k = 0; k < 4; k++) E(PUSH + .2 + k * .5, 'oar'); E(CROWD, 'crowd'); E(CLIMB, 'climb'); for (let k = 0; k < 4; k++) E(CLIMB + .1 + k * .33, 'step'); E(PRAY, 'pray'); E(LOOK, 'look');
  E(STORM0, 'storm'); E(BOW, 'wave'); E(ROW, 'row'); for (let k = 0; k < 4; k++) E(ROW + k * .55, 'oar'); E(GALE, 'gale'); E(HANDS, 'hands'); E(RISE, 'rise'); E(TOUCH, 'touch'); E(LAID, 'laid');
  for (let x = 3150; x < 3600; x += 64) { const q = WALK + (x - 3150) / 96; if (q < SAW) E(q, 'ring', { i: Math.round(x / 64) }); } E(WALK, 'walk');
  E(SAW, 'saw'); E(GLOW, 'glow'); E(CRY, 'cry'); E(STILL, 'still'); E(L(5).s + .3, 'light'); E(SELF, 'self'); E(PSAYS, 'psays'); E(ASK, 'ask'); E(DARKW, 'dark'); E(COME, 'come'); E(OVER, 'over'); E(FOOTL, 'pfoot'); E(STAND, 'stand');
  for (let i = 1; i <= 5; i++) E(lerp(W0, GUST + .2, i / 5) - .12, 'pring', { i }); E(GUST, 'gust'); E(TURN, 'turn'); E(FEAR, 'fear'); for (let i = 0; i <= 5; i++) E(OUT + .05 + i * .2, 'dim', { i }); E(OUT, 'out'); E(SINK, 'sink'); E(CALL, 'call'); E(ABYSS, 'abyss');
  E(REACH, 'reach'); E(GRIP, 'grip'); E(LIFT, 'lift'); E(FACE, 'face'); E(BOTH, 'both'); E(BACK, 'back'); for (let k = 0; k < 3; k++) E(BACK + .15 + k * .42, 'bring', { i: k }); E(ABOARD, 'aboard'); E(CALM, 'calm'); E(MIRR, 'mirror'); E(WORSH, 'worship'); E(SON, 'son'); E(SON2, 'son2'); E(WIDE, 'wide'); E(H0, 'push_frame'); E(H0 + 1.65, 'write'); E(H0 + 2.2, 'gild'); E(H0 + 2.5, 'band');
  SH.forEach(s => s[0] > 0 && E(s[0], 'cut')); E(H0, 'cut');
  return ev;
}
