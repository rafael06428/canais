'use strict';
// O filho pródigo: the shots, locked to the voice. L(i) = line i+1, B(i, k) = start of its k-th subtitle.
// SH: [start, camera(u, t), scene(t, st, X, u)]; X = {lights, pools, night, amb}.
const L = i => TIMING[i];
const B = (i, k) => { const l = TIMING[i], n = l.sub.reduce((s, p) => s + p.length, 0); let t = l.s; for (let j = 0; j < k; j++) t += (l.e - l.s) * l.sub[j].length / n; return t; };
const EP = { title: 'PRÓDIGO', ref: 'Lucas 15', dur: +(L(10).e + 6.0).toFixed(2) };
const T = (a, b, t) => ss(seg(t, a, b)), lz = (a, b, u) => Math.exp(lerp(Math.log(a), Math.log(b), u)), mix2 = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k)];
const cy = (z, f = .72, gy = GY) => gy - (f * 1080 - 540) / z;   // camera y that puts the ground at f of the frame height

// ---------------------------------------------------------------- key times
const HOOK = 0, KEYES = 1.75, RUN0 = B(0, 1) - .15;
const HOME = L(1).s - .6, ASKS = B(1, 1) - .1, SAD = B(1, 2) + 1.3;
const COINS = L(2).s - .3, GIVE = B(2, 0) + 1.1, LEAVE = B(2, 1) + .9, ROAD = B(2, 2) - .1;
const FEAST = L(3).s - .4, THROW = B(3, 0) + 1.0, DANCE = B(3, 1) - .1;
const EMPTY = L(4).s - .5, FAMINE = B(4, 1) - .1, NEED = B(4, 2) - .1;
const SENT = L(5).s - .4, FIELD = B(5, 0) + 1.2, TROUGH = B(5, 1) - .1, LOOKS = B(5, 2) - .1, NONE = B(5, 3) - .1;
const SELF = L(6).s - .6, MEMORY = B(6, 1) - .1, HUNGER = B(6, 2) - .1;
const RISE = L(7).s - .3, SKY = B(7, 1) - .1, UNWORTHY = B(7, 2) - .1;
const WAY = L(8).s - 1.2, SEES = B(8, 1) - .1, FAR = SEES + 1.45, COMP = B(8, 2) - .1, RUN = B(8, 3) - .35, PEAK = B(8, 3) + 1.25, TOUCH = PEAK + .35;
const SERV = L(9).s - .6, ROBE = B(9, 1) - .1, RINGT = B(9, 2) - .1, SANDAL = RINGT + 1.55, FEASTH = B(9, 3) - .1;
const WORDS = L(10).s - .5, WHOLE = B(10, 1) - .1, H0 = L(10).e + 1.2;

// ---------------------------------------------------------------- light
const sunAt = (st, X, x, y, a = .95, k = 1) => { st.sun = { x, y, k }; X.lights.push({ type: 'r', x, y, r: 2300, a }); X.pools.push([x, y, 1300, .2]); };
const day = (st, X, x = 1300, y = 520) => { X.night = .04; X.amb = .3; st.dim = .36; sunAt(st, X, x, y); };
const dusk = (st, X, x = 3950, y = 1380) => { X.night = .2; X.amb = .18; st.dim = .5; st.gdim = .55; sunAt(st, X, x, y, .8, .8); };
const famine = (st, X, k = 1) => { st.famine = k; X.night = .3; X.amb = .14; st.dim = .62; };
const evening = (st, X) => { X.night = .3; X.amb = .2; st.dim = .5; st.lamps = 1; st.gdim = .4; for (const x of [700, 900, 1100, 1300]) { X.lights.push({ type: 'r', x, y: GY - 350, r: 520, a: .7 * (1 + .1 * Math.sin(st.t * 11 + x)) }); X.pools.push([x, GY - 300, 420, .18]); } };
const follow = (X, x, y, r = 620, a = .95, p = .12) => { X.lights.push({ type: 'r', x, y, r, a }); X.pools.push([x, y, r * .7, p]); };
const band = (X, x, y, a = 1, w = 200, nx = .92, ny = -.38) => X.lights.push({ type: 'b', x, y, nx, ny, w, a });
const ring = (X, x, y, t, t0, d, R, a = 1.4, w = 90) => { const u = seg(t, t0, t0 + d); if (u > 0 && u < 1) X.lights.push({ type: 'o', x, y, rad: R * eo(u), w, a: a * (1 - u) }); };

