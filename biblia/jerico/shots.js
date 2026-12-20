'use strict';
// As muralhas de Jericó: the shots, locked to the voice. L(i) = line i+1, B(i, k) = start of its k-th subtitle.
// SH: [start, camera(u, t, C), scene(t, st, X, u, C)]; X = {lights, pools, night, amb}.
const L = i => TIMING[i];
const B = (i, k) => { const l = TIMING[i], n = l.sub.reduce((s, p) => s + p.length, 0); let t = l.s; for (let j = 0; j < k; j++) t += (l.e - l.s) * l.sub[j].length / n; return t; };
const EP = { title: 'JERICÓ', ref: 'Josué 6', dur: +(L(11).e + 6.4).toFixed(2) };
const T = (a, b, t) => ss(seg(t, a, b)), lz = (a, b, u) => Math.exp(lerp(Math.log(a), Math.log(b), u)), wob = (t, f, p = 0) => Math.sin(t * f + p), mix2 = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k)];

// ---------------------------------------------------------------- key times
const SHOUT0 = B(0, 1) - .12, HOOK = B(0, 2) - .1;
const SHUT = L(1).s - .6, WATCH = L(1).s + 1.7, BARRED = B(1, 1) - .15, WINDOW = BARRED + 1.55;
const ALONE = L(2).s - .55, HEAV = L(2).s + .3, HAND = B(2, 1) + .1;
const PLAN1 = L(3).s - .25, ARMED = PLAN1 + 2.2, SEVEN = B(3, 1) - .1, HORN = SEVEN + 1.4, ARKS = B(3, 2) - .15, CHERUB = ARKS + .85;
const PLAN2 = L(4).s - .3, TALL = PLAN2 + 2.9;
const ORDER = L(5).s - .45, HUSH = B(5, 1) - .5, MOUTH = B(5, 1) + .62, UNTIL = B(5, 2) - .15;
const FEET = L(5).e + .2, LAP1 = L(6).s - .1, WATCH2 = LAP1 + 1.3, CAMP = WATCH2 + .95, DAYS = B(6, 1) + .4, DAYSEND = L(6).e + .55;
const BRICKS = DAYSEND, DAWN = L(7).s - .7, RISE = DAWN + 1.95, LAPS = B(7, 1) - .25, RUN = LAPS + 2.0, READY = L(7).e + .25;
const BLOW = L(8).s - .25, MACRO = BLOW + 1.75, JSAYS = B(8, 1) - .25, SHOUTW = B(8, 1) + 1.15, CITY = B(8, 2) - .1, BREATH = L(8).e + .1;
const CRY = L(9).s - .15, FACES = CRY + 1.0, RINGS = CRY + 1.85, CRACK = B(9, 1) - .2, FALL = L(9).e - .35, GATEF = FALL + 1.15, FALL2 = GATEF + .85, SETTLE = FALL2 + 1.1;
const CORD = L(10).s - .5, RAHABW = CORD + 1.9, FLAX = B(10, 1) - .1, LED = L(10).e - .25;
const WITH = L(11).s - .35, CLOSE = WITH + 1.25, FAME = B(11, 1) + .25, WHOLE = L(11).e - .3, H0 = L(11).e + 1.35;

// ---------------------------------------------------------------- light of the hour
const sunAt = (st, X, x, y, a = .95) => { st.sun = { x, y }; X.lights.push({ type: 'r', x, y, r: 2300, a }); X.pools.push([x, y, 1300, .2]); };
const day = (st, X, x = 2900, y = 620) => { X.night = .04; X.amb = .32; st.dim = .34; sunAt(st, X, x, y); };
const dusk = (st, X, k = 1) => { X.night = .42 * k; X.amb = .2; st.dim = .55; };
const moonlit = (st, X, x = 1400, y = 420) => { X.night = .44; X.amb = .17; st.dim = .6; st.moon = { x, y }; X.lights.push({ type: 'r', x, y, r: 1600, a: .55 }); };
const follow = (X, x, y, r = 620, a = .95, p = .12) => { X.lights.push({ type: 'r', x, y, r, a }); X.pools.push([x, y, r * .7, p]); };
const ring = (X, x, y, t, t0, d, R, a = 1.4, w = 90) => { const u = seg(t, t0, t0 + d); if (u > 0 && u < 1) X.lights.push({ type: 'o', x, y, rad: R * eo(u), w, a: a * (1 - u) }); };

// ---------------------------------------------------------------- people
const PX = h => ({ jos: h, sol: h - 400, pri: h - 1306, ark: h - 2190 });
const arkX = head => head - 2190;
function marchScene(st, X, head, o = {}) { st.figs = march(head, o); const ax = head - (o.dir || 1) * 2190; follow(X, ax, GY - 220, 700, o.al ?? .5, .14);
  if ((o.blow ?? 1) > .5 && o.sound !== false) st.sound = [1, 3, 5].map(i => [head - 850 - i * 152 + 108, GY + 4 + 23 - 258, -.45, st.t * .9 + i * .3, { r0: 24, r1: 190, w: 7, sp: .42, n: 3, gap: 22 }]); }
