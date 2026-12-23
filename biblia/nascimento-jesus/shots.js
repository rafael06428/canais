'use strict';
// O nascimento de Jesus: the shots, locked to the voice. L(i) = line i+1, B(i, k) = start of its k-th subtitle.
// SH: [start, camera(u, t), scene(t, st, X, u)]; X = {lights, pools, night, amb}.
const L = i => TIMING[i];
const B = (i, k) => { const l = TIMING[i], n = l.sub.reduce((s, p) => s + p.length, 0); let t = l.s; for (let j = 0; j < k; j++) t += (l.e - l.s) * l.sub[j].length / n; return t; };
const EP = { title: 'NATAL', ref: 'Lucas 2', dur: +(L(11).e + 6.0).toFixed(2) };
const T = (a, b, t) => ss(seg(t, a, b)), lz = (a, b, u) => Math.exp(lerp(Math.log(a), Math.log(b), u)), mix2 = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k)];
const cy = (z, f = .72, gy = GY) => gy - (f * 1080 - 540) / z;   // camera y that puts the ground at f of the frame height

// ---------------------------------------------------------------- key times
const HOOK = 0, HBURST = 2.25, HFACE = 3.85;
const CAES = L(1).s - .6, DECR = CAES + 1.8, SEAL = DECR + 1.0, HERA = B(1, 1) - .1;
const ROADS = L(2).s - .35, BOOK = ROADS + 2.0, NAZ = B(2, 1) - .05, ROAD1 = B(2, 2) - .1;
const MARYC = L(3).s - .2, FAR = B(3, 1) - .1;
const GATE = L(4).s - .25, STW = GATE + 1.4, BIRTH = B(4, 1) - .1, LIT = BIRTH + 1.2;
const SWAD = L(5).s - .4, LAY = SWAD + 1.5, INNF = B(5, 1) - .1, STX = INNF + 1.5;
const FIELD = L(6).s - .55, SHEEPC = B(6, 1) - .15, WATCH = SHEEPC + 1.2, QUIET = L(6).e + .55;
const APPEAR = L(7).s - .05, GLORY = B(7, 1) - .1, TOUCH = GLORY + .35, FEAR = B(7, 2) - .1;
const SPEAK = L(8).s - .2, LOOKUP = B(8, 1) - .1, JOY = LOOKUP + 1.8, POINT = B(8, 2) - .1, CHRIST = B(8, 3) - .1;
const HOST1 = L(9).s - .5, HOST2 = B(9, 1) - .1, GLORIA = B(9, 2) - .1, PAZ = GLORIA + 2.0;
const RUNS = L(10).s - .2, DOOR = B(10, 1) - .1, FIND = B(10, 2) - .1;
const MARYH = L(11).s - 1.1, WHOLE = B(11, 1) - .1, H0 = L(11).e + 1.2;

// ---------------------------------------------------------------- light
const sunAt = (st, X, x, y, a = .95) => { st.sun = { x, y }; X.lights.push({ type: 'r', x, y, r: 2300, a }); X.pools.push([x, y, 1300, .2]); };
const day = (st, X, x = 1500, y = 480) => { X.night = .04; X.amb = .3; st.dim = .36; st.clouds = 1; sunAt(st, X, x, y); };
const dusk = (st, X, x = 5000, y = 1300) => { X.night = .2; X.amb = .18; st.dim = .5; sunAt(st, X, x, y, .8); };
const night = (st, X, k = 1) => { st.nk = k; X.night = .52 * k; X.amb = .14; st.dim = .7; st.night0 = 1; };
const follow = (X, x, y, r = 620, a = .95, p = .12) => { X.lights.push({ type: 'r', x, y, r, a }); X.pools.push([x, y, r * .7, p]); };
const band = (X, x, y, a = 1, w = 200, nx = .92, ny = -.38) => X.lights.push({ type: 'b', x, y, nx, ny, w, a });
const ring = (X, x, y, t, t0, d, R, a = 1.4, w = 90) => { const u = seg(t, t0, t0 + d); if (u > 0 && u < 1) X.lights.push({ type: 'o', x, y, rad: R * eo(u), w, a: a * (1 - u) }); };
const fireLight = (st, X, t, k = 1) => { st.fire = k; const f = 1 + .12 * Math.sin(t * 13) + .08 * Math.sin(t * 7.3); X.lights.push({ type: 'r', x: FX, y: GY - 60, r: 700 * k, a: .9 * f * k }); X.pools.push([FX, GY - 40, 560 * k, .2 * f * k]); };
const stableLight = (st, X, t, k = 1) => { st.lampOn = k; follow(X, ST + 60, GY - 330, 520, .85 * k, .16 * k); };
const glory = (st, X, t, k = 1) => { st.dim = lerp(st.dim, .14, k); X.lights.push({ type: 'r', x: AX, y: AY - 300, r: 2600, a: 1.1 * k }); X.pools.push([AX, AY - 200, 1500, .2 * k]); X.pools.push([AX, GY - 100, 1400, .2 * k]); };

