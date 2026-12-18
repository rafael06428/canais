'use strict';
// Jonas e o grande peixe: the shots, locked to the voice (TIMING from timing.js). L(i) = line i+1, B(i, k) = start of its k-th subtitle.
const L = i => TIMING[i];
const B = (i, k) => { const l = TIMING[i], n = l.sub.reduce((s, p) => s + p.length, 0); let t = l.s; for (let j = 0; j < k; j++) t += (l.e - l.s) * l.sub[j].length / n; return t; };
const EP = { title: 'JONAS', ref: 'Jonas 1–3', dur: +(L(11).e + 7.0).toFixed(2) };
const T = (a, b, t) => ss(seg(t, a, b));
const lz = (a, b, u) => Math.exp(lerp(Math.log(a), Math.log(b), u));
const walk = (F, x, k = 22) => { F.step = Math.sin(x / k); F.bob = -Math.abs(Math.sin(x / k)) * 3; return F; };
// ---------------------------------------------------------------- key times
const TURN = B(1, 2) - .05, RUN0 = TURN + .75, PAY = TURN + 1.95, BOARD = B(1, 3) + .1, SAIL = BOARD + 1.35, FAR = SAIL + 1.5;
const STORM0 = L(2).s - .5, HIT = STORM0 + 1.75, BOW = HIT + 1.35, MASTB = BOW + 1.2;
const CARGO = B(3, 1) - .15, SLEEP = B(3, 2) - .1;
const LOTS = L(4).s - .2, LEAP = LOTS + 1.35, CAUGHT = LEAP + .95, SAYS = B(4, 1) - .15, ABYSS = B(4, 2) + .55;
const LIFT = L(5).s - .1, THROW = L(5).s + 1.45, SPL = THROW + 1.15;
const CALM = L(6).s - .25, KNEEL = L(6).e + .1;
const SINK0 = L(7).s - .3, EYE = L(7).s + 1.3, RISE = EYE + 1.0, SNAP = L(7).e + .35, DAYS = SNAP + .75, DAYE = L(8).s - .2;
const HANDS = B(8, 1) - .55, PRAY = B(8, 2) - .9;
const WEED = L(9).s - .25, RAY = B(9, 1) - .1, SALV = B(9, 2) - .15, QUIET = L(9).e + .25;
const SPEAK = L(10).s - .1, RACE = B(10, 1) - .35, JUMP = B(10, 1) + .6, LAND = JUMP + 1.3, SAND = JUMP + 1.65;
const GETUP = L(11).s - .25, WALK = L(11).s + 1.15, GATE = L(11).s + 2.35, WIDE = L(11).e + .75, H0 = WIDE + 1.9;
const BOLTS = [[HIT - .3, 4300], [BOW + .5, 6100], [MASTB + .15, 5050], [L(3).s + 2.0, 6300], [CARGO + .9, 4500], [SAYS + 1.5, 6250], [LIFT + .5, 4600], [SPL + .6, 6050]];

// ---------------------------------------------------------------- the sea and the ship
function seaState(t) {
  let K = T(STORM0 + .3, HIT + .2, t); if (t > SINK0) K = 0;
  if (t > SLEEP && t < LOTS) K *= .42; const S = { K, calm: null, hx: t > STORM0 ? [STORMX - 400, STORMX + 140] : null }; if (t > CALM && t < SINK0) S.calm = { x: FALLX, R: 2900 * eo2(seg(t, CALM, CALM + 2.0)) };
  return S;
}
function shipPose(x, t, S, o = {}) { const a = seaY(x - 260, t, S), b = seaY(x + 260, t, S); return { x, y: (a + b) / 2 + 6, rot: Math.atan2(b - a, 520) * .8 + .012 * Math.sin(t * 1.3), sail: 1, torn: 0, crew: [], ...o }; }
const sail = (i, o = {}) => ({ ...WD.sailors[i], y: DECK, armF: [.3, .3], armB: [-.2, .3], ...o });
const up = (t, k = 0, a = 1) => ({ armF: [2.5 * a + .18 * Math.sin(t * 5 + k), -.15], armB: [2.2 * a + .18 * Math.sin(t * 5.4 + k), -.1], mouth: .4 + .4 * Math.abs(Math.sin(t * 6 + k)), tilt: -.22 });
const JB = { ...JON, y: DECK };
function handL(F, which = 'F') { const s = F.s || 1, k = F.kneel || 0, shY = lerp(-100, -52, k) - 72 + 4, a = which === 'F' ? F.armF : F.armB, x0 = which === 'F' ? 6 : -6, e = [x0 + Math.sin(a[0]) * 46, shY + Math.cos(a[0]) * 46], b = a[0] + a[1], h = [e[0] + Math.sin(b) * 42, e[1] + Math.cos(b) * 42]; return [F.x + F.dir * s * h[0], F.y + (F.bob || 0) + s * h[1]]; }
// the casting of lots: the master shakes a gold bowl; one stone of gold leaps out and falls into Jonah's hand
function lotsCrew(t) {
  const sh = t < LEAP ? 1 : 1 - T(LEAP, LEAP + .4, t), jit = 7 * Math.sin(t * 24) * sh, got = t > CAUGHT;
  const cap = sail(0, { x: 70, armF: [1.15 + .05 * Math.sin(t * 24) * sh, .12], armB: [1.0, .15], tilt: .08 });
  cap.after = (g, r) => { const h = r.handF, x = h[0] + 8, y = h[1] - 6 + jit * .4;
    for (let i = 0; i < 5; i++) { const a = Math.abs(Math.sin(t * (11 + i) + i * 2)) * 30 * sh; drawStone(g, x - 22 + i * 11, y - 8 - a, 7); }
    if (t < LEAP) goldStone(g, x + 4, y - 12 - Math.abs(Math.sin(t * 13)) * 36, 8);
    const b = P2(q => { q.moveTo(x - 40, y - 8); q.quadraticCurveTo(x - 34, y + 32, x, y + 34); q.quadraticCurveTo(x + 34, y + 32, x + 40, y - 8); q.closePath(); }); leaf(g, b, [x - 42, y - 10, 84, 46], { lw: 2, rimW: 3, dim: .3 }); pearlLine(g, [[x - 34, y], [x + 34, y]], 9, 2, .9); gpush(x, y + 10, 60, 1); };
  const J = { ...JB, x: 300, dir: -1, armF: [lerp(.5, 1.3, T(LEAP, CAUGHT, t)), .25], armB: [-.1, .3], tilt: got ? .1 : 0 };
  if (got) J.after = (g, r) => goldStone(g, r.handF[0] - 2, r.handF[1] - 10, 9);
  const look = t > LEAP + .3 ? { armF: [lerp(.3, 1.45, T(CAUGHT, CAUGHT + .4, t)), 0] } : {};
  const c = [sail(3, { x: -350, ...look }), sail(1, { x: -220, ...look }), sail(2, { x: -90, ...look }), cap, J];
  const p0 = [handL(cap)[0] + 10, handL(cap)[1] - 20], p1 = [handL({ ...J, armF: [1.3, .25] })[0] - 2, handL({ ...J, armF: [1.3, .25] })[1] - 10], u = seg(t, LEAP, CAUGHT);
  const stone = [lerp(p0[0], p1[0], u), lerp(p0[1], p1[1], u) - 170 * Math.sin(Math.PI * u)];
  return { crew: c, stone, flying: u > 0 && u < 1, bowl: p0, hand: p1, J };
}
function goldStone(g, x, y, r) { const p = P2(q => q.ellipse(x, y, r * 1.15, r, .3, 0, TAU)); leaf(g, p, [x - r * 1.2, y - r, r * 2.4, r * 2], { lw: 1.6, rimW: 1.5, dim: .1, scale: .2 }); gpush(x, y, 42, 1.4); }