const WOMAN = { long: true, longhair: true, beard: null, hem: -16 };
function campFolk(t, mode) {   // men, women and children before the tents
  const out = []; for (let i = 0; i < 15; i++) { const kid = i % 5 === 3, wm = i % 3 === 1 && !kid, x = 1560 - (i % 8) * 128 - (i > 7 ? 60 : 0), F = { x, y: GY + (i > 7 ? 2 : 62), dir: 1, s: kid ? .64 : 1 + .06 * h2(i, 9), tun: COLS[[0, 3, 4, 1, 2, 5, 3, 1, 4, 0, 2, 3, 1, 5, 0][i]], hair: HAIR[kid ? i % 3 : (i * 3) % 5], beard: !kid && !wm ? HAIR[(i * 3) % 5] : null, armF: [.3, .5], armB: [-.15, .4], ...(wm ? WOMAN : {}), bob: wob(t, 1.4, i) * 1.5 };
    if (mode === 'hush') { const k = T(HUSH + .1 + h2(i, 2) * .7, HUSH + .6 + h2(i, 2) * .7, t); if (i % 2 === 0 || kid) { const p = lik(17, -190); F.armF = mix2([.3, .5], p, k); } } else if (i % 4 === 1) F.armF = [1.0, 1.1];
    out.push(F); } return out;
}
function crowd(t, mode) {
  return WD.crowd.map(c => { const F = soldier(c.i, { x: c.x, y: c.y, dir: c.dir, s: c.s, tun: c.tun, hair: c.hair, beard: c.beard, shield: c.sh ? [VERDI, VERDI_D] : null, spear: c.sp ? 'back' : null }), k = mode === 'shout' ? 1 : 0;
    if (mode === 'ready') { F.bob = wob(t, 1.6, c.ph); F.armF = [.4, .6]; }
    if (k) { F.armF = [2.55 + .16 * wob(t, 9, c.ph), .12]; F.armB = c.sp ? [2.4 + .1 * wob(t, 8, c.ph), .1] : [2.2 + .2 * wob(t, 8, c.ph + 1), .3]; if (c.sh) F.shield = null; F.mouth = .75 + .25 * Math.abs(wob(t, 10, c.ph)); F.tilt = -.16; F.bob = -10 * Math.abs(wob(t, 6, c.ph)); F.brow = 'angry'; }
    if (mode === 'awe') { F.armF = [1.5 + .1 * wob(t, 2, c.ph), .8]; F.armB = [.3, .5]; F.wide = c.i % 2 === 0; F.mouth = .15; }
    return F; });
}
const RAHF = { tun: [ROSE, ROSE_D, '#f4c4b6'], cloak: [VERDI, VERDI_D], long: true, longhair: true, hem: -16, hair: '#3a2416', s: 1 };
function rahabFolk(t, o = {}) { const y = RAH.wy1 + 100; return [{ ...RAHF, tun: COLS[2], hair: '#b9b4aa', x: RAH.wx0 + 30, y: y + 6, dir: 1, s: .86 }, { ...RAHF, longhair: false, tun: COLS[0], cloak: null, hair: '#a9a39a', beard: '#a9a39a', x: RAH.wx1 - 24, y: y - 2, dir: -1, s: .9 }, { ...RAHF, x: RAH.wx0 + 88, y: y + 8 + 2 * wob(t, 1.2), dir: -1, s: .98, armF: [1.0, 1.2], armB: [.4, .8], tilt: -.04, ...o }]; }
const joshua = (x, y, o = {}) => ({ ...JOS, x, y, dir: 1, armF: [.35, .4], armB: [-.15, .3], ...o });