// ---------------------------------------------------------------- people in motion
const gait = (x, k = 22, j = 0) => ({ step: Math.sin(x / k + j), bob: -Math.abs(Math.cos(x / k + j)) * 2.5 });
const runner = (x, dir = 1, j = 0) => ({ step: 1.25 * Math.sin(x / 15 + j), bob: -Math.abs(Math.cos(x / 15 + j)) * 6, rot: .07 * dir });
const KS = -120;   // shoulder height of a kneeling figure, for lik()
const couple = (x, t, o = {}) => [joseph({ x, y: GY + 10, ...gait(x), staff: true, armF: [.9, .7], ...(o.j || {}) }), mary({ x: x - 150, y: GY + 22, preg: 1, ...gait(x - 150, 22, 1.4), ...(o.m || {}) })];
const caesarSeat = (o = {}) => caesar({ x: KX, y: DY, kneel: 1, ...o });
const SHEP = (t, o = {}) => [shepherd(1, { x: FX + 200, y: GY + 4, dir: -1, armF: [.9, .7], ...(o[1] || {}) }), shepherd(0, { x: FX - 180, y: GY + 16, dir: 1, kneel: 1, staff: false, armF: lik(60, -70, KS), armB: [.3, .5], ...(o[0] || {}) }), shepherd(2, { x: FX - 360, y: GY + 30, dir: 1, kneel: 1, armF: lik(40, -40, KS), armB: [.3, .5], sleep: true, tilt: .3, ...(o[2] || {}) })];
const ANG = (t, o = {}) => angel({ x: AX, y: AY + 10 * Math.sin(t * 1.3), s: 1.7, dir: -1, flying: true, armF: lik(60, -230), armB: lik(10, -150), flap: .3 * Math.sin(t * 1.8), ...o });
const NATIV = (t, o = {}) => [mary({ x: ST - 150, y: GY + 4, dir: 1, kneel: 1, armF: lik(70, -60, KS), armB: lik(40, -70, KS), tilt: .18, ...(o.m || {}) }), joseph({ x: ST - 330, y: GY - 4, dir: 1, staff: true, armF: [.9, .7], tilt: .1, ...(o.j || {}) })];
const passer = (i, x, dir, o = {}) => traveller(i, { x, y: GY + 16 + (i % 3) * 14, dir, ...gait(x, 22, i), ...o });

