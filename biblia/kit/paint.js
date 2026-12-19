'use strict';
// Escrituras Iluminadas painting kit: sky, stars, clouds, spires, tents, figures (drawFig), props. Shared by every episode.
// Uses lib.js (pigments, leaf, leafCord, ink, white-lead dots, spirePts, tubePath, catmull, star8, camMatrix).

let PAINTC;
function makePaint() {   // ground ultramarine: granular, deep, matte
  const s = 512, c = cnv(s, s), g = c.getContext('2d'); g.drawImage(GRAINC, 0, 0);
  const im = g.getImageData(0, 0, s, s), d = im.data, A = [20, 30, 98], B = [58, 82, 176];
  for (let i = 0; i < d.length; i += 4) { const v = d[i] / 255, u = clamp(v * 1.15 - .1); d[i] = lerp(A[0], B[0], u); d[i + 1] = lerp(A[1], B[1], u); d[i + 2] = lerp(A[2], B[2], u); }
  g.putImageData(im, 0, 0); return c;
}
function paint(g, path, fill, rim, rimW) { g.fillStyle = fill; g.fill(path); if (rim) rimShade(g, path, rim, rimW || 10); maskErase(g, path); }

// the episode's world.js defines WW, WH (world size) and WD = {stars, dots, wtri, ...} in buildWorld()
function cluster(out, R, cx, by, h, w, n, cols, o = {}) {   // one tall spire with smaller ones leaning off it
  const items = [{ bx: cx, h, w, lean: (R() - .5) * .06, c: 0 }];
  for (let k = 1; k <= n; k++) { const sd = k % 2 ? -1 : 1, rank = Math.ceil(k / 2), off = w * (.42 + .3 * R()) * rank;
    items.push({ bx: cx + sd * off, h: h * (.26 + .3 * R()) / Math.pow(rank, .35), w: w * (.62 + .25 * R()), lean: sd * (.05 + .09 * R()), c: k, dy: 20 + R() * 50 * rank }); }
  items.sort((a, b) => b.h - a.h);
  items.forEach(it => { const col = cols[(it.c + (o.shift || 0)) % cols.length], y = by + (it.dy || 0);
    out.push({ pts: spirePts(it.bx, y, it.w, it.h, it.lean, R), col: col[0], colD: col[1], top: col[2], bx: it.bx, by: y, w: it.w, h: it.h, pale: !!o.pale }); });
}
const PALE = { lil: ['#cbc1de', '#9a8fb7', '#efeaf7'], az: ['#abc7db', '#7599b5', '#dfecf4'], ro: ['#e6c6bd', '#b78c81', '#f7e5df'], ve: ['#acd0c0', '#76a291', '#ddefe7'] };
const MIDP = { ve: [VERDI, VERDI_D, '#9fd8c0'], ro: ['#d4877c', '#94503f', '#f4c4b6'], az: ['#5f93b8', '#38668a', '#b7d6ea'], li: [LILAC, LILAC_D, LILAC_L] };
function skyBits(R, topAt, nStars = 34) {   // gold stars, gold dots, white-lead triads above a ground line topAt(x)
  const stars = [], dots = [], wtri = [];
  for (let i = 0; i < 80 && stars.length < nStars; i++) { const x = 120 + R() * (WW - 240), y = 90 + R() * 1150; if (y > topAt(x) - 420) continue; if (stars.some(s => Math.hypot(s.x - x, s.y - y) < 300)) continue; stars.push({ x, y, r: 18 + R() * 22, rot: R() * TAU, n: R() < .3 ? 6 : 8 }); }
  for (let i = 0; i < 90; i++) { const x = R() * WW, y = R() * 1300; if (y > topAt(x) - 300) continue; dots.push([x, y, 4 + R() * 4]); }
  for (let i = 0; i < 160; i++) { const x = R() * WW, y = R() * 1450; if (y > topAt(x) - 200) continue; wtri.push([x, y, 2.4 + R() * 1.6, R()]); }
  return { stars, dots, wtri };
}
// ---------------------------------------------------------------- sky
function drawSky(g) {
  if (!g.__paint) { g.__paint = g.createPattern(PAINTC, 'repeat'); g.__paint.setTransform(new DOMMatrix().scale(1.1)); }
  g.fillStyle = g.__paint; g.fillRect(-3000, -3000, WW + 6000, WH + 6000);
  const gr = g.createLinearGradient(0, 0, 0, 2000); gr.addColorStop(0, 'rgba(8,10,48,.35)'); gr.addColorStop(.7, 'rgba(20,30,100,.06)'); gr.addColorStop(1, 'rgba(80,110,200,.14)');
  g.fillStyle = gr; g.fillRect(-1200, -1200, WW + 2400, 3400);
  for (const [x, y, r, rot] of WD.wtri) triad(g, x, y, r, .45, rot * TAU);
}
function drawStar(g, s) {
  const p = P2(q => star8(q, s.x, s.y, s.r, s.n === 6 ? .5 : .42, s.rot, s.n));
  g.save(); g.translate(3, 4); g.fillStyle = 'rgba(6,10,40,.55)'; g.fill(p); g.restore();
  leaf(g, p, [s.x - s.r, s.y - s.r, s.r * 2, s.r * 2], { lw: 1.8, rimW: 3 });
  gpush(s.x, s.y, s.r * 3, .9);
}
function drawStars(g) {
  for (const s of WD.stars) drawStar(g, s);
  goldPat(g);
  for (const [x, y, r] of WD.dots) { const c = P2(q => q.arc(x, y, r, 0, TAU)); g.fillStyle = g.__gp; g.fill(c); g.fillStyle = `rgba(52,30,8,${.45 * DIM})`; g.fill(c); g.strokeStyle = 'rgba(42,26,16,.75)'; g.lineWidth = 1.2 * LWK; g.stroke(c); maskPath(g, c); }
}
function drawCloud(g, c) {
  const n = 14, pts = []; for (let k = 0; k <= n; k++) { const u = k / n; pts.push([c.x - c.w / 2 + u * c.w, c.y - Math.sin(u * Math.PI) * 18 * c.s]); }
  const th = 70 * c.s, top = [], bot = [], C = catmull(pts, 4);
  for (let i = 0; i < C.length; i++) { const u = i / (C.length - 1), env = Math.sin(u * Math.PI), b = c.bumps[Math.floor(u * 8.999)], sc = Math.abs(Math.sin(u * Math.PI * 9)) * 22 * c.s * b;
    top.push([C[i][0], C[i][1] - th * env * .7 - sc * env]); bot.push([C[i][0], C[i][1] + th * env * .3]); }
  const p = polyPath(top.concat(bot.reverse()), true);
  g.fillStyle = '#eef0f8'; g.fill(p); rimShade(g, p, 'rgba(110,140,210,.65)', 16); ink(g, p, 2.4); maskErase(g, p);
  g.strokeStyle = 'rgba(80,110,190,.65)'; g.lineWidth = 2.6; for (let k = 1; k < 5; k++) { const i = Math.floor(k / 5 * (C.length - 1)); g.beginPath(); g.arc(C[i][0], C[i][1] - th * .12, th * .26, Math.PI * .1, Math.PI * 1.3); g.stroke(); }
  pearlLine(g, bot.slice(Math.floor(bot.length * .2), Math.floor(bot.length * .8)).map(q => [q[0], q[1] - 9]), 18 * c.s, 2.2, .7);
}
function drawSpire(g, S) {
  const p = polyPath(S.pts, true);
  g.fillStyle = S.col; g.fill(p);
  g.save(); g.clip(p); const tip = S.pts.reduce((a, q) => q[1] < a[1] ? q : a, S.pts[0]);
  g.fillStyle = rgba(S.colD, S.pale ? .32 : .5); g.beginPath(); g.moveTo(tip[0] + S.w * .02, tip[1] - 5); g.lineTo(S.bx + S.w * .6, S.by + 5); g.lineTo(S.bx + S.w * .1, S.by + 5); g.closePath(); g.fill();
  g.strokeStyle = S.colD; g.lineWidth = Math.max(4, S.w * .03); g.stroke(p);
  const R = mulberry(Math.round(S.bx * 7 + S.h)); g.strokeStyle = rgba(S.colD, .55); g.lineWidth = 2.4;
  for (let i = 0; i < 5; i++) { const y = S.by - S.h * (.15 + R() * .7), x = S.bx + (R() - .5) * S.w * .5; g.beginPath(); g.moveTo(x - S.w * .15, y + 8); g.quadraticCurveTo(x, y - 6, x + S.w * .17, y + 4); g.stroke(); }
  g.restore();
  ink(g, p, S.pale ? 2.0 : 2.6, S.pale ? '#4a3a40' : INK);
  g.strokeStyle = 'rgba(255,252,238,.88)'; g.lineWidth = 2.4 * LWH; g.lineCap = 'round';
  let st = 0;
  for (let k = 1; k < S.pts.length - 1; k++) { const a = S.pts[k], b = S.pts[k + 1]; if (Math.abs(a[1] - b[1]) < .5 && Math.abs(a[0] - b[0]) > 2) { const d = Math.sign(b[0] - a[0]); g.beginPath(); g.moveTo(a[0] + d * 3, a[1] + 4); g.lineTo(b[0] - d * 3, b[1] + 4); g.stroke();
    if (!S.pale && (st++ % 2 === 0)) triad(g, (a[0] + b[0]) / 2, a[1] + 16, 2.6, .85, R() * TAU); } }
  g.strokeStyle = rgba(S.top, .92); g.lineWidth = 2.4 * LWH * 1.7; g.beginPath(); g.moveTo(tip[0] - S.w * .04, tip[1] + S.h * .05); g.lineTo(lerp(tip[0], S.bx - S.w * .3, .45), lerp(tip[1], S.by, .45)); g.stroke();
  maskErase(g, p);
}

