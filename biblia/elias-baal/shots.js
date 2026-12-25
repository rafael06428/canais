'use strict';
// Elias e os profetas de Baal: the shots, locked to the voice. L(i) = line i+1, B(i, k) = start of its k-th subtitle.
// SH: [start, camera(u, t), scene(t, st, X, u)]; X = {lights, pools, night, amb}. The altar's state is a function of film time (altar()).
const L = i => TIMING[i];
const B = (i, k) => { const l = TIMING[i], n = l.sub.reduce((s, p) => s + p.length, 0); let t = l.s; for (let j = 0; j < k; j++) t += (l.e - l.s) * l.sub[j].length / n; return t; };
const EP = { title: 'ELIAS', ref: '1 Reis 18', dur: +(L(11).e + 5.2).toFixed(2) };
const T = (a, b, t) => ss(seg(t, a, b)), lz = (a, b, u) => Math.exp(lerp(Math.log(a), Math.log(b), u)), mix2 = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k)];

// ---------------------------------------------------------------- key times
const HOOK = 0, HANDS = B(0, 0) + 1.5, ALONE = B(0, 1) - .1, ELFACE = ALONE + 1.75;
const CARMEL = L(1).s - .5, ADDR = B(1, 1) - .2, WAVER = ADDR + 1.5, POINTUP = B(1, 2) - .1;
const BAALPT = L(2).s - .2, SILENT = B(2, 1) - .1, FACE1 = SILENT + 1.6;
const BULLS = L(3).s - .5, NOFIRE = B(3, 1) - .1, ANSWER = L(4).s - .4;
const MORN = L(5).s - .5, SUNMOVE = B(5, 0) + 1.7, CRY = B(5, 1) - .1, CRY2 = CRY + 1.25, NOVOICE = B(5, 2) - .1;
const MOCK = L(6).s - .4, SLEEP = B(6, 1) - .1, FRANTIC = B(6, 2) - .1, TIRED = FRANTIC + 1.9;
const BUILD = L(7).s - 1.0, ST0 = BUILD + .35, ST1 = B(7, 1) + 1.2, STONESI = B(7, 0) + 1.5, TWELVE = B(7, 1) - .1;
const DIG = L(8).s - .5, POUR = B(8, 1) - .1, ONCE = B(8, 2) - .1, PD = (L(8).e - B(8, 2)) / 3, TWICE = ONCE + PD, THRICE = ONCE + 2 * PD;
const C1 = ONCE + .35, C2 = TWICE + .35, C3 = THRICE + .35;
const EVE = L(9).s - 1.0, PRAY = B(9, 1) - .1, PEOPLE = B(9, 2) - .1, STILL = L(9).e + .3, HEAV0 = STILL + .5;
const FALL = L(10).s - .3, FALL0 = FALL + .15, HIT = FALL0 + 1.0, CONSUME = B(10, 1) - .1, STONESB = CONSUME + 1.45, WATER = B(10, 2) - .1;
const BOW = L(11).s - .6, BOWT0 = BOW + .2, LORD1 = B(11, 1) - .1, LORD2 = B(11, 2) - .1, WHOLE = L(11).e - .3, H0 = L(11).e + 1.1;

// ---------------------------------------------------------------- the altar of the Lord, as a function of time
const pourK = (t, C) => ss(seg(t, C - .7, C - .15)) * (1 - ss(seg(t, C + .55, C + .9)));
function altar(st, t) {
  st.stones = 12 * seg(t, ST0, ST1); st.dig = seg(t, DIG + .3, DIG + 2.2); st.wood = st.bull = t >= POUR - .05;
  st.water = (seg(t, C1 - .1, C1 + .7) + seg(t, C2 - .1, C2 + .7) + seg(t, C3 - .1, C3 + .7)) / 3; st.wet = t > C1 ? 1 : 0;
  st.afire = T(HIT - .1, HIT + .5, t); st.burn = seg(t, CONSUME + .1, CONSUME + 2.0); st.crumble = seg(t, STONESB, STONESB + 2.2); st.dry = seg(t, WATER + .1, WATER + 2.0); st.ash = t > WATER + 1.2;
  if (t > FALL0) st.fall = { k: seg(t, FALL0, HIT), a: 1 - ss(seg(t, HIT + 1.6, HIT + 3.2)) };
  if (t > HEAV0) st.heaven = { x: HVX, y: HVY, k: seg(t, HEAV0, HEAV0 + 1.6) };
  if (st.burn > 0 && st.burn < 1) st.sparks = [{ x: EX, y: ET - 100, k: st.burn * 1.3, seed: 3, w: 420, h: 380, n: 22 }];
  if (st.crumble > 0 && st.crumble < 1) st.sparks = (st.sparks || []).concat([{ x: EX, y: GY - 80, k: st.crumble * 1.3, seed: 8, w: 560, h: 300, n: 18 }]);
}

