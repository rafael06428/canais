'use strict';
// A fornalha ardente: the shots, locked to the voice. L(i) = line i+1, B(i, k) = start of its k-th subtitle.
// SH: [start, camera(u, t), scene(t, st, X, u)]; X = {lights, pools, night, amb}.
const L = i => TIMING[i];
const B = (i, k) => { const l = TIMING[i], n = l.sub.reduce((s, p) => s + p.length, 0); let t = l.s; for (let j = 0; j < k; j++) t += (l.e - l.s) * l.sub[j].length / n; return t; };
const EP = { title: 'FORNALHA', ref: 'Daniel 3', dur: +(L(11).e + 6.0).toFixed(2) };
const T = (a, b, t) => ss(seg(t, a, b)), lz = (a, b, u) => Math.exp(lerp(Math.log(a), Math.log(b), u)), mix2 = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k)];

// ---------------------------------------------------------------- key times
const HOOK = 0, KEYES = B(0, 1) - .1, FOUR0 = B(0, 2) - .1;
const THRONE = L(1).s - .5, STATUE = B(1, 0) + 1.6, PLAIN = B(1, 2) - .1;
const HERALD = L(2).s - .4, HORN = L(2).s + 1.15, FLUTE = B(2, 1) - .05, HARP = FLUTE + .62, UPLOOK = B(2, 2) - .1;
const POINT = L(3).s - .3, FURN = B(3, 1) - .2, FLAMES = FURN + 1.5;
const MUSIC = L(4).s - .5, WAVE = MUSIC + 1.45, BOW0 = WAVE - .25, MENOS = B(4, 1) - .25, NAMES = B(4, 2) + .3;
const FURY = L(5).s - .4, LED = FURY + 1.7, BEFORE = B(5, 1) - .1, SPEAK = B(5, 2) - .15;
const FACES = L(6).s - .3, FIST = B(6, 1) - .1, IDOL = B(6, 2) - .1;
const ORDER = L(7).s - .6, HEAT = ORDER + 1.75, BURN = HEAT + 1.5, ROPES = B(7, 1) - .2, THROW = ROPES + 1.2, FALLEN = L(7).e + .22;
const RISE = L(8).s - .6, ASK = B(8, 1) - .1, PEAK = ASK + 1.25, LOOSE = PEAK + .35, STAND = PEAK + .45, LAY4 = PEAK + .85, TOUCH = PEAK + 1.5, WALK = PEAK + 3.0;
const FOURTH_ = L(9).s - .3, KLIT = B(9, 1) + .4;
const OUT = L(10).s - .7, HAIR_ = B(10, 1) - .1, LOOK = B(10, 2) - .1;
const BLESS = L(11).s - .4, NAMES2 = B(11, 1) - .1, ANGEL = B(11, 2) - .1, WHOLE = L(11).e - .3, H0 = L(11).e + 1.2;

// ---------------------------------------------------------------- light
const sunAt = (st, X, x, y, a = .95) => { st.sun = { x, y }; X.lights.push({ type: 'r', x, y, r: 2300, a }); X.pools.push([x, y, 1300, .2]); };
const day = (st, X, x = 1300, y = 520) => { X.night = .04; X.amb = .3; st.dim = .36; st.sdim = .28; sunAt(st, X, x, y); };
const follow = (X, x, y, r = 620, a = .95, p = .12) => { X.lights.push({ type: 'r', x, y, r, a }); X.pools.push([x, y, r * .7, p]); };
const ring = (X, x, y, t, t0, d, R, a = 1.4, w = 90) => { const u = seg(t, t0, t0 + d); if (u > 0 && u < 1) X.lights.push({ type: 'o', x, y, rad: R * eo(u), w, a: a * (1 - u) }); };
const fl = t => 1 + .12 * Math.sin(t * 13) + .07 * Math.sin(t * 29 + 1);
function fire(st, X, heat = 1, k = 1) {   // the furnace lights what is near it
  st.heat = heat; X.lights.push({ type: 'r', x: FC, y: GY - 330, r: 900 + 400 * heat, a: (.5 + .18 * heat) * fl(st.t) * k }); X.pools.push([FC, GY - 260, 700 + 300 * heat, .22 * k], [FC, GY - 1500, 500, .12 * k]);
}
const hot = (st, X, heat = 1) => { X.night = .3; X.amb = .16; st.dim = .55; st.sdim = .5; fire(st, X, heat); };