// ---------------------------------------------------------------- tents
function drawTent(g, T, col, colD) {
  const { x, y, w, h } = T;
  const body = P2(q => { q.moveTo(x - w / 2, y); q.lineTo(x - w * .42, y - h * .55); q.quadraticCurveTo(x - w * .2, y - h * .8, x, y - h); q.quadraticCurveTo(x + w * .2, y - h * .8, x + w * .42, y - h * .55); q.lineTo(x + w / 2, y); q.closePath(); });
  paint(g, body, col, colD, 10);
  g.save(); g.clip(body); g.strokeStyle = 'rgba(255,248,232,.85)'; g.lineWidth = w * .07; for (let k = -2; k <= 2; k++) { g.beginPath(); g.moveTo(x, y - h); g.lineTo(x + k * w * .24, y + 10); g.stroke(); } g.restore();
  const door = P2(q => { q.moveTo(x - w * .13, y); q.lineTo(x, y - h * .5); q.lineTo(x + w * .13, y); q.closePath(); }); paint(g, door, '#2b1a2e', null); ink(g, door, 1.8);
  ink(g, body, 2.4);
  // the scalloped valance
  g.fillStyle = colD; for (let k = 0; k < 6; k++) { const xx = x - w * .42 + k * w * .168; g.beginPath(); g.arc(xx + w * .084, y - h * .55, w * .084, 0, Math.PI); g.fill(); }
  pearlLine(g, [[x - w * .42, y - h * .55 + 4], [x + w * .42, y - h * .55 + 4]], 13, 2, .9);
  const fin = P2(q => q.arc(x, y - h - 12, 12, 0, TAU)); leaf(g, fin, [x - 12, y - h - 24, 24, 24], { lw: 1.6, rimW: 2 }); gpush(x, y - h - 12, 40, .8);
}