// ---------------------------------------------------------------- people in motion
const gait = (x, k = 22, j = 0) => ({ step: Math.sin(x / k + j), bob: -Math.abs(Math.cos(x / k + j)) * 2.5 });
const runner = (x, dir = 1) => ({ step: 1.25 * Math.sin(x / 15), bob: -Math.abs(Math.cos(x / 15)) * 6, rot: .07 * dir, blow: 1, flap: x / 9 });
const fatherAt = (x, o = {}) => father({ x, y: GY + 10, ...o });
const SONX = 1830, ELDX = 1990;
const START = (t, o = {}) => [fatherAt(1660, { dir: 1, armF: [.5, .7], ...(o.f || {}) }), son({ x: SONX, y: GY + 16, dir: -1, ...(o.s || {}) }), elder({ x: ELDX, y: GY - 4, ...(o.e || {}) })];
const passer = (i, x, dir, o = {}) => reveler(i + 4, { x, y: GY + 30, dir, ...gait(x, 22, i), armF: [.3, .4], ...o });

// ---------------------------------------------------------------- the shot table
const SH = [
  // 1 (hook): far off on the road at dusk; the father's eyes; he runs
  [HOOK, (u) => ({ x: lerp(2520, 2580, u), y: cy(lz(.74, .8, u), .74), z: lz(.74, .8, u), vx: 2520, vz: .82, vy: GY - 250 }), (t, st, X) => { dusk(st, X); const x = 3420 - (t - HOOK) * 40; st.figs = [son({ look: 'rag', x, y: GY + 10, dir: -1, ...gait(x), tilt: .2 }), fatherAt(1600, { dir: 1, armF: lik(30, -214, -168), armB: [-.1, .3] })]; follow(X, 1600, GY - 220, 400, .6, .1); }],
  [KEYES, (u) => ({ x: 1612, y: GY - 226, z: lz(4.0, 4.4, u), vz: 3.6 }), (t, st, X) => { dusk(st, X); const k = T(KEYES + .2, KEYES + .8, t); st.figs = [fatherAt(1600, { dir: 1, wide: k > .3, armF: mix2(lik(30, -214), lik(40, -120), k), tilt: -.06 * k, mouth: .2 * k })]; follow(X, 1700, GY - 240, 500, .7, .14); }],
  [RUN0, (u, t) => { const x = 1700 + (t - RUN0) * 300; return { x: x + 120, y: cy(1.6, .74), z: 1.6, vx: x + 40, vz: 1.5 }; }, (t, st, X) => { dusk(st, X); const x = 1700 + (t - RUN0) * 300; st.figs = [fatherAt(x, { dir: 1, ...runner(x), armF: [1.2, .3], armB: [-.6, .4], mouth: .15 })]; }],
  // 2: a man had two sons; "give me my share"
  [HOME, (u) => ({ x: lerp(1500, 1560, u), y: cy(lz(.92, .98, u), .74), z: lz(.92, .98, u), vx: 1760, vz: 1.0 }), (t, st, X) => { day(st, X, 2600, 600); st.figs = START(t, { s: { armF: [.5, .5] } }); for (const S of WD.sheep) S.y = S.y; }],
  [ASKS, (u) => ({ x: lerp(1760, 1780, u), y: cy(2.4, .76), z: 2.4, vx: 1780, vz: 2.2 }), (t, st, X) => { day(st, X, 2600, 600); const k = T(ASKS + .2, ASKS + .8, t); st.figs = START(t, { s: { armF: mix2([.3, .4], lik(80, -150), k), mouth: t < L(1).e ? .1 + .4 * Math.abs(wob(t, 9)) : 0, tilt: -.05 } }); }],
  [SAD, (u) => ({ x: 1676, y: GY - 222, z: lz(3.8, 4.1, u), vz: 3.6 }), (t, st, X) => { day(st, X, 2600, 600); st.figs = START(t, { f: { frown: true, brow: 'fear', tilt: .1 }, s: { armF: lik(80, -150) } }); follow(X, 1680, GY - 230, 300, .5, .06); }],
  // 3: the father divides the goods; the son gathers all and leaves
  [COINS, (u) => ({ x: 1770, y: GY - 40, z: lz(3.1, 3.4, u), vz: 3.0 }), (t, st, X) => { day(st, X, 2600, 600); st.dim = .45; const s = t - COINS; st.chest = { x: 1700, y: GY + 40, open: 1, n: 12 }; st.purse = { x: 1830, y: GY + 30, s: 1.6, full: clamp(s / 1.2), open: 1 };
      st.coins = [0, 1, 2, 3, 4].map(i => { const u = ((s * 1.4 + i / 5) % 1); return { x: lerp(1720, 1828, u), y: GY - 60 - 90 * Math.sin(Math.PI * u) + 40 * u, r: 11, spin: s * 9 + i }; }); band(X, lerp(1550, 1950, seg(t, COINS, GIVE)), GY - 40, 1.2, 70); }],
  [GIVE, (u) => ({ x: lerp(1730, 1750, u), y: cy(2.2, .76), z: 2.2, vz: 2.1 }), (t, st, X) => { day(st, X, 2600, 600); const k = T(GIVE + .2, GIVE + .9, t); st.figs = [fatherAt(1660, { dir: 1, armF: lik(lerp(60, 74, k), -120) }), son({ x: SONX - 40, y: GY + 16, dir: -1, armF: lik(lerp(40, 70, k), -120), purse: k > .9 ? 1 : 0 })]; if (k <= .9) st.purse = { x: lerp(1722, 1740, k), y: GY - 100, s: 1, full: 1 }; }],
  [LEAVE, (u, t) => { const x = 1640 + (t - LEAVE) * 150; return { x: x + 140, y: cy(1.5, .74), z: 1.5, vx: x + 60, vz: 1.5 }; }, (t, st, X) => { day(st, X, 2600, 600); const x = 1640 + (t - LEAVE) * 150; st.figs = [son({ x, y: GY + 16, dir: 1, ...gait(x), purse: 1, armF: [.5, .5] }), fatherAt(1540, { dir: 1, armF: [.9, .6], frown: true })]; }],
  [ROAD, (u) => ({ x: lerp(2500, 3300, eio(u)), y: cy(.55, .74), z: .55, vx: lerp(2700, 3300, eio(u)), vz: .56, vy: GY - 400 }), (t, st, X, u) => { day(st, X, 4800, 560); const x = 2600 + (t - ROAD) * 260; st.figs = [son({ x, y: GY + 16, dir: 1, ...gait(x), purse: 1 }), fatherAt(1560, { dir: 1, armF: [.9, .6] })]; band(X, lerp(1000, 5000, u), 1500, .8, 400); }],
  // 4: the far country: he wasted it all
  [FEAST, (u) => ({ x: lerp(CX - 60, CX + 40, u), y: cy(lz(1.05, 1.12, u), .76), z: lz(1.05, 1.12, u), vz: 1.25 }), (t, st, X) => { X.night = .22; X.amb = .2; st.dim = .45; st.cityLit = 1; for (const x of [6400, 6900]) follow(X, x, GY - 400, 700, .9, .16); st.feastFar = feastFar(t, 1); }],
  [THROW, (u) => ({ x: CX + 20, y: GY - 150, z: lz(3.2, 3.5, u), vz: 3.0 }), (t, st, X) => { X.night = .22; X.amb = .2; st.dim = .45; st.cityLit = 1; follow(X, CX, GY - 300, 600, 1.0, .16); st.feastFar = feastFar(t, 1); const s = t - THROW;
      st.coins = Array.from({ length: 9 }, (_, i) => { const d = i * .09, u = clamp((s - d) / .5), x = CX - 10 + (h2(i, 1) - .5) * 260 * u, top = GY - 104; return { x, y: u < 1 ? lerp(GY - 230, top, u * u) - 30 * Math.sin(Math.PI * u) : top - 2, r: 12, spin: u < 1 ? s * 14 + i : 1.2 + i * .3 }; }).filter((c, i) => s > i * .09); }],
  [DANCE, (u, t) => ({ x: lerp(CX - 40, CX + 10, u), y: cy(2.0, .8), z: 2.0, vz: 1.9 }), (t, st, X) => { X.night = .22; X.amb = .2; st.dim = .45; st.cityLit = 1; follow(X, CX, GY - 300, 600, 1.0, .16); st.feastFar = feastFar(t, 1); }],
  // 5: all spent; a famine; he began to be in want
  [EMPTY, (u) => ({ x: CX + 10, y: GY - 170, z: lz(3.6, 3.9, u), vz: 3.3 }), (t, st, X) => { X.night = .26; X.amb = .16; st.dim = .55; st.famine = .2; st.cityLit = 1; follow(X, CX, GY - 300, 500, .8, .1); const s = t - EMPTY, k = T(EMPTY + .1, EMPTY + .6, t); st.feastFar = [son({ x: CX - 40, y: GY - 6, dir: 1, armF: lik(80, -170 + 30 * (1 - k)), wide: true, brow: 'fear' })];
      st.purse = { x: CX + 46, y: GY - 210 + 20 * (1 - k), s: 1.4, full: .2, open: 1 }; const cu = clamp((s - .9) / .45); if (s > .9) st.coins = [{ x: CX + 46, y: lerp(GY - 220, GY - 106, cu * cu), r: 12, spin: cu < 1 ? s * 12 : 1.3 }]; }],
  [FAMINE, (u) => ({ x: lerp(7300, 7500, u), y: cy(lz(.56, .6, u), .74), z: lz(.56, .6, u), vx: 7500, vz: .7 }), (t, st, X) => { famine(st, X); const x = 7000 + (t - FAMINE) * 60; st.figs = [son({ look: 'rag', x, y: GY + 16, dir: 1, ...gait(x), tilt: .2 })]; st.pigs = false; follow(X, x, GY - 200, 500, .5, .08); }],
  [NEED, (u, t) => { const x = 7300 + (t - NEED) * 60; return { x: x + 80, y: cy(2.1, .76), z: 2.1, vx: x + 20, vz: 2.0 }; }, (t, st, X) => { famine(st, X); const x = 7300 + (t - NEED) * 60; st.figs = [son({ look: 'rag', x, y: GY + 16, dir: 1, ...gait(x, 30), tilt: .22, armF: lik(30, -110), armB: [.3, .5], brow: 'fear' })]; st.pigs = false; follow(X, x + 60, GY - 200, 500, .6, .08); }],
  // 6: sent to feed swine; the carob pods; no one gave him
  [SENT, (u) => ({ x: lerp(7590, 7620, u), y: cy(1.9, .76), z: 1.9, vx: 7600, vz: 1.8 }), (t, st, X) => { famine(st, X, .8); follow(X, 7600, GY - 220, 600, .6, .1); const k = T(SENT + .3, SENT + .9, t); st.figs = [citizen({ x: 7470, y: GY + 10, dir: 1, armF: mix2([.4, .5], [1.6, .05], k), mouth: .1 + .3 * Math.abs(wob(t, 8)) }), son({ look: 'rag', x: 7720, y: GY + 20, dir: -1, tilt: .25 * k, armF: [.2, .3] })]; }],
  [FIELD, (u) => ({ x: lerp(8560, 8640, u), y: cy(lz(1.2, 1.28, u), .74), z: lz(1.2, 1.28, u), vz: 1.2 }), (t, st, X) => { famine(st, X); follow(X, 8500, GY - 200, 700, .6, .1); st.figs = [son({ look: 'rag', x: 8300, y: GY + 20, dir: 1, staff: true, armF: [.9, .7], tilt: .15 })]; }],
  [TROUGH, (u) => ({ x: lerp(8700, 8740, u), y: GY - 80, z: lz(2.5, 2.7, u), vz: 2.3 }), (t, st, X) => { famine(st, X); follow(X, 8720, GY - 120, 500, .8, .1); }],
  [LOOKS, (u) => ({ x: 8496, y: GY - 210, z: lz(3.8, 4.2, u), vz: 3.3 }), (t, st, X) => { famine(st, X); follow(X, 8560, GY - 200, 400, .7, .1); const k = T(LOOKS + .5, LOOKS + 1.6, t); st.figs = [son({ look: 'rag', x: 8470, y: GY + 10, dir: 1, tilt: .32, wide: true, armF: lik(70, lerp(-130, -70, k)) })]; st.podsF = [[8540 + 18 * k, GY - 70 + 10 * k, 1, .6]]; }],
  [NONE, (u) => ({ x: lerp(8020, 7980, u), y: cy(1.35, .74), z: 1.35, vx: 8080, vz: 1.4 }), (t, st, X) => { famine(st, X); follow(X, 8120, GY - 200, 600, .5, .08); st.seat = [8120, GY + 30]; st.figs = [son({ look: 'rag', x: 8120, y: GY - 14, dir: 1, kneel: 1, tilt: .3, armF: lik(40, -40), armB: [.3, .5] }), passer(0, 7760 - (t - NONE) * 90, -1), passer(1, 7880 - (t - NONE) * 90, -1, { tilt: -.1 })]; }],
  // 7: he came to himself
  [SELF, (u) => ({ x: 8156, y: GY - 150, z: lz(3.0, 3.3, u), vz: 2.8 }), (t, st, X) => { famine(st, X); st.seat = [8120, GY + 30]; const k = T(SELF + .5, SELF + 1.6, t); st.figs = [son({ look: 'rag', x: 8120, y: GY - 14, dir: 1, kneel: 1, tilt: lerp(.3, -.12, k), wide: k > .5, armF: lik(40, -40), armB: [.3, .5] })]; band(X, lerp(7800, 8500, seg(t, SELF, MEMORY)), GY - 200, .9 * k, 140); }],
  [MEMORY, (u) => ({ x: lerp(1180, 1260, u), y: cy(lz(1.0, 1.06, u), .74), z: lz(1.0, 1.06, u), vz: 1.05 }), (t, st, X) => { day(st, X, 2300, 560); st.figs = [0, 1, 2].map(i => { const x = 1100 + i * 220 + (t - MEMORY) * 70; return servant(i, { x, y: GY + 20 + i * 10, ...gait(x, 22, i), basket: true, armB: [.4, -.9] }); }).concat([fatherAt(1680, { dir: -1 })]); }],
  [HUNGER, (u) => ({ x: 8144, y: GY - 166, z: lz(3.7, 4.0, u), vz: 3.2 }), (t, st, X) => { famine(st, X); st.seat = [8120, GY + 30]; st.figs = [son({ look: 'rag', x: 8120, y: GY - 14, dir: 1, kneel: 1, tilt: .05, brow: 'fear', mouth: .1 + .3 * Math.abs(wob(t, 8)), armF: lik(20, -110, -120), armB: [.3, .5] })]; follow(X, 8140, GY - 160, 300, .6, .08); }],
  // 8: "I will arise and go to my father"
  [RISE, (u) => ({ x: 8140, y: lerp(GY - 170, GY - 220, u), z: 2.1, vz: 2.0 }), (t, st, X) => { famine(st, X); st.seat = [8120, GY + 30]; const k = T(RISE + .5, RISE + 1.5, t); st.figs = [son({ look: 'rag', x: 8120 + 30 * k, y: GY - 14 + 34 * k, dir: 1, kneel: 1 - k, tilt: -.1 * k, armF: mix2(lik(40, -40), [.4, .5], k) })]; follow(X, 8140, GY - 220, 500, .7, .1); }],
  [SKY, (u) => ({ x: 8200, y: lerp(GY - 230, GY - 300, eio(u)), z: lz(2.0, 1.6, eio(u)), vz: 1.7 }), (t, st, X, u) => { famine(st, X, .7); X.night = .26; st.figs = [son({ look: 'rag', x: 8160, y: GY + 20, dir: 1, tilt: -.3, armF: [1.6, .2], armB: [1.3, .3], wide: true })]; band(X, 8180, lerp(GY, 600, u), 1.0, 220, 0, 1); }],
  [UNWORTHY, (u, t) => { const x = 8120 - (t - UNWORTHY) * 110; return { x: x - 100, y: cy(1.8, .75), z: 1.8, vx: x - 40, vz: 1.7 }; }, (t, st, X) => { famine(st, X, .7); const x = 8120 - (t - UNWORTHY) * 110; st.figs = [son({ look: 'rag', x, y: GY + 20, dir: -1, ...gait(x), tilt: .25 })]; follow(X, x, GY - 200, 500, .6, .08); }],
  // 9: he arose and came; the father saw him, ran, fell on his neck and kissed him
  [WAY, (u) => ({ x: lerp(2800, 2700, u), y: cy(.6, .74), z: .6, vx: 2900, vz: .55, vy: GY - 330 }), (t, st, X) => { dusk(st, X); const x = 3900 - (t - WAY) * 170; st.figs = [son({ look: 'rag', x, y: GY + 10, dir: -1, ...gait(x), tilt: .2 }), fatherAt(1600, { dir: 1, armF: [.4, .5] })]; }],
  [SEES, (u) => ({ x: lerp(1630, 1650, u), y: cy(2.3, .76), z: 2.3, vz: 2.2 }), (t, st, X) => { dusk(st, X); const k = T(SEES + .2, SEES + .7, t); st.figs = [fatherAt(1600, { dir: 1, armF: mix2([.4, .5], lik(30, -214), k), wide: k > .5 })]; follow(X, 1700, GY - 240, 500, .7, .12); }],
  [FAR, (u) => ({ x: lerp(3080, 3060, u), y: cy(1.25, .74), z: 1.25, vz: 1.3 }), (t, st, X) => { dusk(st, X); const x = 3160 - (t - FAR) * 60; st.figs = [son({ look: 'rag', x, y: GY + 10, dir: -1, ...gait(x), tilt: .25 })]; }],
  [COMP, (u) => ({ x: 1612, y: GY - 226, z: lz(4.3, 4.7, u), vz: 3.8 }), (t, st, X) => { dusk(st, X); const k = T(COMP + .3, COMP + 1.2, t); st.figs = [fatherAt(1600, { dir: 1, armF: lik(lerp(30, 50, k), lerp(-214, -150, k)), tilt: -.08, wide: true })]; st.tear = [1617, GY - 212, k]; follow(X, 1700, GY - 240, 500, .8, .14); }],
  [RUN, (u, t) => { const x = 1680 + (t - RUN) * 420; return { x: x + 160, y: cy(1.55, .74), z: 1.55, vx: x + 60, vz: 1.45 }; }, (t, st, X) => { dusk(st, X); const x = 1680 + (t - RUN) * 420, sx = 2560 - (t - RUN) * 60; st.figs = [fatherAt(x, { dir: 1, ...runner(x), armF: [1.4, .2], armB: [1.0, .3], mouth: .2 }), son({ look: 'rag', x: sx, y: GY + 18, dir: -1, ...gait(sx), tilt: .2 })]; }],
  [PEAK, (u, t) => ({ x: EMB + 10, y: lerp(GY - 150, GY - 170, u), z: lz(2.25, 2.6, eio(u)), vz: 2.2, vy: GY - 200 }), (t, st, X) => { dusk(st, X); st.dim = lerp(.5, .22, T(TOUCH, TOUCH + 1.2, t)); const k = T(PEAK, PEAK + .5, t); st.figs = embrace(t, k);
      ring(X, EMB + 20, GY - 220, t, TOUCH, 1.8, 1300, 1.4, 90); ring(X, EMB + 20, GY - 220, t, TOUCH + .4, 1.8, 1300, 1.1, 60); ring(X, EMB + 20, GY - 220, t, TOUCH + .8, 1.8, 1300, .8, 50); follow(X, EMB + 20, GY - 220, lerp(200, 900, T(TOUCH, TOUCH + 1.4, t)), .9 * T(TOUCH, TOUCH + .5, t), .16); }],
  // 10: the best robe, a ring, sandals; let us feast
  [SERV, (u) => ({ x: lerp(2120, 2080, u), y: cy(1.25, .75), z: 1.25, vx: 2200, vz: 1.3 }), (t, st, X) => { dusk(st, X); st.dim = .3; const k = T(SERV + .3, SERV + .9, t); st.figs = [son({ look: 'rag', x: EMB - 40, y: GY + 18, dir: 1, tilt: .1 }), fatherAt(EMB + 50, { dir: -1, armF: mix2([.4, .5], [2.4, .3], k), mouth: .1 + .35 * Math.abs(wob(t, 8)) })]
      .concat([0, 1].map(i => { const x = 1560 + (t - SERV) * 260 + i * 90; return servant(i, { x, y: GY + 30 + i * 12, ...runner(x), blow: 0 }); })); }],
  [ROBE, (u) => ({ x: EMB - 20, y: cy(2.2, .76), z: 2.2, vz: 2.1 }), (t, st, X) => { dusk(st, X); st.dim = .3; const k = seg(t, ROBE + .4, ROBE + 2.2); st.figs = [son({ look: 'rag', x: EMB - 40, y: GY + 18, dir: 1, tilt: .05 }), servant(0, { x: EMB - 190, y: GY + 26, dir: 1, armF: lik(90, -170), armB: lik(80, -190) }), fatherAt(EMB + 70, { dir: -1, armF: [.6, .5] })];
      if (k > 0) st.figs.push(son({ look: 'robe', x: EMB - 40, y: GY + 18.5, dir: 1, tilt: .05, lay: k })); follow(X, EMB - 40, GY - 200, 400, .9 * k, .1); }],
  [RINGT, (u) => ({ x: EMB + 60, y: GY - 880, z: lz(2.1, 2.3, u), vx: EMB + 100, vz: 2.3 }), (t, st, X) => { dusk(st, X); st.dim = .25; const k = seg(t, RINGT + .3, RINGT + 1.1); st.ring = { x: EMB, y: GY - 880, k }; follow(X, EMB + 60, GY - 900, 400, 1.1 * T(RINGT + .9, RINGT + 1.3, t), .1); }],
  [SANDAL, (u) => ({ x: EMB - 40, y: GY - 60, z: lz(3.3, 3.5, u), vz: 3.0 }), (t, st, X) => { dusk(st, X); st.dim = .3; const k = T(SANDAL + .3, SANDAL + 1.0, t); st.figs = [son({ look: 'robe', x: EMB - 40, y: GY + 18, dir: 1, sandals: k > .5 }), servant(1, { x: EMB + 60, y: GY + 40, dir: -1, kneel: 1, armF: lik(80, -60 + 6 * Math.sin(t * 9), -120), armB: lik(60, -50, -120) })]; follow(X, EMB - 40, GY - 40, 300, .8, .08); }],
  [FEASTH, (u) => ({ x: lerp(1060, 1000, u), y: cy(lz(.95, 1.0, u), .76), z: lz(.95, 1.0, u), vz: 1.05 }), (t, st, X) => { evening(st, X); st.feastHome = feastHome(t); st.figs = dancers(t); }],
  // 11: "this my son was dead, and is alive again"
  [WORDS, (u) => ({ x: lerp(1000, 1010, u), y: cy(2.2, .8, GY - 40), z: 2.2, vz: 2.0 }), (t, st, X) => { evening(st, X); st.feastHome = feastHome(t, 1); follow(X, 1000, GY - 300, 400, .7, .12); }],
  [WHOLE, null, null],
];
function feastFar(t, rich) {   // behind the table: revelers, the son with a cup, a dancer with a tambourine
  const out = [-260, -150, 160, 270].map((dx, i) => reveler(i, { x: CX + dx, y: GY - 6 - (i % 2) * 6, dir: dx < 0 ? 1 : -1, armF: i % 2 ? lik(60, -200 + 10 * Math.sin(t * 3 + i)) : [.6, 1.0], mouth: .1 + .3 * Math.abs(wob(t, 6, i)), after: i % 2 ? (g, r) => cupIn(g, r) : null }));
  out.push(son({ x: CX - 20, y: GY - 2, dir: 1, armF: lik(56, -250 + 8 * Math.sin(t * 4)), mouth: .25 + .2 * Math.abs(wob(t, 5)), cup: 1, hat: 'wreath', tilt: -.12 }));
  out.push(reveler(5, { x: CX + 380, y: GY + 60, dir: -1, tambourine: true, armF: lik(60, -230 + 30 * Math.sin(t * 6)), armB: [1.2 + .4 * Math.sin(t * 6), .3], ...gait(t * 120), rot: .08 * Math.sin(t * 3) }));
  return out;
}
function embrace(t, k) {   // the father falls on his son's neck and kisses him
  const fx = lerp(EMB + 160, EMB + 52, eo(k)), sw = .02 * Math.sin(t * 1.5);
  return [son({ look: 'rag', x: EMB - 30, y: GY + 18, dir: 1, tilt: lerp(.2, .3, k), armF: mix2([.3, .4], lik(88, -186), k), armB: mix2([-.1, .3], lik(70, -170), k), sleep: k > .7 }),
    { ...fatherAt(fx, { dir: -1, y: GY + 19, tilt: lerp(0, .28, k) + sw, headX: 8 * k, armF: mix2([1.4, .2], lik(96, -170), k), armB: mix2([1.0, .3], lik(78, -186), k), sleep: k > .8 }), z: 1 }];
}
function feastHome(t, words) {   // at the father's house: the son in the robe beside the father, servants and musicians behind the table
  const out = [musician({ inst: 'horn', x: 720, y: GY + 20, t, tun: COLS[3], hair: '#3a2416', beard: '#3a2416', hat: 'turban' }), musician({ inst: 'flute', x: 1310, y: GY + 24, dir: -1, t, tun: COLS[1], hair: '#5a3418', hatc: COLS[5] })];
  out.push(son({ look: 'robe', x: 960, y: GY + 36, dir: 1, sandals: true, armF: words ? [.4, .5] : lik(50, -200), cup: words ? 0 : 1, tilt: -.06 }));
  out.push(fatherAt(1060, { dir: -1, y: GY + 38, armF: words ? lik(110, -178) : [.6, .8], armB: words ? [-.1, .3] : [.3, .4], mouth: words && t < L(10).e ? .1 + .35 * Math.abs(wob(t, 8)) : 0, tilt: words ? .05 : 0 }));
  out.push(servant(2, { x: 850, y: GY + 30, dir: 1, armF: lik(60, -150) }), servant(3, { x: 1180, y: GY + 30, dir: -1, armF: [.8, .9] }));
  return out;
}
function dancers(t) { return [0, 1].map(i => { const x = 1460 + i * 160 + 30 * Math.sin(t * 2 + i * 3); return reveler(i + 6, { x, y: GY + 120 + i * 10, dir: i ? -1 : 1, tambourine: i === 0, armF: lik(50, -240 + 30 * Math.sin(t * 6 + i)), armB: [1.4 + .5 * Math.sin(t * 6 + i), .3], step: Math.sin(t * 7 + i), rot: .07 * Math.sin(t * 3.5 + i) }); }); }
function shotIdx(t) { let i = 0; while (i < SH.length - 1 && t >= SH[i + 1][0]) i++; return i; }
function shot(t) {
  const si = shotIdx(t), t0 = SH[si][0], t1 = si < SH.length - 1 ? SH[si + 1][0] : EP.dur, u = seg(t, t0, t1), st = { t, dim: .35 }, X = { lights: [], pools: [], night: 0, amb: .3 }, card = si === SH.length - 1;
  const fin = (cc, extra = {}) => { const q = { r: 0, ...cc }; if (VERT) { if (cc.vx !== undefined) q.x = cc.vx; if (cc.vy !== undefined) q.y = cc.vy; q.z = cc.vz !== undefined ? cc.vz : cc.card0 ? q.z : q.z * 1.2; } return { c: q, st, amb: X.amb, lights: X.lights, pools: X.pools, night: X.night, ...extra }; };
  if (!card) { SH[si][2](t, st, X, u); return fin(SH[si][1](u, t)); }
  // the whole painting, told at once: he leaves, he feasts, he keeps swine, he comes home; then the holy card: the embrace
  X.night = .18; X.amb = .24; st.dim = .4; sunAt(st, X, 3950, 1380, .7, .8);
  const pf = eio(seg(t, H0, H0 + 1.1)), w = eio(seg(t, WHOLE, H0));
  st.lamps = 1; st.feastHome = feastHome(t, 1); st.feastFar = feastFar(t, 1);
  st.seat = [8120, GY + 30];
  st.figs = [...embrace(t, 1), son({ x: 3400, y: GY + 16, dir: 1, purse: 1, step: .4 }), fatherAt(1600, { dir: 1, armF: lik(30, -214) }), son({ look: 'rag', x: 8120, y: GY - 14, dir: 1, kneel: 1, tilt: .3, armF: lik(40, -40), armB: [.3, .5] })].filter(F => pf < .9 || Math.abs(F.x - EMB) < 300);
  const ca = VERT ? { x: lerp(2600, 4600, w), y: lerp(1800, 1600, w), z: lz(.42, .24, w) } : { x: lerp(2400, 4900, w), y: lerp(1900, 1560, w), z: lz(.55, .2, w) }, cb = { x: EMB + 20, y: GY - 150, z: lerp(1.28, 1.34, seg(t, H0 + 1.1, EP.dur)) };
  const cc = { x: lerp(ca.x, cb.x, pf), y: lerp(ca.y, cb.y, pf), z: lz(ca.z, cb.z, pf), card0: 1 };
  follow(X, EMB + 20, GY - 220, 520, .7, .12); if (t < H0 + .5) band(X, lerp(-200, 10000, seg(t, WHOLE, H0 + .4)), 1600, 1.15, 620, .92, .38);
  if (t > H0 + 2.3) band(X, lerp(cc.x - 1300, cc.x + 1300, T(H0 + 2.3, EP.dur - .2, t)), cc.y, .8 * Math.sin(Math.PI * seg(t, H0 + 2.3, EP.dur - .2)), 220);
  return fin(cc, { overlay: pf > 0 ? g => drawQuatrefoil(g, lerp(4.3, .8, pf), .3, (o, mk) => holyPlaques(o, t, H0 + 1.1, mk)) : null });
}
function episodeEvents() {
  const ev = [], E = (t, type, o = {}) => ev.push({ t: +t.toFixed(3), type, ...o });
  const K = { keyes: KEYES, run0: RUN0, home: HOME, asks: ASKS, sad: SAD, coins: COINS, give: GIVE, leave: LEAVE, road: ROAD, feast: FEAST, throw: THROW, dance: DANCE, empty: EMPTY, famine: FAMINE, need: NEED, sent: SENT, field: FIELD, trough: TROUGH, looks: LOOKS, none: NONE, self: SELF, memory: MEMORY, hunger: HUNGER, rise: RISE, sky: SKY, unworthy: UNWORTHY, way: WAY, sees: SEES, far: FAR, comp: COMP, run: RUN, peak: PEAK, touch: TOUCH, serv: SERV, robe: ROBE, ring: RINGT, sandal: SANDAL, feasth: FEASTH, words: WORDS, whole: WHOLE };
  for (const k in K) E(K[k], k);
  for (let i = 0; i < 5; i++) E(COINS + .15 + i * .28, 'coin', { i }); for (let i = 0; i < 9; i++) E(THROW + .5 + i * .09, 'coin', { i }); E(EMPTY + 1.35, 'coin', { i: 0, last: 1 });
  E(RINGT + 1.1, 'ringon');
  E(H0, 'push_frame'); E(H0 + 1.65, 'write'); E(H0 + 2.2, 'gild'); E(H0 + 2.5, 'band'); SH.forEach(s => s[0] > 0 && E(s[0], 'cut')); return ev;
}