// ---------------------------------------------------------------- people
const STD = [6210, 6360, 6640], F4X = 6500;
const COUNS = (t, o = {}) => [counsellor(0, { x: 1270, y: DY, dir: -1, bob: wob(t, 1.2) * 1.5, ...o }), counsellor(1, { x: 1400, y: DY + 4, dir: -1, armF: [.4, .5], ...o })];
const GUARDS = () => [soldier(1, { x: 600, y: DY, dir: 1 }), soldier(4, { x: 1590, y: GY + 4, dir: -1 })];
const kingSeat = (t, o = {}) => king({ x: KX, y: DY, seat: true, kneel: 1, ...o });
function musicians(t, k = 1) { return [musician({ inst: 'horn', x: 2880, y: GY - 6, t, k, tun: COLS[3], hair: '#3a2416', beard: '#3a2416', hat: 'turban' }), musician({ inst: 'flute', x: 3010, y: GY - 2, t, k, tun: COLS[1], hair: '#5a3418', hatc: COLS[5] }), musician({ inst: 'harp', x: 3130, y: GY - 8, t, k, tun: COLS[2], hair: '#2a1a10', beard: '#2a1a10', hatc: COLS[0] })]; }
const heraldOn = (o = {}) => herald({ x: SX - 200, y: GY - 190, armF: [2.2, .2], scroll: 1, scrollAt: [-30, -140], mouth: .4, ...o });
const threeStand = (t, o = {}) => [0, 1, 2].map(j => three(j, { x: SX - 120 + j * 120, y: GY + 166, dir: j === 0 ? 1 : j === 2 ? -1 : 1, bob: wob(t, 1.1, j) * 1, ...o }));
const sounds = (t, a = 1) => [[2880 + 104, GY - 256, -.55, t * 1.1, { r0: 24, r1: 220 * a, w: 7, sp: .45, n: 3, gap: 20 }], [3010 + 128, GY - 168, -.2, t * 1.3 + .3, { r0: 20, r1: 160 * a, w: 6, sp: .4, n: 3, gap: 16 }], [3130 + 110, GY - 230, -.4, t * 1.2 + .6, { r0: 20, r1: 170 * a, w: 6, sp: .45, n: 3, gap: 16 }]];
function thrown(j, u) { const x0 = 5990 + j * 30, x1 = STD[j], k = ss(u); return three(j, { x: lerp(x0, x1, k), y: GY - 2 - 180 * Math.sin(Math.PI * clamp(u)), rot: 1.48 * eo(u), bound: 1, wide: true, brow: 'fear', armF: [.05, .05], armB: [-.05, .05] }); }
const lying = (j, t) => three(j, { x: STD[j], y: GY - 14 + j * 5, rot: 1.48, bound: 1, sleep: false, armF: [.05, .05], armB: [-.05, .05], bob: wob(t, 1.5, j) });
function four(t, o = {}) {   // the three loose and the fourth, walking in the fire
  const d = o.d ?? 0, out = [0, 1, 2].map(j => { const x = STD[j] + d + 22 * Math.sin(t * .7 + j); return three(j, { x, y: GY - 2 + j * 4, step: Math.sin(x / 22 + j), bob: -Math.abs(Math.cos(x / 22 + j)) * 2.5, armF: [.9 + .2 * Math.sin(t + j), .5], armB: [.5, .5], tilt: -.08 }); });
  const x4 = F4X + d + 22 * Math.sin(t * .7 + 1.5); out.push({ ...FOURTH, x: x4, y: GY + 1, dir: 1, step: Math.sin(x4 / 22), bob: -Math.abs(Math.cos(x4 / 22)) * 2.5, armF: [1.2, .6], armB: [.6, .6], lay: o.lay ?? 1, adim: o.adim ?? .05 });
  return out;
}