// ---------------------------------------------------------------- figures (feet at 0,0, facing +x, ~250 units tall)
function armPts(sh, a1, a2, l1 = 46, l2 = 42) { const e = [sh[0] + Math.sin(a1) * l1, sh[1] + Math.cos(a1) * l1], b = a1 + a2; return [sh, e, [e[0] + Math.sin(b) * l2, e[1] + Math.cos(b) * l2]]; }
const SKIN = '#f2d2b4', SKIN_D = '#d8a888';
// F: {x,y,dir,s, tun:[col,colD,hi], legs, long, step, kneel, armF:[a1,a2], armB:[a1,a2], tilt, mouth, beard, hair, crown, helm, armor, lay, spear, shield, sling, basket, goldScale, face}
function drawFig(g, F) {
  const s = F.s || 1, lay = F.lay ?? 1, la = clamp(lay * 3), lb = clamp(lay * 3 - 1), lc = clamp(lay * 3 - 2);
  if (lay <= 0) return null;
  const kneel = F.kneel || 0, step = F.step || 0, hipY = lerp(-100, -52, kneel), shY = hipY - 72, dy = hipY + 100, gs = F.goldScale || 1;
  const T = F.tun, inks = { push: (...ps) => { if (lc > 0) for (const p of ps) if (p) { g.save(); g.globalAlpha = lc; ink(g, p, 2.4); g.restore(); } } };
  g.save(); g.translate(F.x, F.y + (F.bob || 0)); if (F.rot) g.rotate(F.rot); g.scale(F.dir * s, s);
  const legW = 13;
  let legB, legF;
  if (kneel > .5) { legF = tubePath([[6, hipY], [46, hipY + 2], [44, 0]], [legW, legW, 11]); legB = tubePath([[-6, hipY], [-6, -6], [-52, -2]], [legW, legW, 11]); }
  else { const kx = 4; legB = tubePath([[-6, hipY], [-8 - 8 * step + kx, hipY / 2], [-10 - 16 * step, 0]], [legW, legW, 11]); legF = tubePath([[6, hipY], [8 + 8 * step + kx, hipY / 2], [10 + 16 * step, 0]], [legW, legW, 11]); }
  const sh = [0, shY], aB = armPts([-6, shY + 4], ...(F.armB || [-.15, .2])), aF = armPts([6, shY + 4], ...(F.armF || [.15, .2]));
  const armBP = tubePath(aB, [15, 13, 11]), armFP = tubePath(aF, [15, 13, 11]);
  const hem = F.hem ?? (F.long ? -4 : hipY + 44), hw = F.long ? 46 : 32;
  const tunic = P2(q => { q.moveTo(-22, shY - 6); q.bezierCurveTo(-8, shY - 12, 8, shY - 12, 22, shY - 6); q.bezierCurveTo(26, shY + 30, 22, hipY - 10, hw + step * 5, hem); q.bezierCurveTo(hw * .4, hem + 6, -hw * .4, hem + 6, -hw - step * 4, hem); q.bezierCurveTo(-24, hipY - 10, -26, shY + 30, -22, shY - 6); q.closePath(); });
  const hx = 4 + (F.headX || 0), hy = shY - 36, tilt = F.tilt || 0;
  const face = P2(q => q.ellipse(hx, hy, 18, 21, tilt, 0, TAU)), neck = P2(q => q.rect(hx - 8, hy + 12, 14, 18));
  const handF = P2(q => q.arc(aF[2][0], aF[2][1], 7, 0, TAU)), handB = P2(q => q.arc(aB[2][0], aB[2][1], 7, 0, TAU));
  const legCol = F.legs || SKIN, legColD = F.legs ? mixHex(F.legs, '#000000', .3) : SKIN_D;
  if (F.aureole) { const r = 41, d = P2(q => q.arc(hx - 1, hy - 1, r, 0, TAU)); leaf(g, d, [hx - 1 - r, hy - 1 - r, 2 * r, 2 * r], { lw: 2.2, rimW: 3, dim: F.auDim ?? .1, scale: .34 });
    g.strokeStyle = VERM; g.lineWidth = 5; g.lineCap = 'butt'; for (const a of [-Math.PI / 2, 0, Math.PI]) { g.beginPath(); g.moveTo(hx - 1 + Math.cos(a) * 18, hy - 1 + Math.sin(a) * 18); g.lineTo(hx - 1 + Math.cos(a) * (r - 5), hy - 1 + Math.sin(a) * (r - 5)); g.stroke(); } pearls(g, hx - 1, hy - 1, r - 4, 26, 1.7, .95);
    const q = new DOMPoint(hx - 1, hy - 1).matrixTransform(new DOMMatrix().translate(F.x, F.y + (F.bob || 0)).rotate((F.rot || 0) * 180 / Math.PI).scale(F.dir * s, s)); gpush(q.x - 22 * s, q.y - 24 * s, 46 * s, .8); }
  if (lb > 0) {
    g.save(); g.globalAlpha = lb;
    if (F.cloak) { const ck = P2(q => { const B = F.blow || 0, fl = B * 12 * Math.sin(F.flap || 0), f2 = B * 12 * Math.sin((F.flap || 0) + 1.3); q.moveTo(8, shY - 10); q.bezierCurveTo(-30, shY - 4, -40 - B * 34, hipY - B * 30 + fl, -54 - step * 6 - B * 76, hem + 2 - B * 62 + f2); q.quadraticCurveTo(-52 - B * 40, hem - B * 14 + fl, -40 - B * 44, hem + 2 - B * 16); q.bezierCurveTo(-30 - B * 12, hem + 2, -24, hem, -18, hem - 4); q.bezierCurveTo(-16, hipY, -12, shY + 20, 8, shY - 10); q.closePath(); }); paint(g, ck, F.cloak[0], F.cloak[1], 8); inks.push(ck); }
    if (F.spear === 'back') drawSpearShaft(g, aB[2], F);
    paint(g, armBP, mixHex(T[0], '#000000', .15), T[1], 5); paint(g, handB, SKIN, null); inks.push(armBP, handB);
    paint(g, legB, legCol, legColD, 4); paint(g, legF, legCol, legColD, 4); inks.push(legB, legF);
    if (F.bare) for (const fx of kneel > .5 ? [44, -52] : [-10 - 16 * step, 10 + 16 * step]) { const ft = P2(q => { q.moveTo(fx - 6, -13); q.lineTo(fx + 6, -13); q.bezierCurveTo(fx + 8, -8, fx + 20, -8, fx + 23, -2); q.quadraticCurveTo(fx + 23, 2, fx + 17, 2); q.lineTo(fx - 8, 2); q.quadraticCurveTo(fx - 12, -3, fx - 6, -13); q.closePath(); }); paint(g, ft, SKIN, SKIN_D, 2.5); inks.push(ft); g.strokeStyle = INK; g.lineWidth = 1; for (const d of [13, 17]) { g.beginPath(); g.moveTo(fx + d, 1.5); g.lineTo(fx + d + 1.5, -2); g.stroke(); } }
    else for (const fx of kneel > .5 ? [44, -52] : [-10 - 16 * step, 10 + 16 * step]) { const sh2 = P2(q => q.ellipse(fx + 4, -2, 12, 5, 0, 0, TAU)); g.fillStyle = INK; g.fill(sh2); }
    paint(g, tunic, T[0], T[1], 9); inks.push(tunic); if (F.long) { g.save(); g.clip(tunic); g.strokeStyle = T[1]; g.lineWidth = 3; g.lineCap = 'round'; for (const u of [-.55, -.1, .4]) { g.beginPath(); g.moveTo(u * 30, hipY + 2); g.quadraticCurveTo(u * 34, (hipY + hem) / 2, u * (hw + 16) + step * 3, hem - 12); g.stroke(); } g.restore(); }
    if (F.armor > 0) drawArmorOn(g, F.armor, shY, hipY, hx, hy, inks);
    if (F.longhair) { const lh = P2(q => { q.moveTo(hx - 12, hy - 16); q.bezierCurveTo(hx - 28, hy, hx - 26, hy + 26, hx - 30, hy + 46); q.bezierCurveTo(hx - 20, hy + 54, hx - 8, hy + 48, hx - 2, hy + 34); q.lineTo(hx + 2, hy); q.closePath(); }); paint(g, lh, F.hair, mixHex(F.hair, '#000000', .35), 4); inks.push(lh); }
    paint(g, neck, SKIN, null); paint(g, face, SKIN, SKIN_D, 3.5); inks.push(face);
    // hair and beard
    g.save(); g.translate(hx, hy); g.rotate(tilt);
    if (F.hair) { const hr = P2(q => { q.moveTo(-18, -2); q.bezierCurveTo(-22, -28, 10, -32, 18, -14); q.bezierCurveTo(10, -18, 0, -16, -6, -12); q.bezierCurveTo(-8, -6, -10, 2, -14, 8); q.closePath(); }); paint(g, hr, F.hair, mixHex(F.hair, '#000000', .35), 4); inks.push(hr);
      if (F.curls) { g.fillStyle = F.hair; for (const [cx, cy] of [[-18, 2], [-14, -20], [-4, -24], [8, -22], [-20, -10]]) { g.beginPath(); g.arc(cx, cy, 6, 0, TAU); g.fill(); g.strokeStyle = INK; g.lineWidth = 1.4; g.stroke(); } } }
    if (F.beard) { const bd = P2(q => { q.moveTo(-14, 4); q.bezierCurveTo(-12, 26, 4, 34, 14, 26); q.bezierCurveTo(20, 18, 18, 10, 17, 6); q.bezierCurveTo(10, 12, -2, 12, -14, 4); q.closePath(); }); paint(g, bd, F.beard, mixHex(F.beard, '#000000', .35), 4); inks.push(bd); }
    g.restore();
    paint(g, armFP, T[0], T[1], 5); paint(g, handF, SKIN, null); inks.push(armFP, handF);
    g.restore();
  }
  if (lc > 0) { g.save(); g.globalAlpha = lc;
    // face: eye, brow, mouth
    g.save(); g.translate(hx, hy); g.rotate(tilt);
    if (F.sleep) { g.strokeStyle = '#2f1d12'; g.lineWidth = 2; g.beginPath(); g.moveTo(5, -2); g.quadraticCurveTo(9, 1, 13, -2); g.stroke(); } else { if (F.wide) { g.fillStyle = WHITE; g.beginPath(); g.ellipse(8.5, -2, 4.6, 4.4, 0, 0, TAU); g.fill(); g.strokeStyle = '#2f1d12'; g.lineWidth = 1; g.stroke(); } g.fillStyle = '#2f1d12'; g.beginPath(); g.ellipse(9.5, -2, 2.2, 2.8, 0, 0, TAU); g.fill(); }
    g.strokeStyle = '#4a2c16'; g.lineWidth = 1.9; g.beginPath(); if (F.brow === 'angry') { g.moveTo(3, -10); g.lineTo(14, -7); } else if (F.brow === 'fear') { g.moveTo(1, -9); g.quadraticCurveTo(8, -12, 14, -14); } else { g.moveTo(3, -8); g.quadraticCurveTo(8, -11, 13, -8); } g.stroke();
    g.beginPath(); g.moveTo(16, -3); g.quadraticCurveTo(20, 4, 16, 6); g.stroke();
    const m = F.mouth || 0;
    if (m > .05) { g.fillStyle = '#5a1a12'; g.beginPath(); g.ellipse(11, 12, 4.5, 2 + 5 * m, 0, 0, TAU); g.fill(); g.lineWidth = 1.4; g.stroke(); }
    else { g.strokeStyle = '#b5523e'; g.lineWidth = 1.8; g.beginPath(); g.moveTo(7, 12); g.quadraticCurveTo(10, F.frown ? 10 : 14, 13, 12); g.stroke(); }
    if (!F.beard) { g.fillStyle = 'rgba(217,122,138,.35)'; g.beginPath(); g.arc(3, 6, 5, 0, TAU); g.fill(); }
    g.restore();
    hiLine(g, [[-16, shY], [-22, hipY - 20], [-hw + 4, hem - 4]], 2.2, .7); hiLine(g, [[18, shY + 6], [22, hipY - 10]], 2, .55);
    pearlLine(g, [[-hw + 6, hem - 8], [hw - 6, hem - 8]], 10, 2.2, .9);
    g.restore(); }
  if (la > 0) { g.save(); g.globalAlpha = la;
    if (F.belt !== false) leafCord(g, P2(q => { q.moveTo(-22, hipY - 6); q.quadraticCurveTo(0, hipY, 24, hipY - 6); }), 5 / gs, { ink: 2 });
    if (F.crown) { const cr = P2(q => { q.moveTo(hx - 18, hy - 16); q.lineTo(hx - 20, hy - 40); q.lineTo(hx - 10, hy - 28); q.lineTo(hx, hy - 44); q.lineTo(hx + 10, hy - 28); q.lineTo(hx + 20, hy - 40); q.lineTo(hx + 18, hy - 16); q.closePath(); });
      leaf(g, cr, [hx - 22, hy - 46, 44, 32], { lw: 1.8, rimW: 2 }); pearls(g, hx, hy - 19, 0, 1, 2.4); }
    if (F.helm) drawHelm(g, hx, hy, tilt, gs);
    if (F.nemes) { g.save(); g.translate(hx, hy); g.rotate(tilt); const nm = P2(q => { q.moveTo(-24, 4); q.bezierCurveTo(-26, -34, 22, -36, 22, -10); q.lineTo(14, -12); q.bezierCurveTo(10, -20, -10, -22, -14, -6); q.lineTo(-20, 30); q.lineTo(-30, 30); q.closePath(); });
      leaf(g, nm, [-30, -36, 54, 68], { lw: 2, rimW: 3, scale: 1 / gs }); g.save(); g.clip(nm); g.strokeStyle = LAPIS; g.lineWidth = 3.4; for (let k = -40; k < 40; k += 8) { g.beginPath(); g.moveTo(-40, k); g.lineTo(40, k + 6); g.stroke(); } g.restore(); ink(g, nm, 2); g.restore(); }
    if (F.plates) drawPlates(g, shY, hipY, hem, hw, gs, legF, legB, kneel);
    if (F.shield) { const c = [aF[2][0] + 8, aF[2][1] - 4], sp = P2(q => q.arc(c[0], c[1], 30, 0, TAU)); paint(g, sp, F.shield[0], F.shield[1], 7); ink(g, sp, 2.2); pearls(g, c[0], c[1], 24, 14, 2, .85);
      const bo = P2(q => q.arc(c[0], c[1], 9, 0, TAU)); leaf(g, bo, [c[0] - 9, c[1] - 9, 18, 18], { lw: 1.4, rimW: 2 }); }
    g.restore(); }
  if (F.spear === 'front' && lb > 0) drawSpearShaft(g, aF[2], F);
  if (F.staff && lb > 0) { const h = aF[2], up = F.staffUp ?? 150, dn = F.staffDown ?? 80, sh = P2(q => q.rect(h[0] - 4.5, h[1] - up, 9, up + dn)); paint(g, sh, WOOD, WOOD_D, 2); ink(g, sh, 1.8); g.fillStyle = INK; g.beginPath(); g.arc(h[0], h[1] - up, 7, 0, TAU); g.fill(); }
  if (F.tambourine && lb > 0) { const h = aF[2], c = [h[0] + 6, h[1] - 12], tb = P2(q => q.arc(c[0], c[1], 24, 0, TAU)); leaf(g, tb, [c[0] - 24, c[1] - 24, 48, 48], { lw: 2, rimW: 3 });
    const sk = P2(q => q.arc(c[0], c[1], 16, 0, TAU)); paint(g, sk, '#efe2c4', '#c9b386', 3); ink(g, sk, 1.4); gpush(...[c[0], c[1]], 30, .8); }
  if (F.basket && lb > 0) { const b = aB[2], bk = P2(q => { q.moveTo(b[0] - 18, b[1] + 6); q.lineTo(b[0] + 18, b[1] + 6); q.lineTo(b[0] + 13, b[1] + 34); q.lineTo(b[0] - 13, b[1] + 34); q.closePath(); });
    paint(g, bk, OCHRE, OCHRE_D, 5); ink(g, bk, 2); g.strokeStyle = OCHRE_D; g.lineWidth = 1.6; for (let k = 0; k < 3; k++) { g.beginPath(); g.moveTo(b[0] - 16 + k, b[1] + 14 + k * 7); g.lineTo(b[0] + 16 - k, b[1] + 14 + k * 7); g.stroke(); }
    g.fillStyle = '#c9a57a'; g.beginPath(); g.ellipse(b[0] - 6, b[1] + 4, 8, 6, 0, 0, TAU); g.ellipse(b[0] + 7, b[1] + 3, 7, 6, 0, 0, TAU); g.fill(); }
  let slingOut = null;
  if (F.sling && lb > 0) slingOut = drawSling(g, aF[2], F.sling);
  g.restore();
  const M = new DOMMatrix().translate(F.x, F.y + (F.bob || 0)).rotate((F.rot || 0) * 180 / Math.PI).scale(F.dir * s, s);
  const W2 = (p) => { const q = new DOMPoint(p[0], p[1]).matrixTransform(M); return [q.x, q.y]; };
  if (F.plates || F.helm) gpush(...W2([hx, hy - 20]), 60 * s, 1);
  return { head: W2([hx, hy]), handF: W2(aF[2]), handB: W2(aB[2]), pouch: slingOut ? W2(slingOut) : null, M };
}
function drawSpearShaft(g, h, F) {
  const top = F.spearLen || 330, sh = P2(q => q.rect(h[0] - 4, h[1] - top, 8, top + 70));
  paint(g, sh, WOOD, WOOD_D, 2); ink(g, sh, 1.8);
  const tip = P2(q => { q.moveTo(h[0] - 10, h[1] - top + 4); q.lineTo(h[0], h[1] - top - 56); q.lineTo(h[0] + 10, h[1] - top + 4); q.closePath(); });
  leaf(g, tip, [h[0] - 10, h[1] - top - 56, 20, 60], { lw: 1.6, rimW: 2, scale: 1 / (F.goldScale || 1) });
}
function drawHelm(g, hx, hy, tilt, gs) {
  g.save(); g.translate(hx, hy); g.rotate(tilt);
  const dome = P2(q => { q.moveTo(-22, 2); q.bezierCurveTo(-24, -34, 20, -36, 22, -6); q.lineTo(20, -2); q.lineTo(-6, -4); q.lineTo(-8, 14); q.lineTo(-22, 12); q.closePath(); });
  leaf(g, dome, [-24, -36, 48, 52], { lw: 2, rimW: 3, scale: 1 / gs });
  const crest = P2(q => { q.moveTo(-14, -28); q.bezierCurveTo(-10, -52, 14, -50, 16, -26); q.bezierCurveTo(8, -36, -6, -36, -14, -28); q.closePath(); });
  paint(g, crest, VERM, VERM_D, 3); ink(g, crest, 1.6);
  g.fillStyle = 'rgba(92,48,4,.6)'; for (let k = 0; k < 9; k++) { g.beginPath(); g.arc(-18 + k * 4.4, -6 + Math.sin(k * .5) * 1.5, 1.1, 0, TAU); g.fill(); }
  g.restore();
}
function drawPlates(g, shY, hipY, hem, hw, gs, legF, legB, kneel) {
  const br = P2(q => { q.moveTo(-23, shY - 4); q.bezierCurveTo(-6, shY - 10, 8, shY - 10, 24, shY - 4); q.lineTo(26, hipY + 6); q.quadraticCurveTo(0, hipY + 14, -26, hipY + 6); q.closePath(); });
  leaf(g, br, [-28, shY - 12, 56, hipY - shY + 28], { lw: 2, rimW: 3, scale: 1 / gs });
  g.save(); g.clip(br); g.strokeStyle = 'rgba(100,54,6,.55)'; g.lineWidth = 1.2;
  for (let r = 0; r < 9; r++) for (let k = -4; k <= 4; k++) { const x = k * 7 + (r % 2) * 3.5, y = shY + r * 8; g.beginPath(); g.arc(x, y, 4, 0, Math.PI); g.stroke(); }
  g.restore();
  for (const sx of [-1, 1]) { const gr = P2(q => q.rect(sx * 10 - 7 + (sx > 0 ? 2 : -2), -44, 14, 34)); leaf(g, gr, [sx * 10 - 9, -44, 18, 34], { lw: 1.6, rimW: 2, scale: 1 / gs }); }
}
function drawArmorOn(g, k, shY, hipY, hx, hy, inks) {   // Saul's armour on the boy: too big. k = 1 worn, it slides down as k → 0
  const off = (1 - k) * 120;
  const mail = P2(q => { q.moveTo(-30, shY - 4 + off); q.lineTo(30, shY - 4 + off); q.lineTo(40, hipY + 62 + off); q.lineTo(-40, hipY + 62 + off); q.closePath(); });
  paint(g, mail, ASH, ASH_D, 8); inks.push(mail);
  g.save(); g.clip(mail); g.strokeStyle = 'rgba(60,62,72,.6)'; g.lineWidth = 1.4; for (let y = shY; y < hipY + 70 + off; y += 7) for (let x = -40; x < 40; x += 8) { g.beginPath(); g.arc(x + ((y / 7) % 2) * 4, y + off, 3.2, 0, Math.PI); g.stroke(); } g.restore();
  const hm = P2(q => { q.moveTo(hx - 30, hy + 10 + off * 1.2); q.bezierCurveTo(hx - 32, hy - 44 + off * 1.2, hx + 30, hy - 46 + off * 1.2, hx + 30, hy + 6 + off * 1.2); q.lineTo(hx + 4, hy - 2 + off * 1.2); q.lineTo(hx - 4, hy + 18 + off * 1.2); q.closePath(); });
  paint(g, hm, ASH, ASH_D, 6); inks.push(hm);
}
function drawSling(g, h, S) {   // S: {whirl 0..1, ph (angle), stone bool}
  const W = S.whirl || 0;
  let p;
  if (W > 0) { const R = 70 * W + 26; p = [h[0] + Math.cos(S.ph) * R, h[1] - 30 * W + Math.sin(S.ph) * R * .55]; }
  else p = [h[0] + 6, h[1] + 52];
  g.strokeStyle = '#5a3a1e'; g.lineWidth = 2.6; g.lineCap = 'round';
  g.beginPath(); g.moveTo(h[0], h[1]); g.quadraticCurveTo((h[0] + p[0]) / 2 + 6, (h[1] + p[1]) / 2 + 4, p[0] - 5, p[1]); g.moveTo(h[0], h[1]); g.quadraticCurveTo((h[0] + p[0]) / 2 - 6, (h[1] + p[1]) / 2 - 4, p[0] + 5, p[1]); g.stroke();
  if (W > .3) { g.strokeStyle = `rgba(255,252,238,${.55 * W})`; g.lineWidth = 3 * LWH; const R = 70 * W + 26; g.beginPath(); g.ellipse(h[0], h[1] - 30 * W, R, R * .55, 0, S.ph - 1.6, S.ph - .15); g.stroke(); }
  const pu = P2(q => q.ellipse(p[0], p[1], 10, 7, 0, 0, TAU)); g.fillStyle = '#6e4424'; g.fill(pu); ink(g, pu, 1.6);
  if (S.stone) { g.fillStyle = '#efece4'; g.beginPath(); g.arc(p[0], p[1] - 3, 5.5, 0, TAU); g.fill(); g.strokeStyle = INK; g.lineWidth = 1.2; g.stroke(); }
  return p;
}
function drawSheep(g, x, y, dir, k = 1, t = 0) {
  if (k <= 0) return; g.save(); g.globalAlpha = clamp(k * 2); g.translate(x, y); g.scale(dir, 1);
  g.strokeStyle = INK; g.lineWidth = 4; for (const lx of [-18, -6, 10, 20]) { g.beginPath(); g.moveTo(lx, -14); g.lineTo(lx + Math.sin(t * 6 + lx) * 3, 0); g.stroke(); }
  const b = P2(q => q.ellipse(0, -30, 34, 21, 0, 0, TAU)); paint(g, b, '#f1ece0', '#c9bfa8', 7); ink(g, b, 2);
  for (let i = 0; i < 9; i++) { const a = i / 9 * TAU; g.strokeStyle = 'rgba(150,140,120,.8)'; g.lineWidth = 1.5; g.beginPath(); g.arc(Math.cos(a) * 20, -30 + Math.sin(a) * 11, 5, 0, Math.PI * 1.4); g.stroke(); }
  const hd = P2(q => q.ellipse(34, -36 + Math.sin(t * 2) * 2, 10, 8, .3, 0, TAU)); g.fillStyle = '#3a2a22'; g.fill(hd); ink(g, hd, 1.6);
  g.fillStyle = 'rgba(255,252,240,.9)'; g.beginPath(); g.arc(37, -38, 1.6, 0, TAU); g.fill();
  g.restore();
}
function drawStone(g, x, y, r = 7) { const p = P2(q => q.ellipse(x, y, r, r * .8, .3, 0, TAU)); g.fillStyle = '#efece4'; g.fill(p); rimShade(g, p, '#b8b3a6', 2.5); ink(g, p, 1.6); maskErase(g, p); g.fillStyle = 'rgba(255,255,255,.95)'; g.beginPath(); g.arc(x - r * .3, y - r * .3, r * .22, 0, TAU); g.fill(); }
function drawPile(g, x, y) {   // the armour given back, heaped on the ground
  const m = P2(q => { q.moveTo(x - 60, y); q.quadraticCurveTo(x - 40, y - 40, x, y - 34); q.quadraticCurveTo(x + 46, y - 34, x + 62, y); q.closePath(); }); paint(g, m, ASH, ASH_D, 6); ink(g, m, 2);
  g.save(); g.clip(m); g.strokeStyle = 'rgba(60,62,72,.6)'; g.lineWidth = 1.4; for (let yy = y - 40; yy < y; yy += 7) for (let xx = x - 60; xx < x + 60; xx += 8) { g.beginPath(); g.arc(xx, yy, 3.2, 0, Math.PI); g.stroke(); } g.restore();
  const hm = P2(q => { q.moveTo(x + 10, y - 26); q.bezierCurveTo(x + 8, y - 74, x + 66, y - 74, x + 66, y - 24); q.closePath(); }); paint(g, hm, ASH, ASH_D, 6); ink(g, hm, 2);
  hiLine(g, [[x + 22, y - 50], [x + 40, y - 60]], 2, .7);
}