// ---------------------------------------------------------------- light
const fl = t => 1 + .12 * Math.sin(t * 13) + .07 * Math.sin(t * 29 + 1);
function sunPos(t) {
  if (t < L(5).s) return [1200, 900];
  if (t < L(6).s) { const u = eio(seg(t, L(5).s, L(5).e)); return [lerp(1200, 3700, u), lerp(900, 260, Math.sin(u * Math.PI / 2))]; }
  if (t < L(7).s - 1) { const u = eio(seg(t, L(6).s, L(6).e)); return [lerp(3700, 6500, u), lerp(260, 1000, u * u)]; }
  return [6600, 1240];
}
function light(st, X, t) {   // the sun of the hour, the night that comes, the fire when it falls
  const [sx, sy] = sunPos(t), ev = T(L(6).s + 3, L(7).s, t) * (1 - T(HIT, HIT + 1, t)), sa = .95 * (1 - .35 * ev) * (1 - T(STILL - .5, STILL + .8, t));
  st.sun = t < STILL + .8 ? { x: sx, y: sy } : null; X.night = .04 + .26 * ev + .1 * T(STILL - 1, STILL + .5, t) * (1 - T(HIT, HIT + .8, t)); X.amb = .3 - .12 * ev; st.dim = .36 + .16 * ev; st.mdim = .45;
  if (sa > .02) { X.lights.push({ type: 'r', x: sx, y: sy, r: 2300, a: sa }); X.pools.push([sx, sy, 1300, .2 * sa]); }
  if (ev > .3 && sa > .02) X.pools.push([sx, sy + 300, 1600, .12 * ev]);
  const f = st.afire || 0; if (f > 0) { const k = (1 - .5 * (st.crumble || 0)) * f; X.lights.push({ type: 'r', x: EX, y: ET - 220, r: 1500, a: 1.0 * k * fl(t) }); X.pools.push([EX, ET - 160, 1000, .26 * k], [EX, GY - 600, 1400, .12 * k]); }
  if (st.fall && st.fall.a > 0) { const y = lerp(HVY + 60, ET, eo(clamp(st.fall.k * 1.25))); X.lights.push({ type: 'r', x: HVX, y, r: 900, a: 1.1 * st.fall.a }); X.pools.push([HVX, y, 800, .2 * st.fall.a]); }
  if (st.heaven) X.lights.push({ type: 'r', x: HVX, y: HVY + 60, r: 700, a: .7 * st.heaven.k });
}
const follow = (X, x, y, r = 620, a = .95, p = .12) => { X.lights.push({ type: 'r', x, y, r, a }); X.pools.push([x, y, r * .7, p]); };
const ring = (X, x, y, t, t0, d, R, a = 1.4, w = 90) => { const u = seg(t, t0, t0 + d); if (u > 0 && u < 1) X.lights.push({ type: 'o', x, y, rad: R * eo(u), w, a: a * (1 - u) }); };
const band = (X, x, y, a = .9, w = 220, nx = .9, ny = -.44) => X.lights.push({ type: 'b', x, y, nx, ny, w, a });