// ---------------------------------------------------------------- the shot table
const SH = [
  // 1 (hook): three bound men thrown into the fire; the king's eyes; four walking loose
  [HOOK, (u, t) => ({ x: lerp(6440, 6480, u), y: GY - 190 + 6 * Math.sin(t * 31) * (1 - u), z: lz(1.8, 1.95, u), vz: 1.6, vy: GY - 260 }), (t, st, X) => { hot(st, X, 1.6); st.inside = [0, 1, 2].map(j => { const u = seg(t, .25 + j * .45, 1.15 + j * .45); return u >= 1 ? lying(j, t) : thrown(j, u); }); st.crowd = false; for (let j = 0; j < 3; j++) ring(X, STD[j] + 120, GY - 40, t, 1.1 + j * .45, .9, 500, 1.1, 60); }],
  [KEYES, (u) => ({ x: KX + 8, y: DY - 182, z: lz(3.3, 3.7, u), vz: 3.6 }), (t, st, X) => { X.night = .3; X.amb = .16; st.dim = .5; st.thronedim = .45; st.figs = [kingSeat(t, { wide: true, brow: 'fear', mouth: .25 })]; follow(X, KX + 300, DY - 200, 700, .9 * fl(t), .2); st.crowd = false; }],
  [FOUR0, (u, t) => ({ x: lerp(6440, 6500, u), y: GY - 215, z: lz(1.85, 2.0, u), vz: 1.7 }), (t, st, X) => { hot(st, X, 2); st.inside = four(t, { d: (t - FOUR0) * 25 }); st.crowd = false; follow(X, F4X, GY - 230, 360, .6, .1); }],
  // 2: the king; the image of gold; the plain of Dura
  [THRONE, (u) => ({ x: lerp(KX + 140, KX + 170, u), y: DY - 280, z: lz(1.45, 1.55, u), vz: 1.6, vx: KX + 80 }), (t, st, X) => { day(st, X, 1300, 520); const k = T(THRONE + .5, THRONE + 1.2, t); st.figs = [kingSeat(t, { armF: mix2([.35, .45], [1.55, .1], k), mouth: .1 + .2 * Math.abs(wob(t, 8)) * k }), ...COUNS(t), ...GUARDS()]; st.crowd = false; }],
  [STATUE, (u) => ({ x: SX, y: lerp(SB - 220, SB - 1520, eio(u)), z: lz(1.25, 1.0, u), vz: lz(1.1, .9, u) }), (t, st, X) => { day(st, X, 1300, 520); const y = lerp(SB + 200, SB - 2000, seg(t, STATUE, PLAIN + .2)); X.lights.push({ type: 'b', x: SX, y, nx: 0, ny: 1, w: 260, a: 1.35 }); st.crowd = false; }],
  [PLAIN, (u) => ({ x: lerp(3300, 3700, u), y: 1190, z: lz(.5, .48, u), vz: .56, vy: 1250, vx: 3500 }), (t, st, X) => { day(st, X, 1500, 420); st.figs = [...musicians(t, 0), heraldOn({ armF: [.5, .5], scroll: 0, mouth: 0 }), ...threeStand(t), kingSeat(t), ...COUNS(t)]; X.lights.push({ type: 'b', x: lerp(1500, 6500, seg(t, PLAIN, HERALD + .3)), y: 1200, nx: .94, ny: -.34, w: 300, a: 1.15 }); }],
  // 3: the herald; horn, flute, harp; all eyes up
  [HERALD, (u) => ({ x: lerp(SX - 230, SX - 250, u), y: GY - 380, z: lz(1.9, 2.05, u), vz: 2.1 }), (t, st, X) => { day(st, X, 2300, 700); st.figs = [heraldOn({ mouth: .2 + .5 * Math.abs(wob(t, 9)) }), ...musicians(t, 0)]; st.crowd = false; st.soundF = [[SX - 220 + 4, GY - 190 - 190, Math.PI + .2, (t - HERALD) * 1.2, { r0: 20, r1: 200, w: 6, sp: .5, n: 3, gap: 18 }]]; follow(X, SX - 200, GY - 400, 500, .8, .08); }],
  [HORN, (u) => ({ x: 2950, y: GY - 230, z: lz(2.9, 3.2, u), vz: 3.2, vx: 2960 }), (t, st, X) => { day(st, X, 2600, 900); st.figs = musicians(t).slice(0, 1); st.crowd = false; st.soundF = [sounds(t)[0]]; follow(X, 2990, GY - 250, 380, 1.1, .08); }],
  [FLUTE, (u) => ({ x: lerp(3080, 3100, u), y: GY - 185, z: 3.3, vz: 3.3, vx: 3050 }), (t, st, X) => { day(st, X, 2800, 900); st.figs = musicians(t).slice(1, 2); st.crowd = false; st.soundF = [sounds(t)[1]]; follow(X, 3080, GY - 180, 300, 1.0, .06); }],
  [HARP, (u) => ({ x: 3200, y: lerp(GY - 190, GY - 170, u), z: 3.1, vz: 3.1, vx: 3190 }), (t, st, X) => { day(st, X, 2800, 900); st.figs = musicians(t).slice(2, 3); st.crowd = false; st.soundF = [sounds(t)[2]]; follow(X, 3200, GY - 180, 300, 1.0, .06); }],
  [UPLOOK, (u) => ({ x: lerp(2700, 2760, u), y: lerp(GY - 120, GY - 640, eio(u)), z: lz(1.15, .82, u), vz: lz(1.0, .75, u), vx: 3000 }), (t, st, X) => { day(st, X, 2200, 500); st.look = 'up'; st.figs = [...musicians(t), heraldOn({ armF: [2.5, .1] }), ...threeStand(t)]; st.soundF = sounds(t); X.lights.push({ type: 'b', x: SX, y: lerp(SB, SB - 1700, seg(t, UPLOOK, POINT)), nx: 0, ny: 1, w: 200, a: 1.0 }); }],
  // 4: or the furnace
  [POINT, (u) => ({ x: lerp(SX - 120, SX - 60, u), y: GY - 330, z: lz(1.35, 1.45, u), vz: 1.6, vx: SX - 200 }), (t, st, X) => { day(st, X, 2600, 700); const k = T(POINT + .3, POINT + 1.0, t); st.figs = [heraldOn({ dir: 1, armF: mix2([2.2, .2], [1.75, .05], k), scroll: 1 - k, mouth: .2 + .5 * Math.abs(wob(t, 9)) }), ...threeStand(t)]; st.soundF = [[SX - 200 + 30, GY - 190 - 200, -.1, (t - POINT) * 1.1, { r0: 30, r1: 260, w: 7, sp: .5, n: 3, gap: 22 }]]; }],
  [FURN, (u) => ({ x: lerp(6420, 6480, u), y: GY - 760, z: lz(.6, .64, u), vz: .7 }), (t, st, X) => { day(st, X, 4500, 500); fire(st, X, 1.2); X.night = .1; st.figs = [soldier(2, { x: 5900, y: GY + 6, dir: 1, armF: [1.3 + .2 * Math.sin(t * 3), .3], spear: null, shield: null }), soldier(5, { x: 5640, y: GY + 4, dir: 1, armF: [1.0, .8], armB: [.7, .9], spear: null, shield: null })]; st.crowd = false; }],
  [FLAMES, (u, t) => ({ x: lerp(6300, 6380, u), y: GY - 280, z: lz(2.3, 2.6, u), vz: 2.4 }), (t, st, X) => { hot(st, X, 1.4); st.crowd = false; ring(X, 6350, GY - 150, t, FLAMES + .2, 1.0, 600, 1.0, 50); }],
  // 5: the music, the peoples bow; three stand
  [MUSIC, (u, t) => ({ x: lerp(2990, 3030, u), y: GY - 210, z: lz(1.3, 1.4, u), vz: 1.6, vx: 3010 }), (t, st, X) => { day(st, X, 2300, 700); st.figs = musicians(t); st.soundF = sounds(t, 1.3); st.crowd = false; }],
  [WAVE, (u, t) => ({ x: lerp(2350, 3200, eio(u)), y: GY - 40, z: 1.05, vz: 1.2, vx: lerp(2300, 3200, eio(u)) }), (t, st, X) => { day(st, X, 2000, 500); st.bowT0 = BOW0; st.figs = [...threeStand(t), ...musicians(t, 1)]; st.sound = sounds(t); }],
  [MENOS, (u) => ({ x: SX, y: lerp(GY - 360, GY - 300, u), z: lz(.66, .72, u), vz: .78, vy: GY - 420 }), (t, st, X) => { day(st, X, 2000, 480); st.bowT0 = BOW0; st.figs = [...threeStand(t), ...musicians(t, .6)]; follow(X, SX, GY + 60, 420, 1.1, .16); }],
  [NAMES, (u) => ({ x: SX, y: GY - 10, z: lz(1.65, 1.8, u), vz: 1.9 }), (t, st, X) => { day(st, X, 2600, 700); st.bowT0 = BOW0; st.figs = threeStand(t); const j = Math.min(2, Math.floor(seg(t, NAMES - .2, L(4).e - .1) * 3)); follow(X, SX - 120 + j * 120, GY - 30, 320, 1.0, .14); }],
  // 6: the king's fury; brought before him; "our God is able"
  [FURY, (u, t) => ({ x: KX + 12 + 3 * wob(t, 31) * (1 - u), y: DY - 180, z: lz(3.0, 3.3, u), vz: 3.3 }), (t, st, X) => { day(st, X, 1300, 520); const k = T(FURY + .2, FURY + .6, t); st.figs = [kingSeat(t, { brow: 'angry', mouth: .3 + .5 * Math.abs(wob(t, 9)), armF: mix2([.35, .45], [1.6, 0], k), tilt: -.08 })]; st.thronedim = .2; st.crowd = false; }],
  [LED, (u, t) => ({ x: lerp(2350, 2050, u), y: GY - 180, z: 1.15, vz: 1.3 }), (t, st, X) => { day(st, X, 1300, 520); const x0 = 2460 - (t - LED) * 120; st.figs = [0, 1, 2].map(j => { const x = x0 + j * 150; return three(j, { x, y: GY + 40, dir: -1, step: Math.sin(x / 22 + j), bob: -Math.abs(Math.cos(x / 22 + j)) * 2.5 }); }).concat([soldier(0, { x: x0 - 140, y: GY + 60, dir: -1, step: Math.sin(x0 / 22) }), soldier(3, { x: x0 + 440, y: GY + 54, dir: -1, step: Math.sin(x0 / 22 + 2) })]); st.bowT0 = BOW0; }],
  [BEFORE, (u) => ({ x: lerp(1380, 1420, u), y: DY - 230, z: lz(.92, .98, u), vz: 1.05, vx: 1500 }), (t, st, X) => { day(st, X, 1100, 500); st.figs = [kingSeat(t, { brow: 'angry', armF: [1.3, .1] }), ...COUNS(t), ...[0, 1, 2].map(j => three(j, { x: 1720 + j * 150, y: GY + 40, dir: -1, armF: [.3, .4] })), soldier(0, { x: 2220, y: GY + 60, dir: -1 })]; st.crowd = false; }],
  [SPEAK, (u) => ({ x: 1874, y: GY - 150, z: lz(2.6, 2.85, u), vz: 2.8 }), (t, st, X) => { day(st, X, 1500, 700); st.figs = [0, 1, 2].map(j => three(j, { x: 1720 + j * 150, y: GY + 40, dir: -1, armF: j === 1 ? [1.25, 1.55] : [.3, .4], tilt: j === 1 ? -.12 : 0, mouth: j === 1 && t < L(5).e ? .15 + .35 * Math.abs(wob(t, 8)) : 0 })); st.crowd = false; X.lights.push({ type: 'b', x: lerp(1500, 2300, seg(t, SPEAK, FACES)), y: GY - 300, nx: .9, ny: -.44, w: 160, a: .8 }); }],
  // 7: "and if not"
  [FACES, (u) => ({ x: lerp(1840, 1860, u), y: GY - 175, z: lz(1.75, 1.95, u), vz: 1.75 }), (t, st, X) => { day(st, X, 1500, 700); st.figs = [0, 1, 2].map(j => three(j, { x: 1720 + j * 150, y: GY + 40, dir: -1, armF: [.3, .4], mouth: j === 0 && t < L(6).e ? .1 + .3 * Math.abs(wob(t, 8)) : 0 })); st.crowd = false; follow(X, 1850, GY - 200, 500, .7, .1); }],
  [FIST, (u, t) => ({ x: KX + 66, y: DY - 98, z: lz(4.0, 4.4, u), vz: 4.2 }), (t, st, X) => { day(st, X, 1300, 520); const k = T(FIST + .2, FIST + .7, t); st.figs = [kingSeat(t, { brow: 'angry', armF: lik(54 - 6 * k, -80 - 4 * k, -120) })]; st.fist = k; st.thronedim = .15; st.crowd = false; follow(X, KX + 70, DY - 80, 300, .9, .05); }],
  [IDOL, (u) => ({ x: SX, y: lerp(SB - 1480, SB - 1545, eio(u)), z: lz(1.5, 2.3, eio(u)), vz: lz(1.5, 2.1, eio(u)) }), (t, st, X) => { day(st, X, 1300, 520); X.night = .14; st.sdim = .5; st.crowd = false; X.lights.push({ type: 'b', x: SX + lerp(-500, 500, seg(t, IDOL, ORDER)), y: SB - 1500, nx: .96, ny: -.28, w: 70, a: .7 }); }],
  // 8: seven times hotter; bound; thrown
  [ORDER, (u, t) => ({ x: lerp(KX + 160, KX + 200, u), y: DY - 240, z: lz(1.6, 1.75, u), vz: 1.7, vx: KX + 120 }), (t, st, X) => { day(st, X, 1300, 520); const k = T(ORDER + .1, ORDER + .6, t); st.figs = [king({ x: KX, y: DY, armF: mix2([.4, .4], [1.65, .02], k), armB: [-.3, .3], mouth: .3 + .6 * Math.abs(wob(t, 9)), brow: 'angry', tilt: -.1, step: .3 }), ...COUNS(t, { armF: [.9, 1.3] })]; st.crowd = false; }],
  [HEAT, (u, t) => ({ x: 6480, y: lerp(GY - 700, GY - 900, u), z: lz(.6, .52, u), vz: .66 }), (t, st, X) => { const h = lerp(1.2, 2.6, ss(seg(t, HEAT, BURN + .4))); day(st, X, 4500, 500); X.night = .12; fire(st, X, h); st.figs = [soldier(2, { x: 5900 + 20 * Math.sin(t * 3), y: GY + 6, dir: 1, armF: [1.6 + .4 * Math.sin(t * 5), .2], armB: [1.4 + .4 * Math.sin(t * 5), .3], spear: null, shield: null, mouth: .3 }), soldier(5, { x: 5660, y: GY + 4, dir: 1, armF: [1.0, .8], armB: [.7, .9], spear: null, shield: null })]; st.crowd = false; for (let k = 0; k < 7; k++) ring(X, FC, GY - 300, t, HEAT + .1 + k * .2, .8, 500 + 80 * k, .7, 50); }],
  [BURN, (u, t) => ({ x: 6450 + 5 * wob(t, 37), y: GY - 300, z: lz(1.9, 2.25, u), vz: 1.9 }), (t, st, X) => { hot(st, X, 2.6); st.crowd = false; ring(X, 6450, GY - 200, t, BURN + .1, .9, 700, 1.3, 70); }],
  [ROPES, (u) => ({ x: lerp(5930, 5945, u), y: GY - 150, z: lz(2.9, 3.2, u), vz: 3.0 }), (t, st, X) => { hot(st, X, 2.6); X.night = .2; st.crowd = false; const k = T(ROPES + .15, ROPES + .6, t); st.figs = [three(1, { x: 5960, y: GY + 40, bound: k > .5 ? 1 : 0, armF: [.05, .05], armB: [-.05, .05], brow: 'fear', tilt: .06 }), soldier(2, { x: 5820, y: GY + 44, dir: 1, armF: lik(140 - 20 * k, -120 + 30 * Math.sin(t * 8)), armB: lik(120, -100), spear: null, shield: null })]; follow(X, 5960, GY - 150, 400, .9, .1); }],
  [THROW, (u, t) => ({ x: lerp(6160, 6260, u), y: GY - 290 + 6 * wob(t, 41) * T(THROW + 1.0, THROW + 1.3, t) * (1 - u), z: lz(.98, 1.05, u), vz: 1.05 }), (t, st, X) => { hot(st, X, 2.6); st.crowd = false; const s = t - THROW;
      st.inside = [0, 1, 2].map(j => { const u = seg(s, .15 + j * .28, .85 + j * .28); return u <= 0 ? null : u >= 1 ? lying(j, t) : thrown(j, u); }).filter(Boolean);
      st.figs = [0, 1, 2].filter(j => s < .15 + j * .28).map(j => three(j, { x: 5900 + j * 26, y: GY + 32 + j * 4, bound: 1, armF: [.05, .05], armB: [-.05, .05], brow: 'fear', wide: true }));
      const fk = T(1.05, 1.5, s); st.burst = seg(s, .95, 2.1);
      st.figs.push(...[0, 1].map(i => soldier(i * 3 + 2, { x: 5960 - i * 130 - 160 * fk, y: GY + 40 + i * 20, dir: 1, rot: -1.45 * fk, armF: [2.2 - fk, .2], armB: [2.0 - fk, .2], spear: null, shield: null, wide: fk > 0, brow: fk > 0 ? 'fear' : 'angry', mouth: .4 * fk })));
      ring(X, MX0 + 40, GY - 180, t, THROW + 1.0, 1.1, 900, 1.3, 80); }],
  [FALLEN, (u, t) => ({ x: lerp(6420, 6460, u), y: GY - 180, z: lz(1.5, 1.6, u), vz: 1.4 }), (t, st, X) => { hot(st, X, 2.4); st.crowd = false; st.inside = [0, 1, 2].map(j => lying(j, t)); }],
  // 9: the king rises; "I see four"
  [RISE, (u) => ({ x: KX + 60, y: lerp(DY - 200, DY - 250, u), z: lz(1.7, 1.85, u), vz: 1.8 }), (t, st, X) => { X.night = .16; X.amb = .22; st.dim = .45; st.thronedim = .3; const k = T(RISE + .7, RISE + 1.4, t); st.figs = [king({ x: KX, y: DY, seat: k < .5, kneel: 1 - k, wide: true, brow: 'fear', mouth: .35 * k, armF: mix2([.35, .45], [1.3, .7], k), armB: mix2([-.1, .3], [.8, .8], k), tilt: -.1 * k }), ...COUNS(t)]; st.crowd = false; follow(X, KX + 400, DY - 260, 800, .9 * fl(t), .2); }],
  [ASK, (u) => ({ x: lerp(KX + 200, KX + 230, u), y: DY - 230, z: lz(1.55, 1.65, u), vz: 1.6, vx: KX + 150 }), (t, st, X) => { X.night = .16; X.amb = .22; st.dim = .45; st.thronedim = .3; st.figs = [king({ x: KX + 40, y: DY, wide: true, brow: 'fear', mouth: .1 + .4 * Math.abs(wob(t, 8)), armF: [1.4, .3], armB: [.4, .5] }), ...COUNS(t, { armF: [.5, .6], wide: true })]; st.crowd = false; follow(X, KX + 400, DY - 260, 800, .9 * fl(t), .2); }],
  [PEAK, (u, t) => ({ x: lerp(6430, 6460, u), y: GY - 250, z: lz(1.28, 1.45, eio(u)), vz: 1.3 }), (t, st, X) => { hot(st, X, 2.2); st.crowd = false; st.fdim = lerp(.15, .02, T(TOUCH, TOUCH + 1, t));
      const up = T(STAND, STAND + .8, t), loose = seg(t, LOOSE, LOOSE + 1.0);
      st.inside = [0, 1, 2].map(j => three(j, { x: STD[j], y: GY - 2 + j * 3, rot: 1.48 * (1 - up), bound: loose < .55 ? 1 : 0, armF: mix2([.05, .05], [1.0, .6], up), armB: mix2([-.05, .05], [.5, .5], up), tilt: -.08 * up }));
      st.sparks = [0, 1, 2].map(j => ({ x: STD[j] + 100 * (1 - up), y: GY - 120 * up - 30, k: loose * 1.2, seed: j * 9 + 1 }));
      const lay = seg(t, LAY4, LAY4 + 1.6); if (lay > 0) st.inside.push({ ...FOURTH, x: F4X, y: GY + 1, dir: 1, armF: [1.2, .6], armB: [.6, .6], lay, adim: lerp(.4, .02, T(TOUCH, TOUCH + .6, t)) });
      ring(X, F4X + 4, GY - 225, t, TOUCH, 1.6, 900, 1.3, 60); ring(X, F4X + 4, GY - 225, t, TOUCH + .35, 1.6, 900, 1.0, 40); follow(X, F4X, GY - 230, 300 + 200 * T(TOUCH, TOUCH + .6, t), .6 * T(LAY4, TOUCH, t), .12); }],
  [WALK, (u, t) => ({ x: 6280 + (t - WALK) * 34, y: GY - 210, z: lz(1.85, 1.95, u), vz: 1.75 }), (t, st, X) => { hot(st, X, 2.0); st.crowd = false; st.fdim = .02; st.inside = four(t, { d: (t - WALK) * 34 }); follow(X, F4X + (t - WALK) * 34, GY - 230, 420, .6, .1); }],
  // 10: "like a son of the gods"
  [FOURTH_, (u, t) => ({ x: F4X + 30 + 8, y: lerp(GY - 205, GY - 215, u), z: lz(2.7, 3.0, u), vz: 2.7 }), (t, st, X) => { hot(st, X, 1.8); st.crowd = false; st.fdim = .02; st.inside = four(t, { d: 30 }); follow(X, F4X + 34, GY - 230, 360, .55, .12); X.lights.push({ type: 'b', x: lerp(F4X - 300, F4X + 300, seg(t, FOURTH_, KLIT)), y: GY - 220, nx: .9, ny: -.44, w: 50, a: .7 }); }],
  [KLIT, (u) => ({ x: KX + 52, y: DY - 210, z: lz(3.2, 3.5, u), vz: 3.4 }), (t, st, X) => { X.night = .2; X.amb = .2; st.dim = .45; st.thronedim = .3; st.figs = [king({ x: KX + 40, y: DY, wide: true, brow: 'fear', mouth: .2, armF: [1.2, .9], armB: [.6, .8], tilt: -.05 })]; st.crowd = false; follow(X, KX + 260, DY - 230, 520, 1.1 * fl(t), .26); }],
  // 11: out of the fire; not a hair singed
  [OUT, (u, t) => ({ x: lerp(6020, 5900, u), y: GY - 330, z: lz(.82, .88, u), vz: .95 }), (t, st, X) => { hot(st, X, 1.3); X.night = .14; st.crowd = false; st.fdim = .05; const s = t - OUT; st.inside = [{ ...FOURTH, x: F4X, y: GY + 1, dir: -1, armF: [1.3, .5], armB: [.6, .6], lay: 1 }];
      st.figs = [0, 1, 2].map(j => { const x = STD[j] + 20 - 260 * s; return three(j, { x, y: GY + 34 + j * 6, dir: -1, step: Math.sin(x / 22 + j), bob: -Math.abs(Math.cos(x / 22 + j)) * 2.5 }); }).concat([king({ x: 5440, y: GY + 60, armF: [1.3, .8], armB: [.6, .8], wide: true }), counsellor(0, { x: 5300, y: GY + 44 }), counsellor(1, { x: 5180, y: GY + 70, wide: true })]); }],
  [HAIR_, (u) => ({ x: 5726, y: GY - 196, z: lz(3.6, 3.9, u), vz: 3.6 }), (t, st, X) => { day(st, X, 4800, 700); X.night = .1; fire(st, X, 1.1); st.crowd = false; const k = T(HAIR_ + .3, HAIR_ + .9, t); st.figs = [three(1, { x: 5720, y: GY + 44, dir: -1, armF: [.3, .4] }), counsellor(2, { x: 5560, y: GY + 52, dir: 1, armF: lik(110 + 40 * k, -230 + 10 * k), wide: true })]; follow(X, 5726, GY - 200, 300, 1.0, .1); }],
  [LOOK, (u, t) => ({ x: lerp(5650, 5700, u), y: GY - 220, z: lz(1.3, 1.4, u), vz: 1.45 }), (t, st, X) => { day(st, X, 4800, 700); X.night = .1; fire(st, X, 1.0); st.crowd = false; st.figs = [0, 1, 2].map(j => three(j, { x: 5640 + j * 140, y: GY + 44 + j * 8, dir: -1, armF: [.4, .5] })).concat([counsellor(0, { x: 5460, y: GY + 60, armF: [1.0, 1.2], wide: true }), counsellor(1, { x: 5370, y: GY + 30, armF: lik(140, -150), wide: true }), counsellor(2, { x: 6060, y: GY + 70, dir: -1, armF: [.9, 1.1], wide: true })]); }],
  // 12: blessed be the God of Shadrach, Meshach and Abednego
  [BLESS, (u) => ({ x: lerp(5560, 5600, u), y: GY - 250, z: lz(1.3, 1.4, u), vz: 1.35, vx: 5620 }), (t, st, X) => { day(st, X, 4800, 700); X.night = .08; fire(st, X, .9); st.crowd = false; const k = T(BLESS + .3, BLESS + 1.0, t); st.figs = [king({ x: 5420, y: GY + 54, armF: mix2([.5, .5], [2.6, .2], k), armB: mix2([-.2, .3], [2.3, .2], k), tilt: -.2 * k, mouth: .1 + .3 * Math.abs(wob(t, 8)) }), ...[0, 1, 2].map(j => three(j, { x: 5680 + j * 140, y: GY + 44 + j * 8, dir: -1, armF: [.4, .5] }))]; X.lights.push({ type: 'b', x: lerp(5000, 6300, seg(t, BLESS, NAMES2)), y: GY - 400, nx: .9, ny: -.44, w: 220, a: 1.0 }); }],
  [NAMES2, (u) => ({ x: 5820, y: GY - 160, z: lz(1.8, 1.9, u), vz: 1.95 }), (t, st, X) => { day(st, X, 4800, 700); X.night = .08; fire(st, X, .9); st.crowd = false; st.figs = [0, 1, 2].map(j => three(j, { x: 5680 + j * 140, y: GY + 44 + j * 8, dir: -1, armF: [.4, .5], tilt: -.1 })); const j = Math.min(2, Math.floor(seg(t, NAMES2, ANGEL - .1) * 3)); follow(X, 5680 + j * 140, GY - 150, 260, 1.1, .12); }],
  [ANGEL, (u) => ({ x: lerp(6460, 6000, eio(u)), y: lerp(GY - 240, GY - 520, eio(u)), z: lz(1.6, .75, eio(u)), vz: lz(1.5, .7, eio(u)) }), (t, st, X) => { day(st, X, 4800, 700); X.night = .1; fire(st, X, .8); st.crowd = false; st.fdim = .02; st.inside = [{ ...FOURTH, x: F4X, y: GY + 1, dir: -1, armF: [1.6, .4], armB: [1.0, .5], lay: 1 }]; st.figs = [king({ x: 5420, y: GY + 54, armF: [2.4, .2], armB: [2.1, .2], tilt: -.15 }), ...[0, 1, 2].map(j => three(j, { x: 5680 + j * 140, y: GY + 44 + j * 8, dir: -1, armF: [.4, .5] }))]; follow(X, F4X, GY - 230, 500, 1.2, .1); ring(X, F4X + 4, GY - 225, t, ANGEL + .3, 1.8, 1400, 1.3, 80); }],
  [WHOLE, null, null],
];
function shotIdx(t) { let i = 0; while (i < SH.length - 1 && t >= SH[i + 1][0]) i++; return i; }
function shot(t) {
  const si = shotIdx(t), t0 = SH[si][0], t1 = si < SH.length - 1 ? SH[si + 1][0] : EP.dur, u = seg(t, t0, t1), st = { t, dim: .35 }, X = { lights: [], pools: [], night: 0, amb: .3 }, card = si === SH.length - 1;
  const fin = (cc, extra = {}) => { const q = { r: 0, ...cc }; if (VERT) { if (cc.vx !== undefined) q.x = cc.vx; if (cc.vy !== undefined) q.y = cc.vy; q.z = cc.vz !== undefined ? cc.vz : cc.card0 ? q.z : q.z * 1.2; } return { c: q, st, amb: X.amb, lights: X.lights, pools: X.pools, night: X.night, ...extra }; };
  if (!card) { SH[si][2](t, st, X, u); return fin(SH[si][1](u, t)); }
  // the whole painting; then the holy card: the mouth of the furnace, the fourth in the fire and the three before it
  day(st, X, 2000, 480); X.night = .08; fire(st, X, .9); st.fdim = .02; st.bowT0 = -99;
  const pf = eio(seg(t, H0, H0 + 1.1)), w = eio(seg(t, WHOLE, H0));
  st.inside = [{ ...FOURTH, x: F4X, y: GY + 1, dir: -1, armF: [1.6, .4], armB: [1.0, .5], lay: 1 }];
  st.figs = [...[0, 1, 2].map(j => three(j, { x: [6220, 6350, 6700][j], y: GY + 40 + (j === 1 ? 10 : 0), dir: j === 2 ? -1 : 1, armF: [1.3, .7], armB: [.6, .6], tilt: -.1 })), king({ x: 5420, y: GY + 54, armF: [2.4, .2], armB: [2.1, .2], tilt: -.15 }), kingSeat(t)].filter(F => pf < .9 || F.x > 6000);
  const ca = VERT ? { x: lerp(5800, 5600, w), y: 1250, z: lz(.62, .5, w) } : { x: lerp(4900, 4300, w), y: 1200, z: lz(.4, .3, w) }, cb = { x: 6440, y: GY - 300, z: lerp(1.18, 1.24, seg(t, H0 + 1.1, EP.dur)) };
  const cc = { x: lerp(ca.x, cb.x, pf), y: lerp(ca.y, cb.y, pf), z: lz(ca.z, cb.z, pf), card0: 1 };
  follow(X, F4X, GY - 230, 520, .6, .12); if (t < H0 + .5) X.lights.push({ type: 'b', x: lerp(-200, 8200, seg(t, WHOLE, H0 + .4)), y: 1300, nx: .92, ny: .38, w: 620, a: 1.15 });
  if (t > H0 + 2.3) X.lights.push({ type: 'b', x: lerp(cc.x - 1300, cc.x + 1300, T(H0 + 2.3, EP.dur - .2, t)), y: cc.y, nx: .9, ny: -.44, w: 220, a: .8 * Math.sin(Math.PI * seg(t, H0 + 2.3, EP.dur - .2)) });
  return fin(cc, { overlay: pf > 0 ? g => drawQuatrefoil(g, lerp(4.3, .8, pf), .3, (o, mk) => holyPlaques(o, t, H0 + 1.1, mk)) : null });
}
function episodeEvents() {
  const ev = [], E = (t, type, o = {}) => ev.push({ t: +t.toFixed(3), type, ...o });
  const K = { keyes: KEYES, four0: FOUR0, throne: THRONE, statue: STATUE, plain: PLAIN, herald: HERALD, horn: HORN, flute: FLUTE, harp: HARP, uplook: UPLOOK, point: POINT, furn: FURN, flames: FLAMES, music: MUSIC, wave: WAVE, menos: MENOS, names: NAMES, fury: FURY, led: LED, before: BEFORE, speak: SPEAK, faces: FACES, fist: FIST, idol: IDOL, order: ORDER, heat: HEAT, burn: BURN, ropes: ROPES, throw: THROW, fallen: FALLEN, rise: RISE, ask: ASK, peak: PEAK, loose: LOOSE, lay4: LAY4, touch: TOUCH, walk: WALK, fourth: FOURTH_, klit: KLIT, out: OUT, hair: HAIR_, look: LOOK, bless: BLESS, names2: NAMES2, angel: ANGEL, whole: WHOLE };
  for (const k in K) E(K[k], k);
  for (let j = 0; j < 3; j++) { E(.25 + j * .45, 'toss', { j }); E(1.15 + j * .45, 'land', { j }); E(THROW + .15 + j * .28, 'toss', { j }); E(THROW + .85 + j * .28, 'land', { j }); }
  E(THROW + .95, 'burst'); E(RISE + .7, 'stand_up'); for (let k = 0; k < 7; k++) E(HEAT + .1 + k * .2, 'heat', { k });
  E(H0, 'push_frame'); E(H0 + 1.65, 'write'); E(H0 + 2.2, 'gild'); E(H0 + 2.5, 'band'); SH.forEach(s => s[0] > 0 && E(s[0], 'cut')); return ev;
}