// ---------------------------------------------------------------- horse, chariot, wheel
function drawWheel(g, x, y, r, rot, o = {}) {   // a gold chariot wheel: rim, spokes, hub (gold leaf, dimmable)
  const rim = P2(q => { q.arc(x, y, r, 0, TAU); q.moveTo(x + r * .78, y); q.arc(x, y, r * .78, 0, TAU, true); });
  leaf(g, rim, [x - r, y - r, 2 * r, 2 * r], { lw: o.lw || 2, rimW: 3, rule: 'evenodd', scale: o.scale || 1 });
  for (let k = 0; k < 6; k++) { const a = rot + k * Math.PI / 3, sp = P2(q => { q.moveTo(x, y); q.lineTo(x + Math.cos(a) * r * .8, y + Math.sin(a) * r * .8); }); leafCord(g, sp, r * .09, { ink: 2 }); }
  const hub = P2(q => q.arc(x, y, r * .2, 0, TAU)); leaf(g, hub, [x - r * .2, y - r * .2, r * .4, r * .4], { lw: 1.6, rimW: 2 });
  gpush(x, y, r * 2.2, 1);
}
function drawHorse(g, x, y, dir, ph, col = ['#efe6d6', '#c9bba3']) {   // a medieval horse in profile, galloping when ph moves
  g.save(); g.translate(x, y); g.scale(dir, 1);
  const legs = [[-52, .0], [-34, .5], [36, .25], [54, .75]];
  for (const [lx, o] of legs) { const a = Math.sin((ph + o) * TAU) * .5, k = [lx + Math.sin(a) * 30, -10]; const lg = tubePath([[lx, -70], [lx + Math.sin(a) * 18, -38], k], [12, 10, 9]); paint(g, lg, col[1], mixHex(col[1], '#000000', .25), 3); ink(g, lg, 2); g.fillStyle = INK; g.beginPath(); g.ellipse(k[0], k[1] + 2, 7, 4, 0, 0, TAU); g.fill(); }
  const body = P2(q => { q.moveTo(-70, -96); q.bezierCurveTo(-60, -124, 40, -124, 62, -104); q.bezierCurveTo(74, -92, 70, -70, 52, -64); q.bezierCurveTo(10, -58, -40, -58, -62, -66); q.bezierCurveTo(-76, -72, -78, -86, -70, -96); q.closePath(); });
  paint(g, body, col[0], col[1], 8); ink(g, body, 2.4);
  const neck = P2(q => { q.moveTo(46, -104); q.bezierCurveTo(60, -140, 72, -160, 84, -172); q.bezierCurveTo(100, -174, 116, -160, 120, -146); q.bezierCurveTo(112, -140, 100, -144, 92, -140); q.bezierCurveTo(84, -120, 76, -100, 66, -88); q.closePath(); });
  paint(g, neck, col[0], col[1], 6); ink(g, neck, 2.4);
  g.fillStyle = VERM; const mane = P2(q => { q.moveTo(48, -110); q.bezierCurveTo(58, -146, 70, -164, 82, -176); q.lineTo(76, -160); q.bezierCurveTo(66, -140, 60, -124, 56, -104); q.closePath(); }); g.fill(mane); ink(g, mane, 1.6);
  const tail = P2(q => { q.moveTo(-70, -94); q.bezierCurveTo(-100, -96, -110, -70, -104, -46); q.bezierCurveTo(-96, -66, -86, -80, -68, -84); q.closePath(); }); paint(g, tail, col[1], null); ink(g, tail, 1.6);
  g.fillStyle = INK; g.beginPath(); g.arc(102, -160, 3, 0, TAU); g.fill();
  leafCord(g, P2(q => { q.moveTo(86, -150); q.lineTo(112, -150); q.moveTo(60, -100); q.lineTo(-20, -96); }), 3, { ink: 1.4 });
  pearlLine(g, [[-56, -70], [40, -68]], 12, 2, .8);
  g.restore();
}
function drawChariot(g, C, t) {   // C: {x, y, dir, ph, driver, pharaoh, s}
  const s = C.s || 1;
  g.save(); g.translate(C.x, C.y); g.scale(s, s);
  drawHorse(g, C.dir * 120, 0, C.dir, C.ph);
  const pole = P2(q => { q.moveTo(C.dir * 10, -60); q.lineTo(C.dir * 100, -96); }); g.strokeStyle = WOOD_D; g.lineWidth = 5; g.stroke(pole);
  drawFig(g, { x: C.dir * -6, y: -40, dir: C.dir, s: .9, tun: C.pharaoh ? [ULTRA, ULTRA_D, LAPIS_L] : [LILAC, LILAC_D, LILAC_L], legs: '#5a4a6a', armF: [1.2, -.5], armB: [.9, -.3],
    nemes: !!C.pharaoh, helm: !C.pharaoh, belt: true, spear: C.pharaoh ? null : 'back', spearLen: 180, frown: true, brow: 'angry' });
  const box = P2(q => { q.moveTo(-50, -40); q.lineTo(40, -40); q.lineTo(52, -96); q.quadraticCurveTo(10, -108, -44, -92); q.closePath(); });
  paint(g, box, VERM, VERM_D, 7); ink(g, box, 2.4); pearlLine(g, [[-44, -50], [36, -50]], 10, 2, .85);
  drawWheel(g, -4, -28, 30, (C.ph || 0) * TAU * C.dir);
  g.restore();
}
// ---------------------------------------------------------------- the pillar: cloud by day, gold fire by night
function drawPillar(g, x, y, h, fire, t) {
  const w = 120, sway = Math.sin(t * 1.3) * 10;
  const P = P2(q => { q.moveTo(x - w / 2, y); q.bezierCurveTo(x - w * .7, y - h * .4, x - w * .3 + sway, y - h * .7, x - w * .5 + sway, y - h * .92);
    for (let k = 0; k < 7; k++) { const u = k / 6, xx = x - w * .5 + u * w + sway, yy = y - h * .92 - Math.sin(u * Math.PI) * h * .1 - (k % 2 ? 40 : 0); q.lineTo(xx, yy); }
    q.bezierCurveTo(x + w * .3 + sway, y - h * .7, x + w * .7, y - h * .4, x + w / 2, y); q.closePath(); });
  if (fire > 0) { leaf(g, P, [x - w, y - h * 1.1, w * 2, h * 1.1], { lw: 3, rimW: 8, dim: lerp(.6, 0, fire) });
    g.save(); g.clip(P); g.strokeStyle = `rgba(200,50,31,${.5 * fire})`; g.lineWidth = 6; for (let k = 0; k < 9; k++) { const yy = y - k * h / 9 - ((t * 120) % (h / 9)); g.beginPath(); g.moveTo(x - w * .4, yy); g.quadraticCurveTo(x + sway * .5, yy - 40, x + w * .4, yy); g.stroke(); } g.restore();
    for (let k = 0; k < 6; k++) gpush(x + sway * .5, y - h * (.15 + k * .15), 120, 1.1); }
  else { g.fillStyle = '#eef0f8'; g.fill(P); rimShade(g, P, 'rgba(110,140,210,.65)', 18); ink(g, P, 2.4); maskErase(g, P); }
}