// ---------------------------------------------------------------- people
const ehead = (o = {}) => [(o.x ?? ELX) + 4 * (o.dir ?? -1) * 1.14, (o.y ?? GY + 40) - 208 * 1.14];
const gait = (x, ph = 0) => ({ step: Math.sin(x / 22 + ph), bob: -Math.abs(Math.cos(x / 22 + ph)) * 2.5 });
const crowdPick = (x, row) => WD.crowd.filter(c => Math.abs(c.y - (GY + 40 + row * 64)) < 5).sort((a, b) => Math.abs(a.x - x) - Math.abs(b.x - x))[0];
const SERV = (t, o = {}) => [servant(0, { x: EX - 325, y: GY + 21, dir: 1, jar: o.k ?? 0, tx: EX - 120, ty: ET - 90, t }), servant(1, { x: EX + 325, y: GY + 22, dir: -1, jar: o.k ?? 0, tx: EX + 90, ty: ET - 100, t })];
const prayer = (t, k = 1, o = {}) => elijah({ x: ELX, dir: 1, armF: mix2([.3, .4], lik(76, -246), k), armB: mix2([-.15, .3], lik(58, -252), k), tilt: -.2 * k, mouth: t > L(9).s && t < L(9).e ? .1 + .35 * Math.abs(wob(t, 8)) : 0, ...o });