function shipsAt(t, S, jars) {
  if (t < TURN) return [];
  if (t < SAIL) { const A = shipPose(DOCK, t, S, { sail: lerp(.12, .2, T(BOARD, SAIL, t)), crew: [sail(1, { x: -60, ...up(t, 0, .9), mouth: 0, tilt: -.1 }), sail(2, { x: 120 }), sail(3, { x: 330 })] }); return [A]; }
  if (t < STORM0) { const x = t < FAR ? lerp(4050, 4420, seg(t, SAIL, FAR)) : lerp(5000, 5260, seg(t, FAR, STORM0)); return [shipPose(x, t, S, { sail: T(SAIL - .3, SAIL + .9, t), crew: [{ ...JB, x: -330, y: DECK - 14, dir: t < SAIL + .8 ? -1 : 1, armF: [.9, .9], armB: [.2, .3], tilt: t < SAIL + .8 ? -.05 : .12, frown: true }, sail(0, { x: 60, armF: [1.5, 0] }), sail(1, { x: -80, ...up(t, 1, .9), mouth: 0, tilt: -.1 }), sail(3, { x: 280 })] })]; }
  if (t < LOTS) {
    const th = (k) => { const a = T(CARGO + k * .75, CARGO + .35 + k * .75, t) - T(CARGO + .35 + k * .75, CARGO + .7 + k * .75, t); return a; };
    const pray = t < CARGO - .02;
    const crew = pray ? [sail(0, { x: -290, ...up(t, 0) }), sail(1, { x: -130, dir: -1, ...up(t, 2) }), sail(2, { x: 130, ...up(t, 4), dir: 1 }), sail(3, { x: 290, ...up(t, 1) })]
      : [sail(0, { x: -300, ...up(t, 0) }), sail(1, { x: 60, dir: 1, armF: [1.5, .2], armB: [1.3, .2] }), sail(2, { x: 230, dir: 1, armF: [lerp(1.0, 2.5, th(0) + th(2)), -.2], armB: [lerp(.9, 2.3, th(0) + th(2)), -.2] }), sail(3, { x: 340, dir: 1, armF: [lerp(1.0, 2.5, th(1)), -.2], armB: [lerp(.9, 2.3, th(1)), -.2] })];
    const J = { ...JON, cloak: null, x: 10, y: HOLD.yb - 34, rot: -Math.PI / 2, dir: 1, s: .95, sleep: true, armF: [.28, .5], armB: [.1, .2], bob: 2.5 * Math.sin(t * 1.8) };
    return [shipPose(STORMX, t, S, { sail: .8, torn: T(HIT + .4, MASTB, t), crew, hold: g => drawHoldInside(g, t, t > L(3).s ? J : null) })]; }
  const o = { sail: .8, torn: 1, hold: g => drawHoldInside(g, t, null) };
  if (t < SAYS) return [shipPose(STORMX, t, S, { ...o, crew: lotsCrew(t).crew })];
  if (t < LIFT) { const p = T(SAYS + .5, SAYS + 1.1, t); return [shipPose(STORMX, t, S, { ...o, crew: [sail(0, { x: -290, armF: [.9, .6] }), sail(1, { x: -160, armF: [.6, .9] }), sail(2, { x: -20, dir: 1, armF: [.7, .6] }), { ...JB, x: 300, dir: 1, armF: [lerp(.6, 1.62, p), lerp(1.6, -.05, p)], armB: [.5, 1.9], mouth: t < L(4).e ? .25 + .35 * Math.abs(Math.sin(t * 8)) : 0 }] })]; }
  if (t < SPL + 10 && t < SINK0) {
    const w = T(THROW - .35, THROW, t), calm = t > CALM, kn = T(CALM + 1.4, CALM + 2.3, t);
    const a = t < THROW + .4 ? { armF: [lerp(2.3, 1.7, w), -.1], armB: [lerp(2.2, 1.6, w), -.1] } : { armF: [.5, .5], armB: [.2, .4] };
    const pr = calm ? { kneel: kn, armF: [lerp(.5, 2.4, kn), lerp(.5, -.3, kn)], armB: [lerp(.2, 2.1, kn), -.2], tilt: -.2 * kn } : {};
    const dx = lerp(0, 190, w), crew = [sail(0, { x: -290, dir: 1, armF: [.9, .6], ...pr }), sail(3, { x: -150, ...pr }), sail(1, { x: 60 + dx * .7, dir: 1, ...a, ...pr }), sail(2, { x: 190 + dx * .8, dir: 1, ...a, ...pr })];
    if (calm) crew.forEach(c => { c.y = DECK - 46 * kn; });
    const A = shipPose(STORMX, t, S, { ...o, torn: 1, crew });
    if (t < THROW) { const J = byMid({ ...JON, cloak: null, rot: -Math.PI / 2 * T(LIFT - .5, LIFT + .5, t) * (1 - .1 * w), dir: 1, armF: [2.2, .4], armB: [-.4, .3] }, 130 + dx * 1.25, lerp(-330, -446, T(LIFT, LIFT + .6, t)) - 30 * w); A.crew.splice(2, 0, J); }
    return [A]; }
  if (t > WIDE - .05) return [shipPose(5500, t, S, { sail: 1, crew: [sail(0, { x: -250, ...up(t, 0) }), sail(1, { x: -80 }), sail(2, { x: 150 }), { ...JB, x: 320, dir: 1, armF: [1.6, 0] }] })];
  return [];
}
function jarsAt(t, S) {
  const out = []; if (t < CARGO || t > SLEEP) return out; const A = shipPose(STORMX, t, S);
  [0, 1, 2].forEach(k => { const t0 = CARGO + .3 + k * .75, u = t - t0, p = shipW(A, [k === 1 ? 420 : 320, -455]); if (u < 0) { if (u > -.45) out.push({ x: p[0] - 30, y: p[1], s: .95, rot: .2, k }); return; }
    const x = p[0] + 330 * u, y = p[1] - 330 * u + 620 * u * u; if (y > SL + 160) { const s = (y - SL - 160); if (s < 900) out.push({ splash: seg(s, 0, 800), x: p[0] + 330 * 1.45, y: SL }); return; } out.push({ x, y, s: .95, rot: .2 + u * 4, k, main: k === 1 }); });
  return out;
}
// ---------------------------------------------------------------- Jonah: on land, in the air, in the deep, in the fish
function jonahLand(t) {
  if (t < TURN) { const k = T(L(1).s + .2, L(1).s + .9, t); return { ...JON, x: CALL.x, y: gy(CALL.x) + 8, dir: -1, armF: [lerp(.3, 2.0, k), lerp(.3, .5, k)], armB: [lerp(-.1, .6, k), .5], tilt: -.22 * k, staff: false }; }
  if (t < RUN0) return { ...JON, x: CALL.x, y: gy(CALL.x) + 8, dir: t < TURN + .38 ? -1 : 1, armF: [.7, 1.2], armB: [-.2, .5], tilt: t < TURN + .38 ? -.05 : .1, frown: true };
  if (t < PAY) { const x = CALL.x + 60 + (t - RUN0) * 430; return walk({ ...JON, x, y: gy(x) + 8, dir: 1, armF: [.9 * Math.sin(x / 30), .9], armB: [-.9 * Math.sin(x / 30), .7], rot: .1 }, x, 30); }
  if (t < BOARD) return { ...JON, x: 2985, y: PIER.y + 2, dir: 1, armF: [1.25, .15], armB: [-.1, .3] };
  if (t < SAIL) { const x = lerp(3080, 3660, seg(t, BOARD - .2, SAIL + .1)), y = x < 3215 ? PIER.y : lerp(PIER.y, 1262, (x - 3215) / 430); return walk({ ...JON, x, y: y + 2, dir: 1, armF: [.4, .4], armB: [-.3, .4] }, x, 24); }
  if (t < LAND) return null;
  const nc = { ...JON, cloak: null };
  if (t < GETUP) { const u = eo2(seg(t, LAND, LAND + .45)); return byMid({ ...nc, dir: -1, rot: -Math.PI / 2 + .12 * Math.sin(t * 2) * (1 - u), armF: [2.5, .2], armB: [2.2, .5], sleep: t < SAND + .9 }, 2690 - 60 * u, 1472); }
  if (t < WALK) { const k = T(GETUP + .95, GETUP + 1.4, t), r = 1 - T(GETUP, GETUP + .55, t); if (r > .5) return byMid({ ...nc, dir: -1, rot: -Math.PI / 2 * r, armF: [2.5, .2], armB: [2.2, .5] }, 2630, lerp(1390, 1472, r)); return { ...nc, x: 2620, y: 1484, dir: -1, rot: -Math.PI / 2 * r * .6, kneel: 1 - k, armF: [lerp(.9, .4, k), .3], armB: [lerp(.3, -.1, k), .3], tilt: -.2 * k }; }
  if (t < GATE) { const x = 2330 - (t - WALK) * 270; return walk({ ...nc, x, y: gy(x) + 8, dir: -1, staff: true, armF: [.5, .5], armB: [.4 * Math.sin(x / 26), .3] }, x, 26); }
  const x = Math.max(1520, 1690 - (t - GATE) * 150), mv = x > 1521, F = { ...nc, x, y: gy(x) + 10, dir: -1, staff: mv, armF: [.5, .5], armB: [.3, .3] };
  if (mv) walk(F, x, 26); else { const u = T(H0 - .3, H0 + 1, t); F.armF = [lerp(.5, 2.35, u), lerp(.5, -.2, u)]; F.armB = [lerp(.3, 1.9, u), -.2]; F.tilt = -.14 * u; F.mouth = 0; }
  return F;
}
function airAt(t, S) {
  if (t >= THROW && t < SPL + .05) { const u = seg(t, THROW, SPL), A = shipPose(STORMX, THROW, S), p = shipW(A, [130 + 190 * 1.25, -476]); return byMid({ ...JON, cloak: null, dir: 1, rot: -Math.PI / 2 * .9 + 2.6 * u, armF: [2.3 + .4 * Math.sin(t * 14), .3], armB: [-1.5 + .4 * Math.sin(t * 13), -.4], mouth: .8 }, lerp(p[0], FALLX, u), lerp(p[1], SL + 60, u * u * 1.15 - .15 * u) - 120 * Math.sin(Math.PI * u)); }
  return null;
}
const SJ = t => [FALLX + 40 * Math.sin(t * .9), lerp(SL + 260, 2350, eo2(seg(t, SINK0 - .2, SNAP - .3)) * .7 + .3 * seg(t, SINK0, SNAP))];
function sinking(t) { const p = SJ(t); return { ...byMid({ ...JON, cloak: null, dir: 1, rot: .35 + .22 * Math.sin(t * 1.5), armF: [2.5 + .3 * Math.sin(t * 2.6), -.3], armB: [-2.0 + .3 * Math.sin(t * 2.2), .4], mouth: .4, step: .5 * Math.sin(t * 3) }, p[0], p[1]), bub: true, mx: p[0], my: p[1] }; }
function belly(t, mode) {   // Jonah inside, in the fish's own space
  const F = { ...JON, cloak: null, x: BELLY[0], y: BELLY[1], dir: 1, s: 1.02, kneel: 1, bob: 2 * Math.sin(t * 1.6) };
  const pr = mode === 'up' ? T(PRAY, PRAY + .8, t) : 0;
  F.armF = [lerp(.5, 2.45, pr), lerp(2.0, -.2, pr)]; F.armB = [lerp(.62, 2.1, pr), lerp(1.9, -.15, pr)]; F.tilt = lerp(.16, -.24, pr);
  if (mode === 'hook') { F.armF = [1.9, .5]; F.armB = [.5, .6]; F.tilt = -.2; F.mouth = .15; }
  if (mode !== 'hook' && t < PRAY) F.sleep = true;
  if (mode === 'up' && t < L(9).e) F.mouth = pr > .5 ? .15 + .35 * Math.abs(Math.sin(t * 7)) : 0;
  return F;
}
function fishAt(t) {
  if (t < TURN && t < L(1).s - .3) return { x: lerp(5250, 5330, seg(t, 0, 6)), y: 2720 + 14 * Math.sin(t * .9), dir: 1, rot: .025 * Math.sin(t * .8), cut: 1, inside: g => drawFig(g, belly(t, 'hook')) };
  if (t > ABYSS - .1 && t < LIFT) return { x: lerp(4650, 5250, seg(t, ABYSS, LIFT)), y: 3080, dir: 1, rot: -.04, cut: 0, wagv: 3 };
  if (t >= SINK0 && t < DAYS) {
    if (t < EYE) return null; if (t < RISE) return { x: 4350, y: 3150, dir: 1, rot: -.12, cut: 0, lid: 1 - T(EYE + .15, EYE + .45, t) };
    const u = seg(t, RISE, SNAP), k = Math.pow(u, 1.7), e = [5190, 2780], s = [4150, 3330], op = T(RISE + .35, SNAP - .35, t) * (1 - ei(seg(t, SNAP - .07, SNAP + .09))), a = eo2(seg(t, SNAP, SNAP + .9));
    const F = { x: lerp(s[0], e[0], k) + 120 * a, y: lerp(s[1], e[1], k) - 90 * a, dir: 1, rot: lerp(-.35, -.6, k) + .35 * a, open: op, cut: 0, wagv: 5 };
    if (t < SNAP + .04) F.eat = g => { const f = sinking(t); trail(g, f.mx, f.my, t); drawFig(g, f); };
    return F; }
  if (t >= DAYS && t < DAYE) return { x: lerp(4700, 5900, seg(t, DAYS, DAYE)), y: 2420 + 40 * Math.sin(t * 2), dir: 1, rot: .04 * Math.sin(t * 2.2), cut: 1, wagv: 4, inside: g => drawFig(g, belly(t, 'fold')) };
  if (t >= DAYE && t < SPEAK) { const m = t < PRAY - .3 ? 'fold' : 'up'; return { x: 5050, y: 2720 + 14 * Math.sin(t * .9), dir: 1, rot: .025 * Math.sin(t * .8), cut: 1, inside: g => drawFig(g, belly(t, m)) }; }
  if (t >= SPEAK && t < RACE) return { x: 5200, y: 2700, dir: -1, rot: .02 * Math.sin(t), cut: 0, lid: t < SPEAK + .75 ? 1 - T(SPEAK + .5, SPEAK + .75, t) : 0 };
  if (t >= RACE && t < GETUP) { const u = eio(seg(t, RACE, JUMP)), dn = T(LAND - .3, GETUP, t), op = T(JUMP - .35, JUMP + .02, t) * (1 - T(JUMP + .7, JUMP + 1.2, t));
    return { x: lerp(5900, 4440, u) + 500 * dn, y: lerp(2850, 1822, u) + 700 * dn - 70 * Math.sin(Math.PI * seg(t, JUMP - .2, JUMP + .9)), dir: -1, rot: lerp(.12, .45, u) - .2 * dn, open: op, cut: 0, wagv: 7 }; }
  if (t > WIDE - .05) return { x: 5350, y: 2880, dir: -1, rot: .02 * Math.sin(t), cut: 1, inside: g => drawFig(g, { ...belly(t, 'up'), armF: [2.45, -.2], armB: [2.1, -.15], tilt: -.24, mouth: 0 }) };
  return null;
}
function flung(t) { if (t < JUMP + .08 || t >= LAND) return null; const u = seg(t, JUMP + .08, LAND), p = [lerp(3440, 2690, u), lerp(1420, 1472, u) - 420 * Math.sin(Math.PI * Math.pow(u, .85))]; return { ...byMid({ ...JON, cloak: null, dir: -1, rot: .6 - (Math.PI * 1.5 + .0) * 0 - 2.17 * u, armF: [2.3 + .4 * Math.sin(t * 13), .3], armB: [-1.6, -.3], mouth: .7 }, p[0], p[1]), mx: p[0], my: p[1] }; }