// ---------------------------------------------------------------- the map
function planScene(st, X, rings, march_) {   // rings: [[i, p]], march_: {i, p}
  st.plan = true; st.rings = rings.map(([i, p]) => ({ i, p })); st.pfigs = []; X.night = .2; X.amb = .24; st.dim = .48; X.pools = []; X.lights = [];
  if (march_) { const r = ringR(march_.i), a = PA0 + TAU * march_.p, aa = a - 2190 * .62 * .92 / r; st.pfigs = planMarch(a, r); X.lights.push({ type: 'r', x: Math.cos(aa) * (r + 120), y: Math.sin(aa) * (r + 120), r: 820, a: 1.1 }, { type: 'r', x: Math.cos(a) * r, y: Math.sin(a) * r, r: 520, a: .9 }); }
}
// ---------------------------------------------------------------- the shot table
const PLN = (u, z0, z1, o = {}) => ({ x: 0, y: 100, z: lz(z0, z1, u) * .93, vz: lz(z0, z1, u) * 1.42, vy: 120, ...o });
const FALLCAM = (z0, z1, x = GX) => (u, t) => ({ x: x + 9 * wob(t, 57) * Math.exp(-u * 2.4), y: 1800 + 8 * wob(t, 49) * Math.exp(-u * 2.4), z: lz(z0, z1, u), vx: GX, vy: 1800, vz: lz(z0, z1, u) * 1.32 });
const SH = [
  // 1 (hook): thirteen rings of gold around a city; a shout; the wall
  [0, (u, t) => { const e = eio(seg(t, 0, SHOUT0 - .2)), a = PA0 + TAU * (.52 + t * .012) - .84, r = ringR(12) + 60; return { x: lerp(Math.cos(a) * r, 0, e), y: lerp(Math.sin(a) * r, 100, e), z: lz(1.7, .345, e), r: lerp(-(a + Math.PI / 2 - TAU) * .75, 0, e), vz: lz(1.9, .54, e) }; },
    (t, st, X) => { planScene(st, X, Array.from({ length: 12 }, (_, i) => [i, 1]).concat([[12, .52 + t * .012]]), { i: 12, p: .52 + t * .012 }); X.lights.push({ type: 'o', x: 0, y: 0, rad: lerp(700, 1500, seg(t, 1.2, SHOUT0 + .4)), w: 110, a: 1.1 * T(1.0, 1.6, t) }); }],
  [SHOUT0, (u, t) => ({ x: lerp(2905, 2925, u), y: 2080, z: lz(1.5, 1.72, u), vz: 1.9, r: .006 * wob(t, 40) }), (t, st, X) => { day(st, X, 2500, 700); st.figs = crowd(t, 'shout'); st.soundF = [[2560, 2070, -.15, (t - SHOUT0) * 1.2, { r0: 120, r1: 900, w: 10, sp: .26, n: 3, gap: 46 }]]; }],
  [HOOK, FALLCAM(.56, .5), (t, st, X) => { day(st, X, 2500, 560); st.fall = { T0: HOOK + .12, shake: 1 }; st.crack = t < HOOK + .12 ? 1 : 0; st.figs = crowd(t, 'shout'); ring(X, 3000, 2000, t, HOOK, 1.4, 3200, 1.4, 220); }],
  // 2: the city shut up
  [SHUT, (u) => ({ x: lerp(4560, 4640, u), y: 1760, z: lz(.5, .53, u), vx: GX, vz: .72 }), (t, st, X) => { day(st, X, 2860, 700); }],
  [WATCH, (u) => ({ x: lerp(4400, 4350, u), y: 1110, z: lz(1.25, 1.4, u), vz: 1.55 }), (t, st, X) => { day(st, X, 2860, 700); st.look = -1; }],
  [BARRED, (u) => ({ x: GX, y: 1930, z: lz(1.35, 1.65, eio(u)), vz: lz(1.7, 2.0, u) }), (t, st, X) => { day(st, X, 3400, 900); follow(X, GX, 1900, 500, .8, .06); }],
  [WINDOW, (u) => ({ x: 5596, y: lerp(1290, 1250, u), z: lz(1.5, 1.7, u), vz: 1.9 }), (t, st, X) => { day(st, X, 5000, 800); st.window = [{ ...RAHF, x: RAH.wx0 + 84, y: RAH.wy1 + 108, dir: -1, s: .98, armF: [.9, 1.3], armB: [.4, .9] }]; }],
  // 3: the word
  [ALONE, (u) => ({ x: lerp(2500, 2520, u), y: 2070, z: lz(1.5, 1.62, u), vz: 1.8 }), (t, st, X) => { moonlit(st, X, 1700, 500); const k = T(ALONE + .7, ALONE + 1.5, t); st.figs = [joshua(2480, GY + 30, { tilt: -.22 * k, armF: mix2([.35, .4], [.9, .9], k) })]; follow(X, 2700, 1500, 900 * k + 100, .8 * k, .16 * k); }],
  [HEAV, (u) => ({ x: lerp(2760, 2800, u), y: lerp(1690, 1720, u), z: lz(.58, .62, u), vx: 2600, vz: .85 }), (t, st, X) => { moonlit(st, X, 900, 620); const k = T(HEAV - .5, HEAV + 1.0, t); st.heaven = { x: 2560, y: 950, k, len: 1020, ang: Math.PI * .52, n: 5, spread: .12, rw: .022 }; st.figs = [joshua(2480, GY + 30, { kneel: T(HEAV + .5, HEAV + 1.2, t), tilt: -.24, armF: [1.7, .5], armB: [1.1, .5] })]; follow(X, 2560, 1400, 1300, 1.15 * k, .24 * k); }],
  [HAND, (u) => ({ x: 30, y: lerp(-30, -50, u), z: lz(1.0, 1.16, eio(u)), vz: lz(1.15, 1.3, u), vx: 0 }), (t, st, X) => { st.hand = { x: 0, y: 130, k: T(HAND + .1, HAND + .9, t) * 1.0 }; st.dim = .4; X.night = .16; X.amb = .24; X.lights.push({ type: 'r', x: 40, y: -60, r: 700, a: 1.05 }); X.pools.push([40, -40, 620, .3]); ring(X, 40, 40, t, HAND + .7, 1.5, 900, 1.5, 70); }],
  // 4: one lap a day; seven priests; the ark
  [PLAN1, (u, t) => PLN(eio(u), .5, .375, { r: lerp(-.3, 0, eio(u)) }), (t, st, X) => { const p = eio(seg(t, PLAN1 + .35, ARMED - .15)); planScene(st, X, [[0, p]]); const a = PA0 + TAU * p; X.lights.push({ type: 'r', x: Math.cos(a) * 742, y: Math.sin(a) * 742, r: 640, a: 1.5 }); }],
  [ARMED, (u, t) => ({ x: lerp(4380, 4470, u), y: 1990, z: lz(.98, 1.04, u), vz: 1.3, vx: 4560 }), (t, st, X) => { day(st, X, 3300, 800); marchScene(st, X, 4830 + (t - ARMED) * 105); }],
  [SEVEN, (u, t) => ({ x: 4400 + (t - SEVEN) * 105, y: 2010, z: lz(1.12, 1.2, u), vz: 1.3 }), (t, st, X) => { day(st, X, 3600, 800); marchScene(st, X, 5706 + (t - SEVEN) * 105); follow(X, 4400, 2000, 900, .8, .05); }],
  [HORN, (u, t) => ({ x: lerp(4462, 4474, u), y: 2035, z: lz(3.2, 3.5, u), vz: 3.3, vx: 4430 }), (t, st, X) => { day(st, X, 4000, 1300); const x = 4400 + (t - HORN) * 12; st.figs = [priest({ x, y: GY + 27, i: 2, k: 1 }), priest({ x: x - 152, y: GY + 27, i: 1, k: 1 }), priest({ x: x + 152, y: GY + 27, i: 3, k: 1 })]; st.soundF = [[x + 108, GY - 232, -.45, t * 1.1, { r0: 20, r1: 130, w: 5, sp: .45, n: 3, gap: 16 }]]; X.lights.push({ type: 'b', x: lerp(4380, 4620, seg(t, HORN, ARKS)), y: 2030, nx: .95, ny: -.3, w: 34, a: 1.3 }); }],
  [ARKS, (u, t) => ({ x: 4360 + (t - ARKS) * 60, y: 2030, z: lz(1.35, 1.45, u), vz: 1.6 }), (t, st, X) => { day(st, X, 3700, 900); const h = 4330 + 2190 + (t - ARKS) * 80; marchScene(st, X, h, { sound: false }); ring(X, h - 2190, GY - 250, t, ARKS + .1, 1.1, 700, 1.2, 60); }],
  [CHERUB, (u, t) => ({ x: 4430, y: 1975, z: lz(3.0, 3.35, u), vz: 3.2 }), (t, st, X) => { day(st, X, 3700, 900); const h = 4420 + 2190 + (t - CHERUB) * 16; marchScene(st, X, h, { sound: false, mv: .4, al: .1 }); X.lights[0].a = .3; X.lights.push({ type: 'b', x: lerp(4300, 4560, seg(t, CHERUB, PLAN2)), y: 1960, nx: .92, ny: -.38, w: 34, a: .9 }); }],
  // 5: on the seventh day, seven
  [PLAN2, (u, t) => PLN(u, .42, .365, { r: lerp(.12, -.06, u) }), (t, st, X) => { const R_ = Array.from({ length: 6 }, (_, i) => [i, 1]); for (let i = 0; i < 7; i++) R_.push([6 + i, eio(seg(t, PLAN2 + .45 + i * .3, PLAN2 + .95 + i * .3))]); planScene(st, X, R_); for (let i = 0; i < 7; i++) { const p = eio(seg(t, PLAN2 + .45 + i * .3, PLAN2 + .95 + i * .3)); if (p > 0 && p < 1) { const a = PA0 + TAU * p; X.lights.push({ type: 'r', x: Math.cos(a) * ringR(6 + i), y: Math.sin(a) * ringR(6 + i), r: 520, a: 1.3 }); } } }],
  [TALL, (u) => ({ x: 4160, y: lerp(1980, 1790, eio(u)), z: lz(1.0, .72, eio(u)), vz: 1.1, vx: 4130 }), (t, st, X) => { day(st, X, 3300, 560); st.figs = [joshua(3990, GY + 40, { tilt: -.25, dir: 1 })]; st.look = -1; }],
  // 6: not a word
  [ORDER, (u) => ({ x: lerp(1560, 1590, u), y: 2010, z: lz(1.0, 1.08, u), vx: 1700, vz: 1.35 }), (t, st, X) => { day(st, X, 700, 800); const k = T(ORDER + .2, ORDER + .8, t); st.figs = [...campFolk(t, 'listen'), joshua(2010, GY + 34, { dir: -1, s: 1.16, armF: mix2([.4, .4], [1.75, .25], k), mouth: .1 + .3 * Math.abs(wob(t, 8)) })]; }],
  [HUSH, (u) => ({ x: lerp(1400, 1440, u), y: 2070, z: lz(1.75, 1.95, u), vz: 2.1 }), (t, st, X) => { day(st, X, 900, 900); st.figs = campFolk(t, 'hush'); }],
  [MOUTH, (u) => ({ x: 1180, y: 2172, z: lz(3.1, 3.5, u), vz: 3.6 }), (t, st, X) => { day(st, X, 900, 1100); st.figs = campFolk(t + 3, 'hush').filter(F => Math.abs(F.x - 1176) > 70 || F.y > GY + 50); }],
  [UNTIL, (u) => ({ x: 1975, y: 2040, z: lz(1.9, 2.3, eio(u)), vz: lz(2.0, 2.4, u) }), (t, st, X) => { day(st, X, 1400, 1000); const k = T(UNTIL + .9, UNTIL + 1.7, t); st.figs = [joshua(2010, GY + 34, { dir: -1, s: 1.16, armF: mix2([1.5, .7], [2.5, .2], k), mouth: t < L(5).e ? .1 + .35 * Math.abs(wob(t, 8)) : 0 })]; }],
  // 7: one lap, back to the camp; six days
  [FEET, (u, t) => ({ x: 4000 + (t - FEET) * 110, y: 2232, z: lz(2.7, 2.9, u), vz: 3.2 }), (t, st, X) => { day(st, X, 3300, 1500); marchScene(st, X, 4390 + (t - FEET) * 150, { sound: false }); st.steps = [0, 1, 2, 3].map(i => { const u = (t * 1.6 + i * .25) % 1; return [3820 + i * 120 + (t - FEET) * 110 - 40 * u, GY + 52 - 14 * u, 26 * Math.sin(Math.PI * u) + .1, i]; }); }],
  [LAP1, (u, t) => ({ x: lerp(4300, 4480, u), y: 1780, z: lz(.5, .54, u), vz: .74, vx: lerp(4300, 4480, u) }), (t, st, X) => { day(st, X, 2900, 620); marchScene(st, X, 5900 + (t - LAP1) * 130); st.look = 4700; }],
  [WATCH2, (u, t) => ({ x: lerp(4380, 4450, u), y: 1150, z: lz(1.3, 1.36, u), vz: 1.6 }), (t, st, X) => { day(st, X, 4000, 500); st.look = lerp(3900, 5000, u_(t, WATCH2, CAMP)); st.afraid = true; st.figs = march(6100 + (t - WATCH2) * 130); }],
  [CAMP, (u, t) => ({ x: lerp(1180, 1120, u), y: 1930, z: lz(.82, .86, u), vz: 1.1 }), (t, st, X) => { dusk(st, X); st.moon = { x: 420, y: 900 }; X.lights.push({ type: 'r', x: 420, y: 900, r: 1500, a: .7 }); marchScene(st, X, 300 - (t - CAMP) * 130, { dir: -1, sound: false, blow: 0 }); follow(X, 1300, 2000, 700, .5, .12); }],
  [DAYS, (u, t) => PLN(u, .4, .36), (t, st, X) => { const n = 5, q = seg(t, DAYS + .1, DAYSEND - .1) * n, i = Math.min(n - 1, Math.floor(q)), p = i === n - 1 && q >= n ? 1 : q - i, R_ = [[0, 1]]; for (let k = 0; k < i; k++) R_.push([k + 1, 1]); R_.push([i + 1, ss(p)]); planScene(st, X, R_, { i: i + 1, p: ss(p) }); X.night = .1 + .55 * Math.pow(Math.abs(Math.cos(Math.PI * p)), 6); }],
  // 8: the seventh day
  [BRICKS, (u, t) => ({ x: lerp(3500, 3520, u), y: 1060, z: lz(1.5, 1.58, u), vz: 1.8 }), (t, st, X) => { moonlit(st, X, 3060, 860); st.look = -1; st.afraid = true; }],
  [DAWN, (u) => ({ x: lerp(4700, 4640, u), y: lerp(1700, 1640, u), z: lz(.46, .5, u), vz: .66, vx: 5450 }), (t, st, X) => { const k = T(DAWN, DAWN + 1.7, t); X.night = .42 * (1 - k); X.amb = lerp(.16, .34, k); st.dim = lerp(.6, .34, k); st.sun = { x: 6450, y: lerp(1900, 1290, eo(k)) }; X.lights.push({ type: 'r', x: 6450, y: st.sun.y, r: 3000, a: 1.1 * k }); X.pools.push([6450, st.sun.y, 1700, .3 * k]); X.lights.push({ type: 'b', x: lerp(7200, 3000, k), y: 1500, nx: -.95, ny: -.3, w: 420, a: .9 * Math.sin(Math.PI * k) }); }],
  [RISE, (u, t) => ({ x: lerp(1080, 1110, u), y: 2010, z: lz(1.15, 1.22, u), vz: 1.5 }), (t, st, X) => { day(st, X, 2000, 1150); const k = T(RISE + .15, RISE + 1.05, t); st.figs = [{ ark: 1, x: 1080, y: GY + 27, dir: 1, ph: 0, mv: 0, lift: k }, priest({ x: 1520, y: GY + 27, i: 0, k: 0 }), priest({ x: 1660, y: GY + 27, i: 1, k: 0 }), soldier(3, { x: 640, y: GY + 10 }), soldier(5, { x: 560, y: GY + 60 })]; follow(X, 1080, 1980, 700, 1.1, .18); }],
  [LAPS, (u, t) => PLN(u, .39, .36, { r: lerp(0, .1, u) }), (t, st, X) => { const n = 5, q = seg(t, LAPS + .05, RUN) * n, i = Math.min(n - 1, Math.floor(q)), p = q - i, R_ = Array.from({ length: 6 }, (_, k) => [k, 1]); for (let k = 0; k < i; k++) R_.push([k + 6, 1]); R_.push([i + 6, p]); planScene(st, X, R_, { i: i + 6, p }); X.night = .08; X.amb = .3; }],
  [RUN, (u, t) => ({ x: 4200 + (t - RUN) * 190, y: 2020, z: 1.3, vz: 1.55 }), (t, st, X) => { day(st, X, 4700, 420); marchScene(st, X, 4330 + 2190 + (t - RUN) * 210); }],
  [READY, (u, t) => ({ x: lerp(4420, 4440, u), y: 2020, z: lz(1.3, 1.45, u), vz: 1.6 }), (t, st, X) => { day(st, X, 4100, 700); const k = T(READY + .55, READY + 1.35, t); st.figs = march(5756, { mv: 0, blow: k, noJos: true }); follow(X, 4450, 1990, 900, .9 * k + .2, .08); }],
  // 9: the horns; "Gritai!"
  [BLOW, (u, t) => ({ x: 4470, y: 1980, z: lz(1.0, .92, u), vz: 1.25 }), (t, st, X) => { day(st, X, 4100, 700); marchScene(st, X, 5756, { mv: 0, noJos: true }); st.soundF = [0, 1, 2, 3, 4, 5, 6].map(i => [5756 - 850 - i * 152 + 108, GY - 232, -.5, (t - BLOW) * .8 + i * .13, { r0: 30, r1: 260, w: 8, sp: .4, n: 3, gap: 26 }]); follow(X, 4450, 1990, 1000, 1.0, .08); }],
  [MACRO, (u, t) => ({ x: 4486, y: 2032, z: lz(3.0, 3.7, u), vz: lz(2.9, 3.7, u), vx: 4440 }), (t, st, X) => { day(st, X, 4000, 1300); st.figs = [priest({ x: 4400, y: GY + 27, i: 1, k: 1 }), priest({ x: 4240, y: GY + 27, i: 2, k: 1 }), priest({ x: 4560, y: GY + 27, i: 0, k: 1 })]; st.soundF = [[4508, GY - 232, -.5, t * 1.5, { r0: 24, r1: 170, w: 6, sp: .5, n: 3, gap: 18 }]]; X.lights.push({ type: 'r', x: 4508, y: GY - 232, r: 260, a: 1.2 }); }],
  [JSAYS, (u, t) => ({ x: 4600, y: 2030, z: lz(1.5, 1.62, u), vz: 1.85, vx: 4680 }), (t, st, X) => { day(st, X, 3900, 800); const k = T(JSAYS, JSAYS + .5, t); st.figs = [...march(6600, { mv: 0, noJos: true, blow: 0 }).filter(F => F.x < 4500), joshua(4760, GY + 70, { dir: -1, s: 1.18, armF: mix2([.4, .4], [1.5, .3], k), mouth: .1 + .3 * Math.abs(wob(t, 8)) })]; follow(X, 4700, 2000, 600, .8, .06); }],
  [SHOUTW, (u, t) => ({ x: 4720, y: 2120, z: lz(2.4, 2.8, eo(u)), vz: lz(2.6, 3.0, eo(u)) }), (t, st, X) => { day(st, X, 4300, 1200); const k = eo(seg(t, SHOUTW, SHOUTW + .35)); st.figs = [joshua(4760, GY + 70, { dir: -1, s: 1.18, armF: mix2([1.5, .3], [1.62, .05], k), armB: mix2([-.2, .2], [3.0, .1], k), mouth: .3 + .7 * k, tilt: -.14 * k, brow: 'angry' })]; ring(X, 4745, 2030, t, SHOUTW + .1, .9, 900, 1.5, 60); }],
  [CITY, (u, t) => ({ x: lerp(4420, 4480, u), y: 1760, z: lz(.54, .58, u), vx: 4600, vz: .8 }), (t, st, X) => { day(st, X, 2900, 560); st.figs = [...crowd(t, 'ready'), joshua(3990, GY + 110, { dir: 1, s: 1.2, armF: [2.0, .1], armB: [-.5, -.1], mouth: .2 + .4 * Math.abs(wob(t, 8)) })]; st.afraid = true; st.look = -1; X.lights.push({ type: 'b', x: lerp(2700, 6600, seg(t, CITY, BREATH)), y: 1600, nx: .95, ny: -.3, w: 300, a: 1.1 }); }],
  [BREATH, (u, t) => ({ x: 2900, y: 2075, z: lz(1.75, 1.9, u), vz: 2.0 }), (t, st, X) => { day(st, X, 2500, 700); st.figs = crowd(t, 'ready').map(F => ({ ...F, tilt: -.12 * T(BREATH + .2, BREATH + 1, t), bob: -8 * T(BREATH + .3, BREATH + 1.1, t) })); }],
  // 10: the shout; the wall
  [CRY, (u, t) => ({ x: lerp(3500, 3640, u), y: 1960, z: lz(.72, .78, u), vz: .98, vx: 3100, r: .004 * wob(t, 43) }), (t, st, X) => { day(st, X, 2500, 560); st.figs = [...crowd(t, 'shout'), joshua(3990, GY + 110, { s: 1.2, armF: [2.7, .1], armB: [2.3, .1], mouth: .9, tilt: -.15 })]; st.soundF = [[2700, 2060, -.12, (t - CRY) * .62 + .12, { r0: 300, r1: 1900, w: 20, sp: .24, n: 4, gap: 90, star: 90 }]]; st.duck = T(CRY + .3, CRY + .9, t); st.afraid = true; follow(X, 3000, 2000, 1400, 1, .1); }],
  [FACES, (u, t) => ({ x: lerp(3000, 3030, u), y: 2070, z: lz(2.2, 2.5, u), vz: 2.5, r: .01 * wob(t, 40) }), (t, st, X) => { day(st, X, 2500, 700); st.figs = crowd(t, 'shout'); }],
  [RINGS, (u, t) => PLN(u, .365, .46, { r: .004 * wob(t, 47) }), (t, st, X) => { planScene(st, X, Array.from({ length: 13 }, (_, i) => [i, 1])); st.pfigs = planMarch(PA0 + TAU * .98, ringR(12)).concat(planMarch(PA0 + TAU * .48, ringR(12)).filter(F => !F.ark && F.long !== true)); const u = seg(t, RINGS, CRACK); X.lights.push({ type: 'o', x: 0, y: 0, rad: lerp(1420, 640, u), w: 170, a: 1.9 }); st.shakeP = T(.5, 1, u); }],
  [CRACK, (u, t) => ({ x: 4290 + 5 * wob(t, 61), y: lerp(1990, 1690, eio(u)) + 4 * wob(t, 53), z: lz(1.25, 1.15, u), vz: 1.4 }), (t, st, X) => { day(st, X, 3500, 700); st.fall = { T0: FALL + 99, shake: 1.2 }; st.crack = eo(seg(t, CRACK + .05, FALL)); st.duck = 1; ring(X, 4250, 2000, t, CRACK, 1.2, 900, 1.2, 90); }],
  [FALL, FALLCAM(.6, .53), (t, st, X) => { fallen(t, st, X, 'shout'); }],
  [GATEF, (u, t) => ({ x: GX - 150 + 8 * wob(t, 55) * (1 - u), y: 1930 + 8 * wob(t, 47) * (1 - u), z: 1.15, vz: 1.4 }), (t, st, X) => { fallen(t - .72, st, X, null); }],
  [FALL2, (u, t) => ({ x: 3560 + 6 * wob(t, 51) * (1 - u), y: 1800 + 6 * wob(t, 45) * (1 - u), z: .88, vz: 1.15 }), (t, st, X) => { fallen(t - 1.12, st, X, 'awe'); }],
  [SETTLE, (u, t) => ({ x: lerp(4660, 4740, u), y: 1780, z: lz(.5, .55, u), vx: lerp(4660, 4900, u), vz: .72 }), (t, st, X) => { fallen(t - .6, st, X, 'awe'); }],
  // 11: Rahab
  [CORD, (u, t) => ({ x: lerp(5580, 5596, u), y: lerp(1690, 1290, eio(u)), z: lz(1.55, 1.4, u), vz: 1.7 }), (t, st, X) => { ruins(st, X); st.window = rahabFolk(t); follow(X, 5590, 1300, 700, 1.1, .1); }],
  [RAHABW, (u, t) => ({ x: 5598, y: lerp(1222, 1212, u), z: lz(2.7, 3.0, u), vz: 3.0 }), (t, st, X) => { ruins(st, X); st.window = rahabFolk(t); follow(X, 5590, 1180, 420, 1.1, .12); }],
  [FLAX, (u, t) => ({ x: 5600, y: 960, z: lz(1.75, 1.95, u), vz: 2.0 }), (t, st, X) => { moonlit(st, X, 5030, 560); st.flax = 1; const y = RAH.roof - 24, p = .5 + .5 * wob(t, 2.2); st.spies = [0, 1].map(i => ({ x: RAH.x0 + 76 + i * 92, y: y - 2 + 8 * (i ? p : 1 - p), dir: i ? 1 : -1, s: .98, kneel: 1, tun: COLS[i ? 4 : 1], hair: HAIR[i], armF: [.5, .9], armB: [.2, .5], wide: true, brow: 'fear' })); st.rahabRoof = { ...RAHF, x: RAH.x0 + 292, y, dir: -1, s: .98, armF: lik(17, -190), armB: [-.7, -.2] }; st.window = []; follow(X, 5600, 950, 520, .9, .16); }],
  [LED, (u, t) => ({ x: lerp(5260, 5200, u), y: 2010, z: lz(1.15, 1.22, u), vz: 1.45 }), (t, st, X) => { ruins(st, X); st.window = []; const w = i => { const x = 5000 + i * 128 - (t - LED) * 70; return { x, y: GY + 20 + (i % 2) * 34, dir: -1, step: Math.sin(x / 22 + i), bob: -Math.abs(Math.cos(x / 22 + i)) * 2.5 }; };
      st.figs = [soldier(4, { ...w(0), shield: null, spear: null, beard: null, hair: '#5a3418', tun: COLS[4] }), { ...RAHF, ...w(1), armF: [.5, .5], armB: [-.4, .3] }, { ...RAHF, ...w(2.1), tun: COLS[2], cloak: null, hair: '#b9b4aa' }, { ...w(3), tun: COLS[0], long: true, hem: -20, hair: '#a9a39a', beard: '#a9a39a', s: 1 }, { ...w(4), tun: COLS[1], hair: '#3a2416', s: .95 }, { ...w(4.8), tun: COLS[3], hair: '#5a3418', s: .7 }, soldier(1, { ...w(5.9), shield: null, spear: null, beard: null, tun: COLS[1], hair: '#2a1a10' })]; }],
  // 12: the Lord was with Joshua
  [WITH, (u, t) => ({ x: lerp(4150, 4190, u), y: 1990, z: lz(.9, .96, u), vz: 1.2, vx: 4080 }), (t, st, X) => { ruins(st, X, 3100, 620); st.figs = [joshua(4090, GY + 60, { s: 1.2, dir: 1, armF: [.5, .5] }), ...crowd(t, 'awe').filter(F => F.x < 3700)]; follow(X, 4090, 2000, 600, 1, .14); }],
  [CLOSE, (u, t) => ({ x: 4096, y: 2040, z: lz(2.2, 2.45, u), vz: 2.5 }), (t, st, X) => { ruins(st, X, 3600, 1250); const k = T(CLOSE + .1, CLOSE + .9, t); st.figs = [joshua(4090, GY + 60, { s: 1.2, tilt: -.2 * k, armF: mix2([.5, .5], [1.5, 1.0], k) })]; follow(X, 4120, 1950, 420, 1.2, .16); }],
  [FAME, (u, t) => ({ x: lerp(4900, 3300, eio(u)), y: 1760, z: lz(.6, .46, u), vx: lerp(4900, 3560, eio(u)), vz: .74 }), (t, st, X) => { ruins(st, X, 2900, 560); st.figs = [joshua(4620, GY + 60, { s: 1.2, dir: -1, armF: [.9, .3] }), ...march(760 - (t - FAME) * 90, { dir: -1, blow: 0, noJos: true })]; follow(X, 2950 - (t - FAME) * 90, 2040, 600, .5, .12); X.lights.push({ type: 'b', x: lerp(6800, -200, seg(t, FAME, WHOLE)), y: 1500, nx: -.94, ny: -.34, w: 420, a: 1.15 }); }],
  [WHOLE, null, null],
];
const u_ = (t, a, b) => seg(t, a, b);
function fallen(t, st, X, mode) { day(st, X, 2500, 560); st.t = t; st.fall = { T0: FALL + .1, shake: 1 }; st.crack = t < FALL + .1 ? 1 : 0; if (mode) st.figs = [...crowd(t, mode), joshua(3990, GY + 110, { s: 1.2, armF: mode === 'shout' ? [2.7, .1] : [1.9, .2], armB: mode === 'shout' ? [2.3, .1] : [-.3, .2], mouth: mode === 'shout' ? .9 : 0, tilt: -.1 })]; ring(X, 3000, 2000, t, FALL - .1, 1.6, 3600, 1.5, 240); st.window = t > FALL + 2 ? rahabFolk(t) : []; }
function ruins(st, X, x = 2900, y = 620) { day(st, X, x, y); st.fall = { T0: -99 }; st.crack = 0; }
function shotIdx(t) { let i = 0; while (i < SH.length - 1 && t >= SH[i + 1][0]) i++; return i; }
function shot(t) {
  const si = shotIdx(t), t0 = SH[si][0], t1 = si < SH.length - 1 ? SH[si + 1][0] : EP.dur, u = seg(t, t0, t1), st = { t, dim: .35 }, X = { lights: [], pools: [], night: 0, amb: .3 }, card = si === SH.length - 1;
  const fin = (cc, extra = {}) => { const q = { r: 0, ...cc }; if (VERT) { if (cc.vx !== undefined) q.x = cc.vx; if (cc.vy !== undefined) q.y = cc.vy; q.z = cc.vz !== undefined ? cc.vz : cc.card0 ? q.z : q.z * 1.2; } return { c: q, st, amb: X.amb, lights: X.lights, pools: X.pools, night: X.night, ...extra }; };
  if (!card) { SH[si][2](t, st, X, u); return fin(SH[si][1](u, t)); }
  // the whole painting; then the holy card: Joshua under the scarlet cord
  ruins(st, X, 2900, 560); const JX = 5418, pf = eio(seg(t, H0, H0 + 1.1)), w = eio(seg(t, WHOLE, H0)), J = joshua(JX, GY + 12, { s: 1.12, dir: 1, tilt: -.1, armF: [2.2, .15], armB: [-.3, .2] });
  st.cordLen = lerp(470, 872, T(WHOLE + .4, H0 + .3, t)); st.window = pf < .9 ? rahabFolk(t) : []; st.figs = pf < .9 ? [J, ...march(540 - (t - WHOLE) * 60, { dir: -1, blow: 0, noJos: true })] : [J];
  const ca = VERT ? { x: lerp(4700, 4850, w), y: 1750, z: lz(.7, .62, w) } : { x: lerp(3950, 3800, w), y: 1680, z: lz(.44, .38, w) }, cb = { x: JX + 46, y: GY - 150, z: lerp(1.8, 1.9, seg(t, H0 + 1.1, EP.dur)) };
  const cc = { x: lerp(ca.x, cb.x, pf), y: lerp(ca.y, cb.y, pf), z: lz(ca.z, cb.z, pf), card0: 1 };
  follow(X, JX, GY - 180, 620, .9, .16); if (t < H0 + .5) X.lights.push({ type: 'b', x: lerp(-200, 7600, seg(t, WHOLE, H0 + .4)), y: 1500, nx: .92, ny: .38, w: 560, a: 1.1 });
  if (t > H0 + 2.3) X.lights.push({ type: 'b', x: lerp(cc.x - 1500, cc.x + 1500, T(H0 + 2.3, EP.dur - .2, t)), y: cc.y, nx: .9, ny: -.44, w: 260, a: .8 * Math.sin(Math.PI * seg(t, H0 + 2.3, EP.dur - .2)) });
  return fin(cc, { overlay: pf > 0 ? g => drawQuatrefoil(g, lerp(4.3, .8, pf), .3, (o, mk) => holyPlaques(o, t, H0 + 1.1, mk)) : null });
}
function episodeEvents() {
  const ev = [], E = (t, type, o = {}) => ev.push({ t: +t.toFixed(3), type, ...o });
  const K = { shout0: SHOUT0, hook: HOOK, shut: SHUT, watch: WATCH, barred: BARRED, window: WINDOW, alone: ALONE, heav: HEAV, hand: HAND, plan1: PLAN1, armed: ARMED, seven: SEVEN, horn: HORN, arks: ARKS, cherub: CHERUB, plan2: PLAN2, tall: TALL, order: ORDER, hush: HUSH, mouth: MOUTH, until: UNTIL, feet: FEET, lap1: LAP1, watch2: WATCH2, camp: CAMP, days: DAYS, daysend: DAYSEND, dawn: DAWN, rise: RISE, laps: LAPS, run: RUN, ready: READY, blow: BLOW, macro: MACRO, jsays: JSAYS, shoutw: SHOUTW, city: CITY, breath: BREATH, cry: CRY, faces: FACES, rings: RINGS, crack: CRACK, fall: FALL, gatef: GATEF, fall2: FALL2, settle: SETTLE, cord: CORD, rahabw: RAHABW, flax: FLAX, led: LED, with: WITH, close: CLOSE, fame: FAME, whole: WHOLE };
  for (const k in K) E(K[k], k); for (let i = 0; i < 7; i++) E(PLAN2 + .45 + i * .3, 'ring', { i }); for (let i = 0; i < 5; i++) { E(DAYS + .1 + i * (DAYSEND - DAYS - .2) / 5, 'day', { i }); E(LAPS + .05 + i * (RUN - LAPS - .05) / 5, 'lap', { i }); }
  E(H0, 'push_frame'); E(H0 + 1.65, 'write'); E(H0 + 2.2, 'gild'); E(H0 + 2.5, 'band'); SH.forEach(s => s[0] > 0 && E(s[0], 'cut')); return ev;
}