// ---------------------------------------------------------------- the shot table
const SH = [
  // 1 (hook): 450 prophets dancing round their altar; their hands; one man alone; his face
  [HOOK, (u) => ({ x: lerp(1550, 2250, u), y: GY - 270, z: lz(.95, 1.0, u), vx: lerp(1750, 2050, u), vz: .95 }), (t, st, X) => { light(st, X, t); st.dance = 1; st.cry = 1; st.crowd = false; st.sound = [[BX - 200, GY - 330, -1.7, t * .9, { r0: 30, r1: 420, w: 8, sp: .5 }], [BX + 260, GY - 330, -1.4, t * .9 + .5, { r0: 30, r1: 380, w: 8, sp: .5 }]]; }],
  [HANDS, (u) => ({ x: lerp(BX - 420, BX - 120, u), y: GY - 300, z: 2.3, vz: 2.0 }), (t, st, X) => { light(st, X, t); st.dance = 1; st.cry = 1; st.crowd = false; follow(X, BX - 300, GY - 420, 500, .5, .06); }],
  [ALONE, (u) => ({ x: lerp(5560, 5500, u), y: GY - 120, z: lz(1.35, 1.5, u), vz: 1.4, vx: 5420 }), (t, st, X) => { light(st, X, t); altar(st, t); st.prophets = false; st.crowd = false; st.figs = [elijah({ bob: wob(t, 1.1) })]; follow(X, ELX, GY - 200, 500, .4, .06); }],
  [ELFACE, (u) => { const [x, y] = ehead(); return { x: x - 6, y: y + 8, z: lz(3.5, 3.85, u), vz: 3.3 }; }, (t, st, X) => { light(st, X, t); altar(st, t); st.prophets = false; st.crowd = false; st.figs = [elijah({ bob: wob(t, 1.1) })]; follow(X, ELX - 200, GY - 300, 600, .6, .1); }],
  // 2: Mount Carmel; "how long will you limp between two sides?"; "if the Lord is God, follow him"
  [CARMEL, (u) => ({ x: 3950, y: lerp(980, 1520, eio(u)), z: lz(.36, .41, u), vz: .34, vy: lerp(1450, 1600, eio(u)), vx: 3950 }), (t, st, X) => { light(st, X, t); altar(st, t); st.dance = 0; const k = T(CARMEL + .9, CARMEL + 1.5, t); st.figs = [elijah({ armF: mix2([.3, .4], [1.7, .3], k), mouth: .2 * k })]; }],
  [ADDR, (u) => ({ x: lerp(4940, 4880, u), y: GY - 130, z: 1.35, vx: 5000, vz: 1.4 }), (t, st, X) => { light(st, X, t); altar(st, t); st.prophets = false; st.figs = [elijah({ armF: [1.75, .35], mouth: .1 + .4 * Math.abs(wob(t, 8)), tilt: -.05 })]; }],
  [WAVER, (u) => ({ x: lerp(3900, 4000, u), y: GY - 60, z: 1.75, vz: 1.75 }), (t, st, X) => { light(st, X, t); st.prophets = false; st.waver = 1; band(X, lerp(3200, 4800, seg(t, WAVER, POINTUP)), GY - 200, .7, 200); }],
  [POINTUP, (u) => ({ x: ELX - 50, y: lerp(GY - 150, GY - 190, u), z: lz(2.3, 2.5, u), vz: 2.4 }), (t, st, X) => { light(st, X, t); altar(st, t); st.prophets = false; st.crowd = false; const k = T(POINTUP + .15, POINTUP + .6, t); st.figs = [elijah({ armF: mix2([1.75, .35], lik(28, -254), k), mouth: t < L(1).e ? .1 + .4 * Math.abs(wob(t, 8)) : 0, tilt: -.12 * k })]; follow(X, ELX, GY - 500, 600, .9 * k, .1); }],
  // 3: "if Baal, follow Baal"; the people say nothing
  [BAALPT, (u) => ({ x: lerp(BX + 80, BX + 20, u), y: GY - 200, z: lz(1.05, 1.12, u), vz: 1.05 }), (t, st, X) => { light(st, X, t); st.dance = 0; st.crowd = false; band(X, lerp(BX - 700, BX + 700, seg(t, BAALPT, SILENT)), BT, .8, 160); }],
  [SILENT, (u) => ({ x: 3880, y: lerp(GY - 110, GY - 90, u), z: lz(.95, 1.06, u), vz: 1.0 }), (t, st, X) => { light(st, X, t); st.prophets = false; st.down = 1; }],
  [FACE1, (u) => { const c = crowdPick(3850, 1); return { x: c.x + 4, y: c.y - 208 * c.s + 6, z: lz(3.4, 3.6, u), vz: 3.2 }; }, (t, st, X) => { light(st, X, t); st.prophets = false; st.down = 1; }],
  // 4: two bulls on the wood, and no fire
  [BULLS, (u) => ({ x: lerp(5000, 5060, u), y: GY - 100, z: 1.3, vx: 5080, vz: 1.3 }), (t, st, X) => { light(st, X, t); altar(st, t); st.prophets = false; st.crowd = false; const k = T(BULLS + .4, BULLS + 1.0, t);
      st.figs = [elijah({ armF: mix2([.3, .4], [1.35, .2], k), mouth: t > L(3).s ? .1 + .35 * Math.abs(wob(t, 8)) : 0 }), servant(2, { x: 4560, y: GY + 66, dir: 1, armF: lik(60, -120) }), servant(3, { x: 4820, y: GY + 92, dir: 1, armF: lik(60, -120) }), { bull: 1, x: 4710, y: GY + 70, dir: 1, ph: t * 2 }, { bull: 1, x: 4980, y: GY + 96, dir: 1, ph: t * 2 + 1 }]; }],
  [NOFIRE, (u) => ({ x: BX + 40, y: lerp(BT - 110, BT - 90, u), z: lz(2.5, 2.7, u), vz: 2.4 }), (t, st, X) => { light(st, X, t); st.dance = 0; st.crowd = false; st.prophets = false; follow(X, BX, BT - 80, 400, .3, .04); }],
  [ANSWER, (u) => ({ x: ELX - 40, y: lerp(GY - 150, 760, eio(u)), z: lz(1.55, .8, eio(u)), vz: lz(1.5, .75, eio(u)) }), (t, st, X) => { light(st, X, t); altar(st, t); st.prophets = false; st.crowd = false; st.figs = [elijah({ armF: lik(28, -254), tilt: -.14, mouth: t < L(4).e ? .1 + .4 * Math.abs(wob(t, 8)) : 0 })]; band(X, ELX, lerp(GY, 400, seg(t, ANSWER, MORN)), .9, 260, 0, 1); }],
  // 5: from morning to noon "O Baal, answer us!" — no voice, no answer
  [MORN, (u) => ({ x: lerp(1450, 2300, u), y: GY - 220, z: lz(.82, .86, u), vx: lerp(1700, 2100, u), vz: .9 }), (t, st, X) => { light(st, X, t); st.dance = 1; st.cry = 1; st.crowd = false; st.sound = [[BX, GY - 360, -1.57, t * .8, { r0: 30, r1: 500, w: 9, sp: .55 }]]; }],
  [SUNMOVE, (u) => ({ x: lerp(2100, 2700, u), y: 1060, z: .55, vz: .5, vy: 1150 }), (t, st, X) => { light(st, X, t); st.dance = 1; st.cry = 1; st.crowd = false; }],
  [CRY, (u) => { const P = WD.rowB[2]; return { x: P.x + 10, y: P.y - 208 * P.s - 30, z: lz(2.8, 3.1, u), vz: 2.6 }; }, (t, st, X) => { light(st, X, t); st.dance = 1; st.cry = 2; st.crowd = false; const P = WD.rowB[2]; st.soundF = [[P.x + 20, P.y - 200, -1.4, (t - CRY) * 1.1, { r0: 24, r1: 280, w: 7, sp: .45 }]]; }],
  [CRY2, (u) => ({ x: BX - 340, y: GY - 170, z: 2.0, vz: 1.8 }), (t, st, X) => { light(st, X, t); st.dance = 1.2; st.cry = 2; st.crowd = false; }],
  [NOVOICE, (u) => ({ x: BX, y: lerp(1560, 1500, u), z: .95, vz: .9 }), (t, st, X) => { light(st, X, t); st.dance = .5; st.cry = 1; st.crowd = false; const a = 1 - T(NOVOICE + .3, NOVOICE + 1.6, t); st.sound = [[BX, GY - 360, -1.57, (t - NOVOICE) * .6 + .3, { r0: 60, r1: 700, w: 9, sp: .55, a }]]; }],
  // 6: Elijah mocks; maybe he sleeps; they cry till evening; nobody answers
  [MOCK, (u) => ({ x: ELX - 30, y: GY - 150, z: lz(2.4, 2.6, u), vz: 2.3 }), (t, st, X) => { light(st, X, t); altar(st, t); st.prophets = false; st.crowd = false; st.figs = [elijah({ armF: lik(30, -196), armB: [-.1, .3], mouth: t < B(6, 1) + .6 ? .2 + .5 * Math.abs(wob(t, 8)) : .05, tilt: -.06 })]; st.soundF = [[ELX - 70, GY - 200, Math.PI + .1, (t - MOCK) * 1.2, { r0: 20, r1: 220, w: 6, sp: .4 }]]; }],
  [SLEEP, (u) => ({ x: lerp(BX - 20, BX + 30, u), y: BT - 130, z: 2.6, vz: 2.3 }), (t, st, X) => { light(st, X, t); st.dance = 1; st.cry = 1; st.crowd = false; }],
  [FRANTIC, (u) => ({ x: lerp(2350, 1450, u), y: GY - 190, z: 1.0, vx: lerp(2150, 1650, u), vz: 1.0 }), (t, st, X) => { light(st, X, t); st.dance = 1.6; st.cry = 2; st.crowd = false; }],
  [TIRED, (u) => ({ x: BX - 380, y: GY - 110, z: lz(1.9, 2.0, u), vz: 1.8 }), (t, st, X) => { light(st, X, t); st.dance = 1 - .9 * T(TIRED, TIRED + 1.3, t); st.tired = T(TIRED + .2, TIRED + 1.4, t); st.ring0 = -.3; st.crowd = false; }],
  // 7: the altar of the Lord rebuilt, twelve stones, one for each tribe
  [BUILD, (u) => ({ x: lerp(EX - 220, EX - 160, u), y: GY - 120, z: 1.4, vz: 1.35, vx: EX - 200 }), (t, st, X) => { light(st, X, t); altar(st, t); st.prophets = false; st.crowd = false; const n = st.stones, k = n - Math.floor(n), reach = Math.sin(Math.PI * k);
      st.figs = [elijah({ dir: 1, armF: lik(70 + 30 * reach, -150 + 60 * reach), armB: lik(60 + 20 * reach, -140 + 50 * reach), tilt: .18 * reach, step: .3 })]; for (let i = 0; i < 12; i++) ring(X, WD.stones[i].cx, WD.stones[i].cy, t, ST0 + (i + .4) / 12 * (ST1 - ST0), .8, 220, .9, 30); }],
  [STONESI, (u) => ({ x: EX - 40, y: lerp(GY - 70, GY - 90, u), z: lz(2.0, 2.15, u), vz: 2.0 }), (t, st, X) => { light(st, X, t); altar(st, t); st.prophets = false; st.crowd = false; st.figs = [elijah({ dir: 1, armF: lik(90, -120), armB: lik(70, -120), tilt: .15 })]; for (let i = 0; i < 12; i++) ring(X, WD.stones[i].cx, WD.stones[i].cy, t, ST0 + (i + .4) / 12 * (ST1 - ST0), .8, 220, 1.1, 30); }],
  [TWELVE, (u) => ({ x: lerp(5050, 5150, u), y: GY - 170, z: lz(.9, .96, u), vx: 5550, vz: .95 }), (t, st, X) => { light(st, X, t); altar(st, t); st.prophets = false; st.faceL = .0; st.figs = [elijah({ dir: -1, armF: [1.2, .3] })]; band(X, lerp(EX - 700, EX + 700, seg(t, TWELVE + .3, DIG)), GY - 100, 1.1, 120); }],
  // 8: the trench; water poured on the offering, once, twice, three times
  [DIG, (u) => ({ x: lerp(EX - 170, EX - 120, u), y: GY - 90, z: 1.3, vz: 1.35 }), (t, st, X) => { light(st, X, t); altar(st, t); st.prophets = false; st.crowd = false; const a = Math.sin(t * 7); st.figs = [elijah({ x: EX - 560, y: GY + 60, dir: 1, kneel: 1, armF: lik(80 + 20 * a, -40 + 10 * a, -120), armB: lik(70 - 20 * a, -30, -120), tilt: .2 })]; }],
  [POUR, (u) => ({ x: EX, y: lerp(GY - 170, GY - 190, u), z: lz(1.12, 1.2, u), vz: 1.25 }), (t, st, X) => { light(st, X, t); altar(st, t); st.prophets = false; st.crowd = false; st.figs = SERV(t, { k: pourK(t, C1) }); }],
  [ONCE, (u) => ({ x: EX - 260, y: GY - 300, z: lz(2.5, 2.7, u), vz: 2.3 }), (t, st, X) => { light(st, X, t); altar(st, t); st.prophets = false; st.crowd = false; st.figs = SERV(t, { k: pourK(t, C1) }); follow(X, EX - 260, GY - 320, 400, .4, .05); }],
  [TWICE, (u) => ({ x: lerp(EX + 40, EX, u), y: GY - 140, z: 1.55, vz: 1.5 }), (t, st, X) => { light(st, X, t); altar(st, t); st.prophets = false; st.crowd = false; st.figs = SERV(t, { k: pourK(t, C2) }); }],
  [THRICE, (u) => ({ x: lerp(EX - 300, EX - 220, u), y: GY - 20, z: 2.3, vz: 2.1 }), (t, st, X) => { light(st, X, t); altar(st, t); st.prophets = false; st.crowd = false; st.figs = SERV(t, { k: pourK(t, C3) }); }],
  // 9: the evening sacrifice; Elijah prays; the people watch
  [EVE, (u) => ({ x: lerp(5300, 5480, u), y: GY - 230, z: lz(.88, .92, u), vx: 5700, vz: .9 }), (t, st, X) => { light(st, X, t); altar(st, t); st.prophets = false; st.faceL = 0; const x = lerp(4900, ELX, ss(seg(t, EVE, EVE + 1.9))), k = T(EVE + 1.9, EVE + 2.6, t); st.figs = [prayer(t, k, { x, ...(k > 0 ? {} : gait(x)) })]; }],
  [PRAY, (u) => { const [x, y] = ehead({ dir: 1 }); return { x: x + 40, y: y + 30, z: lz(2.4, 2.75, u), vz: 2.3 }; }, (t, st, X) => { light(st, X, t); altar(st, t); st.prophets = false; st.crowd = false; st.figs = [prayer(t, 1)]; follow(X, ELX + 200, GY - 400, 700, .5, .08); }],
  [PEOPLE, (u) => ({ x: lerp(4250, 4350, u), y: GY - 90, z: 1.4, vz: 1.45 }), (t, st, X) => { light(st, X, t); st.prophets = false; st.awe = 1; st.look = 'up'; }],
  // the stillness; the heaven opens
  [STILL, (u) => ({ x: HVX, y: lerp(820, 700, u), z: lz(.72, .7, u), vz: .7 }), (t, st, X) => { light(st, X, t); altar(st, t); st.prophets = false; st.crowd = false; st.figs = [prayer(t, 1)]; }],
  // 10 (peak): fire falls; the offering, the wood, the stones, the dust and the water
  [FALL, (u) => ({ x: EX, y: lerp(1180, 1240, u), z: lz(.5, .53, u), vz: .56, vy: 1250 }), (t, st, X) => { light(st, X, t); altar(st, t); st.prophets = false; st.crowd = false; st.figs = [prayer(t, 1, { wide: t > HIT, armF: lik(76, -246), tilt: -.25 })];
      ring(X, EX, ET - 60, t, HIT, 1.6, 1400, 1.4, 80); ring(X, EX, ET - 60, t, HIT + .35, 1.6, 1400, 1.0, 50); for (let i = 0; i < 12; i++) ring(X, WD.stones[i].cx, WD.stones[i].cy, t, HIT + .1 + i * .06, .6, 160, 1.1, 24); }],
  [CONSUME, (u) => ({ x: EX, y: lerp(ET - 90, ET - 120, u), z: lz(1.3, 1.4, u), vz: 1.3 }), (t, st, X) => { light(st, X, t); altar(st, t); st.prophets = false; st.crowd = false; }],
  [STONESB, (u) => ({ x: EX, y: GY - 110, z: lz(1.3, 1.4, u), vz: 1.35 }), (t, st, X) => { light(st, X, t); altar(st, t); st.prophets = false; st.crowd = false; }],
  [WATER, (u) => ({ x: lerp(EX + 200, EX + 280, u), y: GY - 10, z: 2.1, vz: 1.9 }), (t, st, X) => { light(st, X, t); altar(st, t); st.prophets = false; st.crowd = false; }],
  // 11: all fall on their faces: "The Lord, he is God!"
  [BOW, (u) => ({ x: lerp(4900, 3700, eio(u)), y: GY - 90, z: 1.0, vz: 1.1, vx: lerp(4700, 3900, eio(u)) }), (t, st, X) => { light(st, X, t); altar(st, t); st.prophets = false; st.bowT0 = BOWT0; st.figs = [prayer(t, .6, { armF: [1.4, .3] })]; band(X, lerp(5000, 3000, seg(t, BOW, LORD1)), GY - 100, .8, 260); }],
  [LORD1, (u) => ({ x: lerp(4150, 4250, u), y: GY - 20, z: lz(1.75, 1.85, u), vz: 1.7 }), (t, st, X) => { light(st, X, t); altar(st, t); st.prophets = false; st.bowT0 = BOWT0; follow(X, 4600, GY - 300, 900, .6, .12); }],
  [LORD2, (u) => ({ x: lerp(4700, 5500, eio(u)), y: lerp(GY - 180, 900, eio(u)), z: lz(1.1, .55, eio(u)), vz: lz(1.1, .55, eio(u)) }), (t, st, X) => { light(st, X, t); altar(st, t); st.prophets = false; st.bowT0 = BOWT0; st.figs = [prayer(t, .3)]; }],
  [WHOLE, null, null],
];
function shotIdx(t) { let i = 0; while (i < SH.length - 1 && t >= SH[i + 1][0]) i++; return i; }
function shot(t) {
  const si = shotIdx(t), t0 = SH[si][0], t1 = si < SH.length - 1 ? SH[si + 1][0] : EP.dur, u = seg(t, t0, t1), st = { t, dim: .35 }, X = { lights: [], pools: [], night: 0, amb: .3 }, card = si === SH.length - 1;
  const fin = (cc, extra = {}) => { const q = { r: 0, ...cc }; if (VERT) { if (cc.vx !== undefined) q.x = cc.vx; if (cc.vy !== undefined) q.y = cc.vy; q.z = cc.vz !== undefined ? cc.vz : cc.card0 ? q.z : q.z * 1.2; } return { c: q, st, amb: X.amb, lights: X.lights, pools: X.pools, night: X.night, ...extra }; };
  if (!card) { SH[si][2](t, st, X, u); return fin(SH[si][1](u, t)); }
  // the whole painting; then the holy card: the altar of twelve stones with the fire of the Lord on it
  altar(st, t); light(st, X, t); st.prophets = false; st.bowT0 = BOWT0; st.figs = [prayer(t, .3)];
  const pf = eio(seg(t, H0, H0 + 1.1)), w = eio(seg(t, WHOLE, H0));
  if (pf > .5) { st.stones = 12; st.crumble = 0; st.ash = false; st.dry = 0; st.water = 1; st.wood = st.bull = true; st.burn = .45; st.afire = 1; st.fall = { k: 1, a: .9 }; st.sparks = [{ x: EX, y: ET - 100, k: (t * .4) % 1.3, seed: 3, w: 420, h: 380, n: 22 }]; st.figs = []; st.crowd = false; X.lights = []; X.pools = []; light(st, X, t); X.night = .22; }
  const ca = VERT ? { x: lerp(5500, 4600, w), y: lerp(900, 1300, w), z: lz(.55, .3, w) } : { x: lerp(5500, 4000, w), y: lerp(900, 1350, w), z: lz(.55, .3, w) }, cb = { x: EX, y: ET - 150, z: lerp(.82, .86, seg(t, H0 + 1.1, EP.dur)) };
  const cc = { x: lerp(ca.x, cb.x, pf), y: lerp(ca.y, cb.y, pf), z: lz(ca.z, cb.z, pf), card0: 1 };
  if (t < H0 + .5) X.lights.push({ type: 'b', x: lerp(-200, 8200, seg(t, WHOLE, H0 + .4)), y: 1300, nx: .92, ny: .38, w: 620, a: 1.15 });
  if (t > H0 + 2.3) X.lights.push({ type: 'b', x: lerp(cc.x - 1300, cc.x + 1300, T(H0 + 2.3, EP.dur - .2, t)), y: cc.y, nx: .9, ny: -.44, w: 220, a: .8 * Math.sin(Math.PI * seg(t, H0 + 2.3, EP.dur - .2)) });
  return fin(cc, { overlay: pf > 0 ? g => drawQuatrefoil(g, lerp(4.3, .8, pf), .3, (o, mk) => holyPlaques(o, t, H0 + 1.1, mk)) : null });
}
function episodeEvents() {
  const ev = [], E = (t, type, o = {}) => ev.push({ t: +t.toFixed(3), type, ...o });
  const K = { hands: HANDS, alone: ALONE, elface: ELFACE, carmel: CARMEL, addr: ADDR, waver: WAVER, pointup: POINTUP, baalpt: BAALPT, silent: SILENT, face1: FACE1, bulls: BULLS, nofire: NOFIRE, answer: ANSWER,
    morn: MORN, sunmove: SUNMOVE, cry: CRY, cry2: CRY2, novoice: NOVOICE, mock: MOCK, sleep: SLEEP, frantic: FRANTIC, tired: TIRED, build: BUILD, stonesi: STONESI, twelve: TWELVE, dig: DIG, pour: POUR, once: ONCE, twice: TWICE, thrice: THRICE,
    eve: EVE, pray: PRAY, people: PEOPLE, still: STILL, heav0: HEAV0, fall: FALL, fall0: FALL0, hit: HIT, consume: CONSUME, stonesb: STONESB, water: WATER, bow: BOW, bowt0: BOWT0, lord1: LORD1, lord2: LORD2, whole: WHOLE };
  for (const k in K) E(K[k], k);
  for (let i = 0; i < 12; i++) E(ST0 + (i + .4) / 12 * (ST1 - ST0), 'stone', { i });
  for (const [i, C] of [C1, C2, C3].entries()) { E(C - .1, 'pour', { i }); E(C + .1, 'splash', { i }); }
  for (let i = 0; i < 12; i++) E(STONESB + i / 11 * 1.3 + .1, 'crumble', { i });
  E(H0, 'push_frame'); E(H0 + 1.65, 'write'); E(H0 + 2.2, 'gild'); E(H0 + 2.5, 'band'); SH.forEach(s => s[0] > 0 && E(s[0], 'cut')); return ev;
}