// ---------------------------------------------------------------- the shot table: [start, camera(u, t, C)] ; u runs 0..1 inside the shot
const RIBK = i => PRAY + .5 + Math.abs(ribX(i) - BELLY[0]) / 620 * 1.7;
const SH = [
  // L1 (hook): the great fish in the deep, a man inside it
  [0, (u) => ({ x: lerp(5290, 5250, u), y: 2760, z: lz(.62, .92, eio(u)), vz: lz(.6, .95, eio(u)) })],
  [1.75, (u, t, C) => { const p = fishW(C.fish, [BELLY[0], 40]); return { x: p[0] + 40, y: p[1] + 40, z: lz(1.9, 2.15, u) }; }],
  [B(0, 1) - .35, (u, t, C) => ({ x: lerp(2080, 2330, u), y: 1400, z: 1.35, vz: 1.8, vx: C.fx, tag: 'flee' })],
  [B(0, 1) + 1.05, (u, t, C) => ({ x: lerp(2500, 2600, u), y: 1390, z: lz(.95, 1.02, u), vz: 1.35, vx: C.fx + 60, tag: 'flee' })],
  // L2: the word of God; Nineveh; he turns the other way; Joppa; the fare; the ship
  [L(1).s - .45, (u) => ({ x: CALL.x + 20, y: lerp(930, 1130, eio(u)), z: lz(.92, 1.02, u), vy: lerp(1000, 1130, u) })],
  [B(1, 1) - .15, (u) => ({ x: lerp(900, 800, u), y: 930, z: lz(.66, .74, u), vx: lerp(1080, 800, u), vz: .86, vy: 900 })],
  [TURN, () => ({ x: CALL.x + 10, y: 1350, z: 2.5 })],
  [RUN0, (u, t, C) => ({ x: C.jl.x + 90, y: 1370, z: 1.3, vz: 1.75 })],
  [PAY, (u) => ({ x: 3040, y: 1335, z: lz(2.2, 2.45, u) })],
  [BOARD, (u) => ({ x: lerp(3640, 3700, u), y: 1130, z: lz(.82, .78, u), vz: .95, vx: 3660 })],
  [SAIL, (u, t, C) => { const p = shipW(C.ships[0], [-330, -330]); return { x: p[0] + 70, y: p[1] + 40, z: lz(1.75, 1.6, u) }; }],
  [FAR, (u, t, C) => ({ x: C.ships[0].x + 260, y: 1150, z: lz(.5, .46, u), vz: .62 })],
  // L3: the great wind; the ship about to break
  [STORM0, (u) => ({ x: lerp(5500, 5250, u), y: lerp(760, 960, eio(u)), z: lz(.6, .64, u) })],
  [HIT, (u, t, C) => ({ x: STORMX + 60, y: 1180, z: lz(.72, .8, u), r: .02 * Math.sin(t * 2), vz: .82 })],
  [BOW, (u, t, C) => { const p = shipW(C.ships[0], [520, -330]); return { x: p[0] - 20, y: lerp(p[1], 1280, .5), z: lz(1.4, 1.55, u), r: -.03 * Math.sin(t * 2.4) }; }],
  [MASTB, (u, t, C) => { const p = shipW(C.ships[0], [20, -690]); return { x: p[0], y: p[1] + 40, z: lz(1.15, 1.05, u), r: .03 * Math.sin(t * 2.2) }; }],
  // L4: they cry out; the cargo goes over; he sleeps
  [L(3).s - .2, (u, t, C) => { const p = shipW(C.ships[0], [0, -360]); return { x: p[0], y: p[1] + 30, z: lz(1.25, 1.38, u), vz: 1.5, r: .02 * Math.sin(t * 2.4) }; }],
  [L(3).s + 1.55, (u, t, C) => { const p = shipW(C.ships[0], [-200, -390]); return { x: p[0] + 10, y: p[1] + 50, z: lz(2.3, 2.5, u), r: .02 * Math.sin(t * 2.4) }; }],
  [CARGO, (u, t, C) => { const p = shipW(C.ships[0], [330, -380]); return { x: p[0] + 50, y: p[1] + 50, z: 1.45, r: .02 * Math.sin(t * 2.4) }; }],
  [CARGO + 1.0, (u, t, C) => { const j = C.jars.find(q => q.main) || { x: 6080, y: SL - 10 }; return { x: j.x, y: Math.min(j.y, SL) - 30, z: lz(1.3, 1.45, u) }; }],
  [SLEEP, (u, t, C) => { const p = shipW(C.ships[0], [-130, -140]); return { x: p[0], y: p[1] + 25, z: lz(2.0, 2.3, u), r: .02 * Math.sin(t * 1.9), vz: 2.7 }; }],
  [SLEEP + 1.45, (u, t, C) => { const p = shipW(C.ships[0], [-160, -130]); return { x: p[0], y: p[1] + 14, z: lz(3.7, 4.1, u), r: .02 * Math.sin(t * 1.9) }; }],
  // L5: the lots; the stone of gold; "cast me into the sea"
  [LOTS, (u, t, C) => { const p = shipW(C.ships[0], C.lots.bowl); return { x: p[0] - 10, y: p[1] + 14, z: lz(2.9, 3.3, u), r: .015 * Math.sin(t * 2.2) }; }],
  [LEAP - .05, (u, t, C) => { const f = eio(seg(t, LEAP, CAUGHT)), q = [lerp(C.lots.bowl[0], C.lots.hand[0], f), lerp(C.lots.bowl[1], C.lots.hand[1], f) - 50 * Math.sin(Math.PI * f)], p = shipW(C.ships[0], q); return { x: p[0], y: p[1] + 16, z: lz(2.4, 3.3, f), r: .015 * Math.sin(t * 2.2) }; }],
  [CAUGHT + .12, (u, t, C) => { const p = shipW(C.ships[0], [0, -390]); return { x: p[0], y: p[1] + 60, z: lz(1.5, 1.4, u), r: .015 * Math.sin(t * 2.2) }; }],
  [SAYS, (u, t, C) => { const p = shipW(C.ships[0], [320, -420]); return { x: p[0], y: p[1] + 46, z: lz(2.6, 2.8, u), r: .015 * Math.sin(t * 2.2) }; }],
  [SAYS + 1.45, (u, t) => ({ x: STORMX + 260, y: 1230, z: lz(.82, .88, u), r: .015 * Math.sin(t * 2) })],
  [ABYSS, (u) => ({ x: 5380, y: lerp(1500, 2650, eio(u)), z: lz(.62, .5, u), vz: .72 })],
  // L6: they lift him and cast him into the sea
  [LIFT, (u, t, C) => { const p = shipW(C.ships[0], [190, -380]); return { x: p[0] + 30, y: p[1] + 40, z: lz(1.5, 1.35, u), r: .015 * Math.sin(t * 2) }; }],
  [THROW, (u, t, C) => { const a = C.air || { mx: FALLX, my: SL }; const v = seg(t, THROW, SPL); return { x: lerp(5640, FALLX - 20, v), y: lerp(1130, SL - 130, v * v), z: 1.25 }; }],
  [SPL + .35, (u) => ({ x: lerp(5600, 5560, u), y: 1180, z: lz(.66, .6, u), vz: .74 })],
  // L7: the sea ceased from its raging: the calm spreads in a ring from where he fell
  [CALM - .25, (u) => ({ x: lerp(5500, 5380, u), y: 1230, z: lz(.56, .44, eio(u)), vz: lz(.7, .56, u) })],
  [KNEEL, (u, t, C) => { const p = shipW(C.ships[0], [-10, -390]); return { x: p[0], y: p[1] + 50, z: lz(1.3, 1.42, u), vz: 1.5 }; }],
  // L8: he sinks; an eye opens in the deep; the great fish
  [SINK0, (u, t) => { const p = SJ(t); return { x: p[0] - 20, y: p[1] + 30, z: lz(1.45, 1.25, u), vz: lz(2.1, 1.8, u) }; }],
  [EYE, (u, t, C) => { const p = fishW(C.fish, [850, -225]); return { x: p[0] + 60, y: p[1] + 30, z: lz(1.9, 2.2, u) }; }],
  [RISE, (u, t) => { const p = SJ(t), k = eio(seg(t, RISE, SNAP + .1)); return { x: lerp(5150, 5450, k), y: lerp(2650, 2560, k), z: lz(.46, .62, k), vx: lerp(5300, 5560, k), vz: lz(.5, .78, k) }; }],
  [DAYS, (u) => ({ x: lerp(5200, 5500, u), y: 1640, z: .37, vz: .5, vx: lerp(4900, 5700, u), vy: 1700 })],
  // L9: from the belly of the fish
  [DAYE, (u, t, C) => { const p = fishW(C.fish, [-110, 10]); return { x: p[0] + 20, y: p[1] + 50, z: lz(1.15, 1.3, u), vz: 1.5 }; }],
  [HANDS, (u, t, C) => { const p = fishW(C.fish, [BELLY[0] + 22, BELLY[1] - 150]); return { x: p[0], y: p[1] + 18, z: lz(3.3, 3.7, u) }; }],
  [PRAY, (u, t, C) => { const p = fishW(C.fish, [-100, 0]); return { x: p[0], y: p[1] + 50, z: lz(1.75, .96, eio(u)), vz: lz(1.9, 1.15, eio(u)) }; }],
  // L10: the weeds about his head; the ray comes down; salvation is of the Lord
  [WEED, (u) => ({ x: 6000, y: lerp(2780, 2860, u), z: lz(1.2, 1.3, u), tag: 'weed' })],
  [WEED + 1.35, (u, t) => ({ x: 6012, y: 2790, z: lz(3.0, 3.4, u), tag: 'weed' })],
  [RAY, (u) => { const k = eio(u); return { x: lerp(4960, 5010, k), y: lerp(640, 2700, k), z: lz(.78, .66, k), vz: lz(.84, .66, k) }; }],
  [SALV, (u, t, C) => { const p = fishW(C.fish, [-90, -10]); return { x: p[0], y: p[1] + 40, z: lz(1.5, .52, eio(u)), vz: lz(1.7, .56, eio(u)) }; }],
  [QUIET, (u) => ({ x: 5050, y: lerp(2250, 2150, u), z: lz(.4, .38, u), vz: .5 })],
  // L11: the Lord spoke to the fish; dry land
  [SPEAK, (u, t, C) => { const p = fishW(C.fish, [830, -180]); return { x: p[0] + 60, y: p[1] - 60, z: lz(.92, 1.1, u) }; }],
  [RACE, (u, t, C) => ({ x: C.fish.x - 480, y: C.fish.y - 60, z: .56, vz: .66 })],
  [JUMP - .12, (u, t) => ({ x: lerp(3420, 3080, eio(seg(u, .25, .9))), y: lerp(1330, 1290, u), z: lz(.74, .84, u), vx: lerp(3420, 2950, eio(seg(u, .2, .85))), vz: .84 })],
  [SAND, (u) => ({ x: 2660, y: 1400, z: lz(1.5, 1.7, u), vz: lz(1.8, 2.0, u) })],
  // L12: he rose and went to Nineveh; the whole painting; the holy card
  [GETUP, (u) => ({ x: 2610, y: 1370, z: lz(1.9, 1.75, u), vz: 2.2 })],
  [WALK, (u, t, C) => ({ x: C.jl.x - 110, y: 1330, z: 1.35, vz: 1.8, vx: C.jl.x - 60 })],
  [GATE, (u) => ({ x: lerp(1430, 1400, u), y: 1080, z: lz(1.02, 1.12, u), vz: 1.35 })],
  [WIDE, (u, t) => ({ card: 1 })],
];
function shotIdx(t) { let i = 0; while (i < SH.length - 1 && t >= SH[i + 1][0]) i++; return i; }
function shot(t) {
  const si = shotIdx(t), t0 = SH[si][0], t1 = si < SH.length - 1 ? SH[si + 1][0] : EP.dur, u = seg(t, t0, t1), S = seaState(t);
  const C = { ships: shipsAt(t, S), jars: jarsAt(t, S), jl: jonahLand(t), fish: fishAt(t), air: airAt(t, S), lots: null, fx: t < B(0, 1) + 1.05 ? 1980 + (t - B(0, 1) + .35) * 330 + 60 : 2480 + (t - B(0, 1) - 1.05) * 330 + 60 }; C.lots = t >= LOTS && t < SAYS + 1 ? lotsCrew(t) : null;
  let c = SH[si][1](u, t, C); const lights = [], pools = [], tag = c.tag;
  const stormK = T(STORM0 - .2, STORM0 + 1.5, t) * (1 - T(CALM, CALM + 1.4, t)) * (t < SINK0 ? 1 : 0);
  const bolt = t < CALM ? BOLTS.find(([b]) => t > b && t < b + .3) : null;
  const cyc = t >= DAYS && t < DAYE ? (t - DAYS) / (DAYE - DAYS) * 3 : -1, day = cyc >= 0 ? cyc % 1 : 0;
  let night = 0;
  if (t < B(0, 1) - .35) night = .42; else if (t < STORM0) night = t > FAR ? .14 : 0; else if (t < SINK0) night = Math.max(.5 * stormK, .16 * T(CALM, CALM + 1, t)); else if (t < DAYS) night = lerp(.3, .46, T(SINK0, RISE, t));
  else if (t < DAYE) night = day < .5 ? .1 : .46; else if (t < WEED) night = lerp(.5, .12, T(PRAY + .5, PRAY + 2.6, t)); else if (t < RAY) night = .36; else if (t < SALV) night = lerp(.36, .14, u); else if (t < SPEAK) night = lerp(.08, .2, T(QUIET - .2, QUIET + .6, t)); else if (t < GETUP) night = .1;
  const st = { t, dim: lerp(.4, .72, clamp(night / .5)), sea: S, storm: stormK, rain: (t > SLEEP && t < LOTS ? 0 : 1) * T(STORM0 + 1.2, HIT + .5, t) * (1 - T(CALM, CALM + .8, t)) * (t < SINK0 ? 1 : 0), ships: C.ships, figs: [], sink: [], splash: [], fish: C.fish,
    bolt: bolt ? { x: bolt[1], y1: SL, seed: Math.round(bolt[0] * 10) } : null, town: !(t >= SPEAK && t < WIDE), gate: t > L(11).s ? T(GATE, GATE + 1.3, t) : .0, jar: [] };
  const amb = lerp(.36, .13, clamp(night / .5));
  // Jonah on land, and the master of the ship on the pier
  if (tag === 'flee') { const x = t < B(0, 1) + 1.05 ? 1980 + (t - B(0, 1) + .35) * 330 : 2480 + (t - B(0, 1) - 1.05) * 330; st.figs.push(walk({ ...JON, x, y: gy(x) + 8, dir: 1, tilt: 0, armF: [.9 * Math.sin(x / 30), .9], armB: [-.9 * Math.sin(x / 30), .7], rot: .1, frown: true }, x, 30)); st.ships = [shipPose(DOCK, t, S, { sail: .15, crew: [sail(1, { x: 60 }), sail(3, { x: 280 })] })]; st.fish = null; }
  else if (C.jl) st.figs.push(C.jl);
  if (t >= PAY && t < SAIL) { st.plank = 1; st.figs.push({ ...WD.sailors[0], x: t < BOARD ? 3092 : 3010, y: PIER.y + 1, dir: -1, armF: [1.2, .15], armB: [-.1, .3], after: t < BOARD ? (g, r) => { for (let k = 0; k < 4; k++) { const v = clamp((t - PAY) * 1.6 - k * .22), x = lerp(3072, 3018, 1 - v) + k * 3, y = r.handF[1] - 12 - 34 * Math.sin(Math.PI * v) + (v >= 1 ? -k * 5 : 0), p = P2(q => q.ellipse(x, y, 8, v >= 1 ? 4 : 8, 0, 0, TAU)); if (v > 0) leaf(g, p, [x - 8, y - 8, 16, 16], { lw: 1.4, rimW: 1.5, scale: .2, dim: .1 }); } gpush(3050, r.handF[1] - 20, 50, 1); } : null }); if (t < BOARD) lights.push({ type: 'r', x: 3050, y: 1300, r: 260, a: .9 }); }
  if (t >= PAY && t < SAIL) C.plank = 1;
  // the arc of heaven
  if (t >= L(1).s - .5 && t < TURN) { st.heaven = { x: CALL.x + 10, y: 560, k: T(L(1).s - .45, L(1).s + .9, t), len: 760, ang: Math.PI / 2, n: 5, spread: .09 }; lights.push({ type: 'r', x: CALL.x, y: 700, r: 1000, a: .95 * st.heaven.k }); if (t > B(1, 1) - .2) { lights.push({ type: 'b', x: lerp(1700, 100, u), y: 900, nx: .95, ny: .3, w: 300, a: 1.2 }); } }
  if (t >= STORM0 && t < HIT) { st.heaven = { x: 5000, y: 330, k: T(STORM0 - .5, STORM0 + .5, t) * 1, len: 1000, ang: Math.PI / 2 - .2, n: 5, spread: .16 }; lights.push({ type: 'r', x: 5050, y: 420, r: 900, a: .9 }); }
  if (t >= RAY - .05 && t < QUIET) { st.heaven = { x: 5010, y: 360, k: T(RAY + .1, RAY + 2.1, t), len: 1960, ang: Math.PI / 2, n: 5, spread: .05, rw: .009, front: true }; lights.push({ type: 'b', x: 5010, y: lerp(300, 2700, T(RAY + .2, RAY + 2.2, t)), nx: 0, ny: 1, w: 420, a: 1.15 }, { type: 'r', x: 5010, y: 420, r: 900, a: .8 }); if (t > SALV) lights.push({ type: 'r', x: 5010, y: 2000, r: 1500, a: .7 }); }
  if (t >= SPEAK && t < RACE) { const p = fishW(C.fish, [760, -330]); st.heaven = { x: p[0], y: 360, k: T(SPEAK - .3, SPEAK + .55, t) * .999, len: p[1] - 360 + 30, ang: Math.PI / 2, n: 3, spread: .035, rw: .008, front: true }; const th = seg(t, SPEAK + .4, SPEAK + 1.5); lights.push({ type: 'r', x: p[0], y: p[1] - 300, r: 900, a: .9 }); if (th > 0 && th < 1) lights.push({ type: 'o', x: p[0], y: p[1], rad: 900 * eo(th), w: 90, a: 1.3 * (1 - th) }); }
  // the storm: lightning; the lamp in the hold
  if (bolt) lights.push({ type: 'r', x: bolt[1], y: 900, r: 1900, a: 1.25 });
  if (C.ships.length && t >= STORM0 && t < SINK0) { const p = shipW(C.ships[0], [-60, -158]); lights.push({ type: 'r', x: p[0], y: p[1], r: 380, a: .8 }); pools.push([p[0], p[1], t > SLEEP && t < LOTS ? 300 : 210, .3]); }
  if (C.lots) { const p = shipW(C.ships[0], C.lots.flying ? C.lots.stone : (t < LEAP ? C.lots.bowl : C.lots.hand)); lights.push({ type: 'r', x: p[0], y: p[1], r: 200, a: 1.3 }); if (C.lots.flying) { const q = C.lots.stone; C.ships[0].front = g => goldStone(g, q[0], q[1], 9); } }
  for (const j of C.jars) { if (j.splash !== undefined) st.splash.push({ x: j.x, y: SL, k: j.splash, s: .45 }); else st.jar.push(j); }
  if (C.air) st.air = [C.air];
  if (t >= SPL - .05 && t < SPL + 1.5) st.splash.push({ x: FALLX, y: seaY(FALLX, t, S) + 6, k: seg(t, SPL - .05, SPL + 1.4), s: 1 });
  // the calm
  if (S.calm) { const R = S.calm.R; lights.push({ type: 'o', x: FALLX, y: SL, rad: R, w: 260, a: 1.5 * (1 - .5 * u) }, { type: 'r', x: FALLX, y: SL, r: 600 + R, a: .5 }); }
  // the deep
  if (t >= SINK0 && t < EYE) { st.sink.push(sinking(t)); st.heavenRays = 1; }
  if (tag === 'weed') { const F = { ...byMid({ ...JON, cloak: null, dir: 1, rot: .18 + .14 * Math.sin(t * 1.3), armF: [2.3 + .2 * Math.sin(t * 2), .2], armB: [-1.6 + .2 * Math.sin(t * 1.8), .3], mouth: .3, step: .3 * Math.sin(t * 2) }, 6000, 2860), bub: true, mx: 6030, my: 2800 }; F.after = (g, r) => drawWrap(g, r.head, 1, T(WEED + .1, WEED + 2.2, t)); st.sink.push(F); st.fish = null; }
  if (t >= EYE && t < RISE) { const p = fishW(C.fish, [850, -225]); lights.push({ type: 'r', x: p[0], y: p[1], r: 420, a: 1.1 * T(EYE + .2, EYE + .6, t) }); }
  if (t >= RISE && t < DAYS) { const p = SJ(t), q = fishW(C.fish, [850, -285]); lights.push({ type: 'r', x: p[0], y: p[1], r: 1300, a: .8 }, { type: 'r', x: q[0], y: q[1], r: 400, a: .8 }); pools.push([p[0], p[1], 520, .12 * (1 - T(SNAP, SNAP + .2, t))]); }
  if (cyc >= 0) { const a = (day % .5) * 2, x = lerp(2900, 7700, a), y = 1250 - 800 * Math.sin(Math.PI * a); if (day < .5) { st.sun = { x, y }; lights.push({ type: 'r', x, y, r: 2600, a: .8 }); } else st.moon = { x, y }; const q = fishW(C.fish, [100, -200]); lights.push({ type: 'r', x: q[0], y: q[1], r: 1400, a: .45 }); }
  // the belly: ribs of gold light one after another as he prays
  if (st.fish && st.fish.cut > 0 && t < WIDE) {
    const f = st.fish, j = fishW(f, [BELLY[0] + 10, BELLY[1] - 150]);
    if (t < L(1).s) { lights.push({ type: 'r', x: j[0], y: j[1], r: 620, a: 1.0 }, { type: 'b', x: lerp(4100, 6900, seg(t, 0, 1.9)), y: 2700, nx: .95, ny: .3, w: 260, a: .9 }); pools.push([j[0], j[1], 520, .34]); }
    else { const all = T(PRAY + .5, PRAY + 2.6, t); lights.push({ type: 'r', x: j[0], y: j[1], r: lerp(360, 560, all), a: lerp(.6, .9, all) }); pools.push([j[0], j[1], lerp(360, 900, all), lerp(.22, .34, all)]);
      const rr = seg(t, PRAY + .4, PRAY + 2.7); if (rr > 0 && rr < 1) lights.push({ type: 'o', x: j[0], y: j[1], rad: 760 * rr, w: 60, a: 1.4 * (1 - rr * .6) });
      for (let i = 0; i < RIBS; i++) { const k = T(RIBK(i), RIBK(i) + .22, t); if (k > 0) { const p = fishW(f, [ribX(i) + 10, -40]); lights.push({ type: 'r', x: p[0], y: p[1] - 90, r: 190, a: .75 * k + .9 * k * (1 - T(RIBK(i) + .2, RIBK(i) + .9, t)) }); } } } }
  if (t >= QUIET && t < SPEAK) { st.heaven = null; lights.push({ type: 'r', x: 5050, y: 2500, r: 1500, a: .5 }); }
  // out of the sea
  if (t >= JUMP - .1 && t < GETUP) { st.splash.push({ x: 3390, y: SL + 4, k: seg(t, JUMP - .25, JUMP + 1.3), s: .7 }, { x: 4760, y: SL, k: seg(t, JUMP - .15, JUMP + 1.5), s: 1.1 }); st.foam = { x: 4150, w: 1250, k: 1 - T(LAND, SAND + .8, t) }; const f = flung(t); if (f) st.sink.push(f); lights.push({ type: 'r', x: 3900, y: 1600, r: 1500, a: .9 }); }
  if (t >= RACE && t < JUMP) { const q = fishW(C.fish, [300, -100]); lights.push({ type: 'r', x: q[0], y: q[1], r: 1500, a: .7 }); }
  if (t >= JUMP - .2) { st.sun = { x: 3300, y: 700 }; lights.push({ type: 'r', x: 3300, y: 700, r: 1400, a: .8 }); }
  if (t >= L(1).s - .5 && t < STORM0) { st.sun = { x: 3350, y: 560 }; if (t > TURN) lights.push({ type: 'r', x: 3350, y: 560, r: 1500, a: .75 }); }
  if (tag === 'flee') st.sun = { x: 3350, y: 560 };
  if (t >= FAR && t < STORM0) { st.sun = { x: 6500, y: 1150 }; lights.push({ type: 'r', x: 6500, y: 1150, r: 1500, a: .9 }); }
  if (t >= GATE) lights.push({ type: 'r', x: 1280, y: 1120, r: 520, a: .9 * T(GATE, GATE + .8, t) });
  const S_ = (cc, extra = {}) => { let q = { ...cc }; if (VERT) { if (cc.vx !== undefined) q.x = cc.vx; if (cc.vy !== undefined) q.y = cc.vy; if (cc.vz !== undefined) q.z = cc.vz; q.y = Math.max(q.y, -1100 + 960 / (q.z * ZV)); } q.r = q.r || 0; return { c: q, st, amb, lights, pools, night, ...extra }; };
  if (!c.card) return S_(c);
  // the whole painting: every moment of the story at once; then the holy card on Jonah before Nineveh
  const call = { ...JON, x: CALL.x, y: gy(CALL.x) + 8, dir: -1, armF: [2.0, .5], armB: [.6, .5], tilt: -.22 }, pf = eio(seg(t, H0, H0 + 1.1)), w = eio(seg(t, WIDE, H0)), N = C.jl;
  if (pf < .7) { st.figs.push(call); st.heaven = { x: CALL.x + 10, y: 560, k: 1, len: 760, ang: Math.PI / 2, n: 5, spread: .09 }; }
  const ca = VERT ? { x: lerp(5300, 2300, w), y: lerp(2250, 1500, w), z: lz(.52, .56, w) } : { x: lerp(3800, 3560, w), y: 1960, z: lz(.285, .272, w) };
  const cb = { x: N.x - 48, y: N.y - 150, z: lerp(1.75, 1.85, seg(t, H0 + 1.1, EP.dur)) };
  const cc = { x: lerp(ca.x, cb.x, pf), y: lerp(ca.y, cb.y, pf), z: lz(ca.z, cb.z, pf), r: 0 };
  if (t < H0 + .5) lights.push({ type: 'b', x: lerp(7600, -200, seg(t, WIDE, H0 + .4)), y: 1900, nx: .92, ny: .38, w: 620, a: 1.1 });
  if (t > H0 + 2.4) lights.push({ type: 'b', x: lerp(cc.x - 1500, cc.x + 1500, T(H0 + 2.4, EP.dur - .2, t)), y: cc.y, nx: .9, ny: -.44, w: 260, a: .8 * Math.sin(Math.PI * seg(t, H0 + 2.4, EP.dur - .2)) });
  return S_(cc, { overlay: pf > 0 ? g => drawQuatrefoil(g, lerp(4.3, .8, pf), .3, (o, m) => holyPlaques(o, t, H0 + 1.1, m)) : null });
}
function episodeEvents() {
  const ev = [], E = (t, type, o = {}) => ev.push({ t: +t.toFixed(3), type, ...o });
  E(0, 'deep'); E(B(0, 1) - .35, 'flee'); E(L(1).s - .4, 'god'); E(B(1, 1) - .1, 'city'); E(TURN + .38, 'turn'); for (let k = 0; k < 5; k++) E(RUN0 + k * .22, 'step'); E(RUN0, 'run'); for (let k = 0; k < 4; k++) E(PAY + .3 + k * .14, 'coin'); for (let k = 0; k < 5; k++) E(BOARD + k * .26, 'plank'); E(SAIL - .2, 'sail');
  E(STORM0, 'storm'); for (const [b] of BOLTS) E(b, 'thunder'); E(HIT, 'hit'); E(BOW + .1, 'wave'); E(MASTB + .1, 'tear'); E(L(3).s - .2, 'cry'); for (let k = 0; k < 3; k++) { E(CARGO + .3 + k * .75, 'throw'); E(CARGO + 1.75 + k * .75, 'plop'); }
  E(SLEEP, 'hold'); E(LOTS, 'shake'); E(LEAP, 'leap'); E(CAUGHT, 'caught'); E(SAYS, 'says'); E(ABYSS, 'abyss'); E(LIFT, 'lift'); E(THROW, 'cast'); E(SPL, 'splash'); E(CALM, 'calm'); E(KNEEL, 'kneel'); E(SINK0, 'sink'); E(EYE + .2, 'eye'); E(RISE, 'rise'); E(SNAP, 'snap'); for (let k = 0; k < 3; k++) { E(lerp(DAYS, DAYE, k / 3), 'sun'); E(lerp(DAYS, DAYE, k / 3 + 1 / 6), 'moon'); }
  E(DAYE, 'belly'); E(PRAY, 'pray'); for (let i = 0; i < RIBS; i++) E(RIBK(i), 'rib', { i }); E(WEED, 'weed'); E(RAY, 'ray'); E(SALV, 'salvation'); E(QUIET, 'quiet'); E(SPEAK, 'speak'); E(RACE, 'race'); E(JUMP, 'jump'); E(LAND, 'land'); E(GETUP, 'getup'); for (let k = 0; k < 9; k++) E(WALK + k * .3, 'step'); E(GATE, 'gate'); E(WIDE, 'wide'); E(H0, 'push_frame'); E(H0 + 1.65, 'write'); E(H0 + 2.2, 'gild'); E(H0 + 2.5, 'band');
  SH.forEach(s => s[0] > 0 && E(s[0], 'cut')); E(H0, 'cut');
  return ev;
}