// ---------------------------------------------------------------- the shot table
const SH = [
  // 1 (hook): night in the fields; the glory of the Lord shines round about the shepherds
  [HOOK, (u) => ({ x: lerp(8640, 8700, u), y: cy(lz(.62, .66, u), .8), z: lz(.62, .66, u), vx: 8800, vz: .7, vy: GY - 500 }), (t, st, X) => { night(st, X); fireLight(st, X, t); st.figs = SHEP(t); }],
  [HBURST, (u) => ({ x: 8820, y: lerp(1420, 1320, eio(u)), z: lz(.58, .54, u), vz: .6 }), (t, st, X) => { night(st, X); fireLight(st, X, t); const k = T(HBURST + .1, HBURST + 1.0, t); glory(st, X, t, k); st.angel = ANG(t, { lay: clamp(k * 1.5), armF: lik(80, -260), armB: lik(-40, -250) }); ring(X, AX, AY - 300, t, HBURST + .1, 1.6, 2200, 1.4, 120); ring(X, AX, AY - 300, t, HBURST + .5, 1.6, 2200, 1.0, 80);
      st.figs = SHEP(t, { 1: { armF: lik(60, -250), wide: true, tilt: -.15 }, 0: { wide: true, tilt: -.2, armF: lik(50, -150, KS) }, 2: { sleep: false, wide: true, tilt: -.2 } }); }],
  [HFACE, (u) => ({ x: FX - 150, y: GY - 150, z: lz(2.7, 2.95, u), vz: 2.5 }), (t, st, X) => { night(st, X); fireLight(st, X, t); glory(st, X, t, 1); follow(X, FX - 150, GY - 250, 500, .9, .14); st.figs = [shepherd(0, { x: FX - 180, y: GY + 16, dir: 1, kneel: 1, staff: false, armF: lik(46, -150, KS), armB: [.3, .5], wide: true, brow: 'fear', tilt: -.25 }), shepherd(2, { x: FX - 360, y: GY + 30, dir: 1, kneel: 1, armF: lik(40, -150, KS), wide: true, tilt: -.2 })]; }],
  // 2: the decree of Caesar Augustus
  [CAES, (u) => ({ x: lerp(800, 860, u), y: cy(lz(1.0, 1.08, u), .78, DY), z: lz(1.0, 1.08, u), vx: 820, vz: 1.0 }), (t, st, X) => { day(st, X, 1500, 380); st.seated = caesarSeat({ armF: lik(70, -190 + 8 * Math.sin(t * 2), -120), mouth: .2 * Math.abs(wob(t, 7)) });
      st.figs = [herald({ x: KX + 330, y: DY + 2, dir: -1, armF: lik(60, -170), kneel: 0 }), scribe({ x: 1150, y: DY + 2, dir: -1, armF: lik(60, -150) })]; }],
  [DECR, (u) => ({ x: lerp(KX + 20, KX + 40, u), y: DY - 400, z: lz(3.0, 3.25, u), vz: 2.2 }), (t, st, X) => { day(st, X, 1500, 380); st.decree = { x: KX, y: DY - 400, k: seg(t, DECR, SEAL - .1), seal: seg(t, SEAL, SEAL + .4) }; band(X, lerp(KX - 600, KX + 600, seg(t, DECR, HERA)), DY - 400, 1.0, 120); }],
  [HERA, (u) => ({ x: lerp(2120, 2180, u), y: cy(1.35, .76), z: 1.35, vz: 1.4 }), (t, st, X) => { day(st, X, 2600, 420); const k = T(HERA, HERA + .6, t);
      st.figs = [herald({ x: HERX, y: GY + 10, dir: 1, scroll: k, scrollW: 170, scrollAt: [70, -160], armF: lik(64, -150), armB: lik(70, -170), mouth: .1 + .35 * Math.abs(wob(t, 8)) }),
        traveller(0, { x: 2140, y: GY + 4, dir: -1 }), traveller(3, { x: 2250, y: GY + 20, dir: -1, armF: lik(30, -200) }), joseph({ x: 2380, y: GY + 8, dir: -1, staff: true, armF: [.9, .7] }), mary({ x: 2480, y: GY + 22, dir: -1, preg: 1 }), traveller(4, { x: 2600, y: GY + 12, dir: -1 })]; }],
  // 3: all went to be taxed, every one into his own city; Joseph went up from Nazareth to Bethlehem
  [ROADS, (u) => ({ x: lerp(3300, 3600, u), y: cy(.72, .76), z: .72, vz: .8 }), (t, st, X) => { day(st, X, 3400, 420); const s = t - ROADS;
      st.figs = [0, 1, 2, 3, 4, 5].map(i => { const d = i % 2 ? -1 : 1, x = 2700 + i * 260 + d * s * 120; return passer(i + 1, x, d); }); }],
  [BOOK, (u) => ({ x: BGATE - 220, y: GY - 300, z: lz(2.6, 2.8, u), vz: 1.9 }), (t, st, X) => { day(st, X, 3400, 420); st.book = { x: BGATE - 220, y: GY - 300, k: seg(t, BOOK, NAZ + .3) }; band(X, lerp(BGATE - 800, BGATE + 400, seg(t, BOOK, NAZ)), GY - 300, .9, 110); }],
  [NAZ, (u, t) => { const x = 2450 + (t - NAZ) * 95; return { x: x + 60, y: cy(1.55, .76), z: 1.55, vx: x - 40, vz: 1.5 }; }, (t, st, X) => { day(st, X, 3000, 420); const x = 2450 + (t - NAZ) * 95; st.figs = couple(x, t, { j: { armF: [1.0, .6] } }).concat([traveller(4, { x: 2120, y: GY + 12, dir: 1, armF: lik(60, -210) })]); }],
  [ROAD1, (u, t) => { const x = 3400 + (t - ROAD1) * 120; return { x: x + 40, y: cy(1.05, .76), z: 1.05, vx: x - 60, vz: 1.0 }; }, (t, st, X) => { day(st, X, 4300, 520); const x = 3400 + (t - ROAD1) * 120; st.figs = couple(x, t); }],
  // 4: with him went Mary, his espoused wife, being great with child
  [MARYC, (u, t) => { const x = 3800 + (t - MARYC) * 60; return { x: x - 120, y: GY - 216, z: lz(3.3, 3.5, u), vz: 3.0 }; }, (t, st, X) => { dusk(st, X, 4800, 1250); st.dim = .4; const x = 3800 + (t - MARYC) * 60; st.figs = couple(x, t, { m: { tilt: -.06 } }); follow(X, x - 120, GY - 230, 400, .8, .12); }],
  [FAR, (u) => ({ x: lerp(4700, 5200, eio(u)), y: cy(.46, .78), z: lz(.46, .44, u), vx: lerp(4800, 5200, u), vz: .5, vy: GY - 520 }), (t, st, X, u) => { dusk(st, X, 5000, 1280); const x = 4300 + (t - FAR) * 110; st.figs = couple(x, t); st.night0 = 1; band(X, lerp(3000, 7000, u), 1500, .8, 400); }],
  // 5: while they were there, her days were accomplished: she brought forth her firstborn son
  [GATE, (u, t) => { const x = 5440 + (t - GATE) * 100; return { x: x + 160, y: cy(lz(1.0, 1.04, u), .76), z: lz(1.0, 1.04, u), vx: x + 80, vz: 1.0 }; }, (t, st, X) => { dusk(st, X, 5300, 1400); X.night = .28; st.dim = .55; st.night0 = 1; const x = 5440 + (t - GATE) * 100; st.figs = couple(x, t); }],
  [STW, (u) => ({ x: lerp(6900, 6960, u), y: cy(.78, .78), z: lz(.78, .82, u), vz: .85 }), (t, st, X) => { night(st, X); stableLight(st, X, t, T(STW, STW + .6, t)); const x = 6600 + (t - STW) * 100; st.figs = couple(x, t); }],
  [BIRTH, (u) => ({ x: ST - 130, y: lerp(GY - 190, GY - 170, u), z: lz(2.2, 2.5, u), vz: 2.2 }), (t, st, X) => { night(st, X); stableLight(st, X, t); const k = T(LIT, LIT + .8, t); st.figs = NATIV(t, { m: { armF: lik(60, -96, KS), armB: lik(56, -84, KS), tilt: .22 } }); st.held = { x: ST - 60, y: GY - 96, s: .78, au: lerp(.6, .05, k) };
      ring(X, ST - 20, GY - 112, t, LIT, 1.4, 600, 1.2, 50); ring(X, ST - 20, GY - 112, t, LIT + .35, 1.4, 600, .8, 36); st.manger = { x: MGX + 60, y: MGY, child: 0 }; }],
  // 6: wrapped in swaddling clothes, laid in a manger, no room in the inn
  [SWAD, (u) => ({ x: ST - 40, y: GY - 110, z: lz(4.6, 5.0, u), vz: 4.2 }), (t, st, X) => { night(st, X); stableLight(st, X, t); st.figs = NATIV(t, { m: { armF: lik(66, -80, KS), armB: lik(60, -70, KS), tilt: .26 } }); st.swaddle = { x: ST - 60, y: GY - 96, k: eo(seg(t, SWAD + .1, LAY - .2)), s: .78 }; follow(X, ST - 40, GY - 120, 300, .8, .1); }],
  [LAY, (u) => ({ x: lerp(MGX - 120, MGX - 80, u), y: GY - 200, z: lz(2.0, 2.15, u), vz: 1.9 }), (t, st, X) => { night(st, X); stableLight(st, X, t); const k = eio(seg(t, LAY + .1, LAY + 1.0)); st.figs = NATIV(t, { m: { armF: mix2(lik(60, -96, KS), lik(110, -60, KS), k), armB: mix2(lik(56, -84, KS), lik(100, -50, KS), k), tilt: .22 + .1 * k } });
      st.manger = { x: MGX + 60, y: MGY, child: k > .97 ? 1 : 0, au: .2 }; if (k <= .97) st.held = { x: lerp(ST - 60, MGX + 64, k), y: lerp(GY - 96, MGY - 168, k), s: lerp(.78, 1, k), au: .2 }; }],
  [INNF, (u) => ({ x: lerp(INN + 260, INN + 300, u), y: cy(1.3, .78), z: 1.3, vx: INN + 260, vz: 1.3 }), (t, st, X) => { night(st, X, .8); st.innDoor = 1; follow(X, INN + 190, GY - 200, 500, .8, .16); const sh = Math.sin((t - INNF) * 9) * T(INNF + .3, INNF + .6, t) * (1 - T(INNF + 1.2, INNF + 1.4, t));
      st.figs = [keeper({ x: INN + 190, y: GY - 2, dir: 1, tilt: .12 * sh, armF: lik(70, -170), armB: [-.1, .3], frown: true }), joseph({ x: INN + 390, y: GY + 12, dir: -1, staff: true, armF: [.9, .7] }), mary({ x: INN + 520, y: GY + 24, dir: -1, preg: 1, tilt: .08 })]; }],
  [STX, (u) => ({ x: lerp(6500, 7300, eio(u)), y: cy(.55, .78), z: .55, vx: lerp(6700, 7300, eio(u)), vz: .6, vy: GY - 520 }), (t, st, X) => { night(st, X); stableLight(st, X, t); st.manger = { x: MGX + 60, y: MGY, child: 1, au: .2 }; st.figs = NATIV(t, { m: { armF: lik(110, -60, KS) } }); }],
  // 7: shepherds abiding in the field, keeping watch over their flock by night
  [FIELD, (u) => ({ x: lerp(7900, 8600, eio(u)), y: cy(.6, .8), z: .6, vx: lerp(8200, 8700, eio(u)), vz: .7, vy: GY - 520 }), (t, st, X) => { night(st, X); fireLight(st, X, t); st.figs = SHEP(t); }],
  [SHEEPC, (u) => ({ x: lerp(FX - 640, FX - 600, u), y: GY - 90, z: lz(2.4, 2.6, u), vz: 2.2 }), (t, st, X) => { night(st, X); fireLight(st, X, t); st.sheepMv = 1; st.figs = SHEP(t).concat([{ sheep: true, x: FX - 650, y: GY + 60, dir: 1, s: 2.0, ph: 1, mv: 1 }, { sheep: true, x: FX - 520, y: GY + 100, dir: -1, s: 1.2, ph: 3, mv: 1 }]); follow(X, FX - 600, GY - 80, 500, .6, .08); }],
  [WATCH, (u) => ({ x: FX + 160, y: lerp(GY - 190, GY - 200, u), z: lz(2.2, 2.35, u), vz: 2.0 }), (t, st, X) => { night(st, X); fireLight(st, X, t); st.figs = SHEP(t, { 1: { tilt: .05 * Math.sin(t * .8) } }); }],
  [QUIET, (u) => ({ x: FX - 200, y: GY - 60, z: lz(3.0, 3.2, u), vz: 2.6 }), (t, st, X) => { night(st, X); fireLight(st, X, t, .7); st.figs = SHEP(t); }],
  // 8: an angel of the Lord came upon them; the glory of the Lord shone round about them; they were sore afraid
  [APPEAR, (u) => ({ x: AX, y: lerp(1320, 1180, eio(u)), z: lz(.64, .6, u), vz: .62 }), (t, st, X) => { night(st, X); fireLight(st, X, t); const k = seg(t, APPEAR + .2, GLORY + .2); st.angel = ANG(t, { lay: k }); follow(X, AX, AY - 250, 700 * k, .9 * k, .1 * k); st.figs = SHEP(t, { 1: { armF: lik(50, -240), wide: k > .4, tilt: -.15 }, 0: { tilt: -.2, wide: k > .4 }, 2: { sleep: k < .5 } }); }],
  [GLORY, (u) => ({ x: AX, y: lerp(1200, 1380, eio(u)), z: lz(.7, .52, eio(u)), vz: .56 }), (t, st, X) => { night(st, X); fireLight(st, X, t); const k = T(TOUCH, TOUCH + 1.2, t); glory(st, X, t, k); st.angel = ANG(t, { armF: lik(80, -260), armB: lik(-40, -250) });
      ring(X, AX, AY - 300, t, TOUCH, 2.2, 2800, 1.5, 120); ring(X, AX, AY - 300, t, TOUCH + .45, 2.2, 2800, 1.1, 80); ring(X, AX, AY - 300, t, TOUCH + .9, 2.2, 2800, .8, 60); st.sheepMv = 1;
      st.figs = SHEP(t, { 1: { armF: lik(36, -232), wide: true, brow: 'fear', tilt: -.15 }, 0: { wide: true, brow: 'fear', tilt: -.2, armF: lik(50, -150, KS) }, 2: { sleep: false, wide: true, tilt: -.2, armF: lik(40, -150, KS) } }); }],
  [FEAR, (u) => ({ x: lerp(FX - 60, FX - 20, u), y: cy(1.5, .76), z: lz(1.5, 1.6, u), vz: 1.5 }), (t, st, X) => { night(st, X); fireLight(st, X, t); glory(st, X, t, 1); const k = T(FEAR, FEAR + .7, t);
      st.figs = [shepherd(1, { x: FX + 200, y: GY + 4, dir: -1, kneel: k, tilt: .3 * k, armF: mix2(lik(36, -232), lik(30, -110, KS), k), armB: lik(20, -120, KS), wide: true, brow: 'fear' }), shepherd(0, { x: FX - 180, y: GY + 16, dir: 1, kneel: 1, staff: false, tilt: .35 * k, armF: lik(36, -130, KS), armB: lik(20, -120, KS), brow: 'fear', wide: true }), shepherd(2, { x: FX - 360, y: GY + 30, dir: 1, kneel: 1, tilt: .4 * k, armF: lik(30, -120, KS), brow: 'fear', wide: true })]; }],
  // 9: "Fear not: I bring you good tidings of great joy; unto you is born a Saviour, which is Christ the Lord"
  [SPEAK, (u) => ({ x: AX - 40, y: AY - 280, z: lz(1.6, 1.7, u), vz: 1.5 }), (t, st, X) => { night(st, X); glory(st, X, t, 1); st.angel = ANG(t, { armF: lik(66, -250), armB: lik(10, -150), mouth: t < B(8, 1) ? .1 + .35 * Math.abs(wob(t, 9)) : 0 }); follow(X, AX, AY - 300, 700, 1.0, .12); }],
  [LOOKUP, (u) => ({ x: FX + 40, y: GY - 200, z: lz(2.0, 2.15, u), vz: 1.9 }), (t, st, X) => { night(st, X); fireLight(st, X, t); glory(st, X, t, 1); const k = T(LOOKUP + .2, LOOKUP + 1.0, t);
      st.figs = [shepherd(1, { x: FX + 200, y: GY + 4, dir: -1, kneel: 1, tilt: lerp(.3, -.25, k), armF: lik(30, -110, KS), armB: lik(20, -120, KS), wide: true }), shepherd(0, { x: FX - 180, y: GY + 16, dir: 1, kneel: 1, staff: false, tilt: lerp(.35, -.25, k), armF: lik(lerp(36, 60, k), lerp(-130, -200, k), KS), wide: true })]; }],
  [JOY, (u) => ({ x: AX + 10, y: AY - 360, z: lz(2.4, 2.6, u), vz: 2.2 }), (t, st, X) => { night(st, X); glory(st, X, t, 1); const k = T(JOY + .1, JOY + .8, t); st.angel = ANG(t, { armF: mix2(lik(66, -250), lik(80, -180), k), armB: mix2(lik(10, -150), lik(-60, -190), k), mouth: .1 + .35 * Math.abs(wob(t, 9)) }); follow(X, AX, AY - 350, 600, 1.0, .12); }],
  [POINT, (u) => ({ x: lerp(8400, 7300, eio(u)), y: cy(lz(.6, .7, u), .78), z: lz(.6, .7, u), vx: lerp(8500, 7100, eio(u)), vz: .7, vy: GY - 520 }), (t, st, X, u) => { night(st, X); glory(st, X, t, 1 - .6 * u); stableLight(st, X, t); fireLight(st, X, t); st.angel = ANG(t, { armF: lik(-90, -200), dir: -1 }); st.manger = { x: MGX + 60, y: MGY, child: 1, au: .3 }; st.figs = NATIV(t, { m: { armF: lik(110, -60, KS) } }).concat(SHEP(t, { 2: { sleep: false } }));
      band(X, lerp(AX, ST, eio(seg(t, POINT + .2, CHRIST))), GY - 600, 1.1, 260, 1, 0); }],
  [CHRIST, (u) => ({ x: MGX + 100, y: MGY - 190, z: lz(3.6, 3.9, u), vz: 3.2 }), (t, st, X) => { night(st, X); stableLight(st, X, t); const k = T(CHRIST + .3, CHRIST + 1.1, t); st.manger = { x: MGX + 60, y: MGY, child: 1, au: lerp(.4, .02, k) }; ring(X, MGX + 118, MGY - 184, t, CHRIST + .3, 1.6, 700, 1.3, 50); ring(X, MGX + 118, MGY - 184, t, CHRIST + .7, 1.6, 700, .9, 36); follow(X, MGX + 118, MGY - 190, 300, 1.0 * k, .1); }],
  // 10: a multitude of the heavenly host praising God: "Glory to God in the highest, and on earth peace"
  [HOST1, (u) => ({ x: AX, y: lerp(1050, 950, u), z: lz(.36, .34, u), vz: .42 }), (t, st, X) => { night(st, X); glory(st, X, t, 1); fireLight(st, X, t); st.host = seg(t, HOST1 + .2, HOST2 + .6) * 1.6; st.angel = ANG(t, { armF: lik(80, -260), armB: lik(-40, -250) }); st.figs = SHEP(t, { 2: { sleep: false, tilt: -.2 }, 0: { tilt: -.2 } }); X.lights.push({ type: 'r', x: AX, y: 700, r: 3000, a: .6 }); }],
  [HOST2, (u) => ({ x: lerp(AX - 1500, AX - 900, u), y: lerp(1020, 900, u), z: 1.0, vx: lerp(AX - 1400, AX - 1000, u), vz: 1.0 }), (t, st, X) => { night(st, X); glory(st, X, t, 1); st.host = 2; follow(X, lerp(AX - 1500, AX - 900, seg(t, HOST2, GLORIA)), 950, 900, 1.0, .1); }],
  [GLORIA, (u) => ({ x: HVX, y: lerp(900, 420, eio(u)), z: lz(.6, .5, u), vz: .62, vy: lerp(1200, 1000, eio(u)) }), (t, st, X) => { night(st, X); glory(st, X, t, 1); st.host = 2; st.angel = ANG(t, { armF: lik(80, -260), armB: lik(-40, -250) }); const k = seg(t, GLORIA + .2, GLORIA + 1.6); st.heaven = { x: HVX, y: HVY, k };
      ring(X, HVX, HVY + 80, t, GLORIA + .6, 2.0, 2400, 1.2, 100); X.lights.push({ type: 'r', x: HVX, y: HVY + 200, r: 2400, a: 1.0 * k }); }],
  [PAZ, (u) => ({ x: lerp(FX - 200, FX - 100, u), y: lerp(1500, cy(.8, .78), eio(u)), z: lz(.6, .8, eio(u)), vx: FX - 150, vz: .8 }), (t, st, X) => { night(st, X); const k = 1 - .7 * seg(t, PAZ, PAZ + 2); glory(st, X, t, k); st.host = 2 * k; st.heaven = { x: HVX, y: HVY, k: 1 }; fireLight(st, X, t); st.figs = SHEP(t, { 1: { kneel: 1, armF: lik(30, -150, KS), tilt: -.1 }, 2: { sleep: false, tilt: -.1 } }); band(X, lerp(7800, 9800, seg(t, PAZ, RUNS)), GY - 200, .8, 300); }],
  // 11: the shepherds came with haste, and found Mary, and Joseph, and the babe lying in a manger
  [RUNS, (u, t) => { const x = 8000 - (t - RUNS) * 420; return { x: x - 160, y: cy(1.2, .76), z: 1.2, vx: x - 60, vz: 1.2 }; }, (t, st, X) => { night(st, X); stableLight(st, X, t); st.manger = { x: MGX + 60, y: MGY, child: 1, au: .2 }; const x = 8000 - (t - RUNS) * 420; st.figs = NATIV(t, { m: { armF: lik(110, -60, KS) } }).concat([0, 1, 2].map(i => shepherd(i, { x: x + i * 150, y: GY + 10 + i * 10, dir: -1, ...runner(x + i * 150, -1, i), staff: i !== 2, armF: [1.2, .3], armB: [-.6, .4] }))); follow(X, x, GY - 200, 600, .5, .06); }],
  [DOOR, (u) => ({ x: lerp(ST + 260, ST + 220, u), y: cy(1.05, .78), z: 1.05, vz: 1.0 }), (t, st, X) => { night(st, X); stableLight(st, X, t); st.manger = { x: MGX + 60, y: MGY, child: 1, au: .15 }; const k = eo(seg(t, DOOR, DOOR + 1.0)), x = lerp(ST + 700, ST + 470, k);
      st.figs = NATIV(t, { m: { armF: lik(110, -60, KS) } }).concat([0, 1, 2].map(i => shepherd(i, { x: x + i * 120, y: GY + 10 + i * 8, dir: -1, ...gait(x * (1 - k) + i * 40, 22, i), staff: i !== 2 }))); }],
  [FIND, (u) => ({ x: lerp(ST + 20, ST + 60, u), y: GY - 210, z: lz(1.5, 1.62, u), vz: 1.45 }), (t, st, X) => { night(st, X); stableLight(st, X, t); st.manger = { x: MGX + 60, y: MGY, child: 1, au: .05 }; follow(X, MGX + 118, MGY - 190, 400, 1.0, .1); const k = T(FIND, FIND + .8, t);
      st.figs = NATIV(t, { m: { armF: lik(110, -60, KS) } }).concat([shepherd(1, { x: ST + 300, y: GY + 6, dir: -1, kneel: k, tilt: .1, armF: lik(40, -150, -168 + 48 * k), armB: [.3, .4] }), shepherd(0, { x: ST + 440, y: GY + 12, dir: -1, kneel: k, staff: false, armF: lik(50, -130, -168 + 48 * k), tilt: .12 }), shepherd(2, { x: ST + 560, y: GY + 16, dir: -1, staff: false, armF: lik(60, -200), wide: true })]); }],
  // 12: Mary kept all these things, and pondered them in her heart
  [MARYH, (u) => ({ x: ST - 110, y: GY - 150, z: lz(3.2, 3.5, u), vz: 2.9 }), (t, st, X) => { night(st, X); stableLight(st, X, t); st.manger = { x: MGX + 60, y: MGY, child: 1, au: .05 }; const k = T(MARYH + .4, MARYH + 1.3, t); st.figs = NATIV(t, { m: { armF: mix2(lik(110, -60, KS), lik(20, -110, KS), k), tilt: .2 } }); follow(X, ST - 100, GY - 180, 300, .8, .1); }],
  [WHOLE, null, null],
];
function shotIdx(t) { let i = 0; while (i < SH.length - 1 && t >= SH[i + 1][0]) i++; return i; }
function shot(t) {
  const si = shotIdx(t), t0 = SH[si][0], t1 = si < SH.length - 1 ? SH[si + 1][0] : EP.dur, u = seg(t, t0, t1), st = { t, dim: .35 }, X = { lights: [], pools: [], night: 0, amb: .3 }, card = si === SH.length - 1;
  const fin = (cc, extra = {}) => { const q = { r: 0, ...cc }; if (VERT) { if (cc.vx !== undefined) q.x = cc.vx; if (cc.vy !== undefined) q.y = cc.vy; q.z = cc.vz !== undefined ? cc.vz : cc.card0 ? q.z : q.z * 1.2; } return { c: q, st, amb: X.amb, lights: X.lights, pools: X.pools, night: X.night, ...extra }; };
  if (!card) { SH[si][2](t, st, X, u); return fin(SH[si][1](u, t)); }
  // the whole painting, told at once: the decree, the road, the stable, the shepherds and the angel; then the holy card: the child in the manger
  night(st, X, .8); st.dim = .45; st.night0 = 1; stableLight(st, X, t); fireLight(st, X, t);
  const pf = eio(seg(t, H0, H0 + 1.1)), w = eio(seg(t, WHOLE, H0));
  st.manger = { x: MGX + 60, y: MGY, child: 1, au: lerp(.2, .02, pf) };
  st.seated = pf < .9 ? caesarSeat({ armF: lik(70, -190, -120) }) : null;
  st.angel = pf < .9 ? ANG(t, { armF: lik(66, -250) }) : null;
  st.figs = [...NATIV(t, { m: { armF: lik(20, -110, KS) } }), ...(pf < .9 ? [...couple(4200, 0), ...SHEP(t, { 2: { sleep: false } }), herald({ x: HERX, y: GY + 10, dir: 1, scroll: 1, scrollW: 170, scrollAt: [70, -160], armF: lik(64, -150), armB: lik(70, -170) })] : [])];
  const ca = VERT ? { x: lerp(6900, 6900, w), y: lerp(1700, 1300, w), z: lz(1.0, .7, w) } : { x: lerp(7000, 5400, w), y: lerp(1750, 1250, w), z: lz(.5, .3, w) }, cb = { x: MGX + 100, y: MGY - 170, z: lerp(1.5, 1.56, seg(t, H0 + 1.1, EP.dur)) };
  const cc = { x: lerp(ca.x, cb.x, pf), y: lerp(ca.y, cb.y, pf), z: lz(ca.z, cb.z, pf), card0: 1 };
  if (t < H0 + .5) band(X, lerp(-200, 11000, seg(t, WHOLE, H0 + .4)), 1600, 1.15, 620, .92, .38);
  if (t > H0 + 2.3) band(X, lerp(cc.x - 1300, cc.x + 1300, T(H0 + 2.3, EP.dur - .2, t)), cc.y, .8 * Math.sin(Math.PI * seg(t, H0 + 2.3, EP.dur - .2)), 220);
  return fin(cc, { overlay: pf > 0 ? g => drawQuatrefoil(g, lerp(4.3, .8, pf), .3, (o, mk) => holyPlaques(o, t, H0 + 1.1, mk)) : null });
}
function episodeEvents() {
  const ev = [], E = (t, type, o = {}) => ev.push({ t: +t.toFixed(3), type, ...o });
  const K = { hburst: HBURST, hface: HFACE, caes: CAES, decr: DECR, seal: SEAL, hera: HERA, roads: ROADS, book: BOOK, naz: NAZ, road1: ROAD1, maryc: MARYC, far: FAR, gate: GATE, stw: STW, birth: BIRTH, lit: LIT, swad: SWAD, lay: LAY, innf: INNF, stx: STX, field: FIELD, sheepc: SHEEPC, watch: WATCH, quiet: QUIET, appear: APPEAR, glory: GLORY, touch: TOUCH, fear: FEAR, speak: SPEAK, lookup: LOOKUP, joy: JOY, point: POINT, christ: CHRIST, host1: HOST1, host2: HOST2, gloria: GLORIA, paz: PAZ, runs: RUNS, door: DOOR, find: FIND, maryh: MARYH, whole: WHOLE };
  for (const k in K) E(K[k], k);
  E(H0, 'push_frame'); E(H0 + 1.65, 'write'); E(H0 + 2.2, 'gild'); E(H0 + 2.5, 'band'); SH.forEach(s => s[0] > 0 && E(s[0], 'cut')); return ev;
}
