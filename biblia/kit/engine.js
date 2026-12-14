'use strict';
// Escrituras Iluminadas engine: light only on gold (glintPass per leaf square), the speech scroll, the quatrefoil holy card, render(t).
// The episode provides: TIMING (voice/timing.js: [{id, s, e, sub:[...]}]), EP = {title, ref, dur}, buildWorld(), drawWorld(g, st),
// shot(t) -> {c:{x,y,z,r}, st, amb, lights:[...], overlay?(g, M), glow?:[[x,y]]}, episodeEvents() -> [{t, type, ...}].
// Vertical (?v=1): 1080×1920; cameras keep their centre and zoom out by ZV, the scroll wraps to two lines, the card shrinks.
const ZV = VERT ? .72 : 1;
const SUBS = [];
TIMING.forEach((l, li) => { const n = l.sub.reduce((s, p) => s + p.length, 0); let t = l.s;
  l.sub.forEach((p, k) => { const d = (l.e - l.s) * p.length / n; SUBS.push([t, k === l.sub.length - 1 ? l.e : t + d, p, li]); t += d; }); });
for (let i = 0; i < SUBS.length; i++) { const nx = SUBS[i + 1]; SUBS[i][1] = nx ? (nx[3] === SUBS[i][3] ? nx[0] - .02 : Math.min(nx[0] - .02, SUBS[i][1] + .6)) : SUBS[i][1] + .6; }
const LS_ = (i) => TIMING[i];   // line i (0-based): .s start, .e end (film seconds)
let FR, FRg, MC, MCg, OCC, OCCg, OCCd = null;
function resetCtx(g) { if (g.reset) g.reset(); g.__gp = g.__sp = g.__paint = g.__gf = g.__gff = null; }

// ---------------------------------------------------------------- light (from the library demo's technique)
function lightAt(lights, x, y) {
  let v = 0; for (const L of lights) {
    if (L.type === 'r') { const d = Math.hypot(x - L.x, y - L.y) / L.r; if (d < 1) v += L.a * Math.pow(1 - d, 1.4); }
    else if (L.type === 'b') { const d = ((x - L.x) * L.nx + (y - L.y) * L.ny) / L.w; v += L.a * Math.exp(-d * d); }
    else if (L.type === 'o') { const d = (Math.hypot(x - L.x, y - L.y) - L.rad) / L.w; v += L.a * Math.exp(-d * d); }
  } return v;
}
const SCR_LS = .6;
let GW, GWg, GWD, GWI;
function glintPass(M, lights, amb) {
  if (!lights.length && amb <= 0) { if (GWD) GWD.fill(0); return; }
  const md = MCg.getImageData(0, 0, W, H).data, img = ctx.getImageData(0, 0, W, H), fd = img.data;
  if (!GW) { GW = cnv(W / 4, H / 4); GWg = GW.getContext('2d'); GWD = new Float32Array(W / 4 * H / 4); GWI = GWg.createImageData(W / 4, H / 4); }
  GWD.fill(0); const QW = W / 4;
  const inv = M.inverse(), ia = inv.a, ib = inv.b, ic = inv.c, id = inv.d, ie = inv.e, iff = inv.f;
  const Ls = lights.map(L => ({ ...L, r2: L.r ? L.r * L.r : 0 }));
  let ci = 1e9, cj = 1e9, nx = 1, ny = 0, th = 0, fam = 0, tone = 0, ox = 0;
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      const p = (y * W + x) * 4, A = md[p + 3]; if (A < 6) continue;
      const wx = ia * x + ic * y + ie, wy = ib * x + id * y + iff, scr = md[p + 1] < 128;
      const fx = scr ? x / SCR_LS : wx, fy = scr ? y / SCR_LS : wy;
      const j = Math.floor(fy / LS), ro = rowOff(j), i = Math.floor((fx + ro) / LS), gk = scr ? .6 : 1;
      if (i !== ci || j !== cj) { ci = i; cj = j; ox = ro; th = leafTilt(i, j); nx = Math.cos(th); ny = Math.sin(th); const fa = .5 + .5 * Math.cos(th - .9); fam = fa * fa * fa * fa; tone = leafTone(i, j); }
      const lu = (fx + ox) / LS - i - .5, lv = fy / LS - j - .5, cup = 1 + .55 * (lu * nx + lv * ny);
      let R = amb * (.55 + .55 * fam);
      for (let k = 0; k < Ls.length; k++) { const L = Ls[k];
        if (L.type === 'r') { const dx = wx - L.x, dy = wy - L.y, d2 = dx * dx + dy * dy; if (d2 >= L.r2) continue; const d = Math.sqrt(d2), v = L.a * Math.pow(1 - d / L.r, 1.4);
          let f = .5 + .5 * (dx * nx + dy * ny) / (d + 1e-3); f *= f; R += v * (.5 + .75 * f); }
        else if (L.type === 'b') { const dd = ((wx - L.x) * L.nx + (wy - L.y) * L.ny) / L.w; if (dd > 3 || dd < -3) continue; const v = L.a * Math.exp(-dd * dd);
          let f = .5 + .5 * Math.cos(dd * 1.9 + th); f *= f; R += v * (.45 + .8 * f); }
        else { const dx = wx - L.x, dy = wy - L.y, dd = (Math.sqrt(dx * dx + dy * dy) - L.rad) / L.w; if (dd > 3 || dd < -3) continue; const v = L.a * Math.exp(-dd * dd);
          let f = .5 + .5 * Math.cos(dd * 2.2 + th); f *= f; R += v * (.5 + .8 * f); }
      }
      if (R < .004) continue;
      const k = A / 255 * Math.min(R * cup * gk, 2.2) * (.9 + .2 * tone);
      if (k > .6) GWD[(y >> 2) * QW + (x >> 2)] += (k - .6);
      const f = .82 * (1 - Math.exp(-1.15 * k)), r0 = fd[p], g0 = fd[p + 1], b0 = fd[p + 2];
      fd[p] = Math.min(255, r0 * (1 + .5 * k) + (250 - r0) * f); fd[p + 1] = Math.min(232, g0 * (1 + .45 * k) + (204 - g0) * f); fd[p + 2] = Math.min(150, b0 * (1 + .2 * k) + (96 - b0) * f);
    }
  }
  ctx.putImageData(img, 0, 0);
}
function glowPass(gain) {
  if (!GWD) return; const n = GWD.length, d = GWI.data;
  for (let i = 0; i < n; i++) { const v = Math.min(1, GWD[i] / 16 * gain); d[i * 4] = 255; d[i * 4 + 1] = 196; d[i * 4 + 2] = 110; d[i * 4 + 3] = 255 * v * v; }
  GWg.putImageData(GWI, 0, 0);
  ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'lighter';
  ctx.filter = 'blur(10px)'; ctx.globalAlpha = .5; ctx.drawImage(GW, 0, 0, W, H);
  ctx.filter = 'blur(36px)'; ctx.globalAlpha = .45; ctx.drawImage(GW, 0, 0, W, H);
  ctx.restore();
}
function hidden(M, x, y) { if (!OCCd) return false; const q = new DOMPoint(x, y).matrixTransform(M), X = Math.round(q.x), Y = Math.round(q.y); if (X < 0 || Y < 0 || X >= W || Y >= H) return false; return OCCd[(Y * W + X) * 4 + 3] > 100; }
function flashes(M, lights) {
  ctx.setTransform(M); ctx.globalCompositeOperation = 'lighter'; const z = Math.hypot(M.a, M.b);
  for (const p of GP) {
    const v = lightAt(lights, p.x, p.y) * p.k; if (v < .55 || hidden(M, p.x, p.y)) continue; const a = clamp((v - .55) * 1.4), r = Math.min(p.r * (.4 + .45 * a), 160 / z);
    const rg = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, r * .5); rg.addColorStop(0, `rgba(255,246,215,${.4 * a})`); rg.addColorStop(1, 'rgba(255,232,160,0)'); ctx.fillStyle = rg; ctx.beginPath(); ctx.arc(p.x, p.y, r * .5, 0, TAU); ctx.fill();
    ctx.fillStyle = `rgba(255,250,232,${.8 * a})`;
    for (const an of [0, Math.PI / 2, Math.PI / 4, -Math.PI / 4]) { const rr = an % (Math.PI / 2) ? r * .45 : r; ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(an + .2); ctx.beginPath(); ctx.moveTo(-rr, 0); ctx.quadraticCurveTo(0, -rr * .06, rr, 0); ctx.quadraticCurveTo(0, rr * .06, -rr, 0); ctx.fill(); ctx.restore(); }
  }
  ctx.globalCompositeOperation = 'source-over';
}


// ---------------------------------------------------------------- the speech scroll (one width, one place)
function subAt(t) {
  let cur = null, idx = -1; SUBS.forEach((s, i) => { if (t >= s[0] - .25 && t < s[1] + .35) { cur = s; idx = i; } });
  if (!cur) return null;
  const prev = SUBS[idx - 1], next = SUBS[idx + 1];
  const joinedIn = prev && cur[0] - prev[1] < .9, joinedOut = next && next[0] - cur[1] < .9;
  const open = (joinedIn ? 1 : eo(seg(t, cur[0] - .25, cur[0] + .1))) * (joinedOut ? 1 : 1 - ss(seg(t, cur[1] + .05, cur[1] + .35)));
  return { s: cur, open, prev: joinedIn ? prev : null };
}
const SUBF = VERT ? 46 : 38;
let BANDW = 0;
function wrapLines(g, text, maxW) { if (g.measureText(text).width <= maxW) return [text]; const w = text.split(' '); let best = null;
  for (let k = 1; k < w.length; k++) { const a = w.slice(0, k).join(' '), b = w.slice(k).join(' '), m = Math.max(g.measureText(a).width, g.measureText(b).width); if (!best || m < best[0]) best = [m, a, b]; } return [best[1], best[2]]; }
function bandWidth(g) { if (!BANDW) { g.font = SUBF + 'px Fell'; const maxW = VERT ? W - 190 : 1e9; SUBS.forEach(s => wrapLines(g, s[2], maxW).forEach(l => BANDW = Math.max(BANDW, g.measureText(l).width))); } return BANDW; }
function drawBanderole(g, t) {
  const A = subAt(t); if (!A || A.open <= 0) return;
  const s = A.s, open = A.open;
  g.setTransform(1, 0, 0, 1, 0, 0); g.font = SUBF + 'px Fell';
  const two = VERT, cx = W / 2, cy = VERT ? H * .83 : 984, hw = (bandWidth(g) / 2 + (VERT ? 40 : 60)) * open, h = two ? 136 : 78;
  for (const sd of [-1, 1]) { const ex = cx + sd * hw; const tail = P2(q => { q.moveTo(ex - sd * 6, cy - h / 2 + 18); q.lineTo(ex + sd * 46, cy - h / 2 + 28); q.lineTo(ex + sd * 28, cy + 4); q.lineTo(ex + sd * 52, cy + h / 2 + 18); q.lineTo(ex - sd * 6, cy + h / 2 - 6); q.closePath(); });
    g.fillStyle = '#d8c69c'; g.fill(tail); rimShade(g, tail, '#a8926a', 8); g.strokeStyle = INK; g.lineWidth = 3; g.lineJoin = 'round'; g.stroke(tail); }
  const band = P2(q => { q.moveTo(cx - hw, cy - h / 2); q.bezierCurveTo(cx - hw * .4, cy - h / 2 - 9, cx + hw * .4, cy - h / 2 + 8, cx + hw, cy - h / 2); q.lineTo(cx + hw, cy + h / 2);
    q.bezierCurveTo(cx + hw * .4, cy + h / 2 + 8, cx - hw * .4, cy + h / 2 - 9, cx - hw, cy + h / 2); q.closePath(); });
  g.fillStyle = VELL; g.fill(band); g.save(); g.clip(band); g.globalAlpha = .5; g.fillStyle = g.__sp || (g.__sp = g.createPattern(SPKC, 'repeat')); g.fillRect(cx - hw, cy - h, hw * 2, h * 2); g.restore();
  rimShade(g, band, '#c9b386', 8); g.strokeStyle = INK; g.lineWidth = 3; g.stroke(band);
  const write = (S, wipe, alpha) => { g.save(); g.globalAlpha = alpha * clamp((open - .2) / .3); g.clip(band); g.beginPath(); g.rect(cx - hw, 0, hw * 2 * wipe, H); g.clip();
    g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.font = SUBF + 'px Fell'; g.fillStyle = '#4a2c16';
    const ls = wrapLines(g, S[2], VERT ? W - 190 : 1e9); if (ls.length === 1) g.fillText(ls[0], cx, cy + SUBF * .32); else { g.fillText(ls[0], cx, cy - SUBF * .28); g.fillText(ls[1], cx, cy + SUBF * .92); }
    g.restore(); TX.push({ id: 'sub', text: S[2], x0: cx - hw, y0: cy - h / 2, x1: cx + hw, y1: cy + h / 2 }); };
  if (A.prev && t < s[0]) write(A.prev, 1, 1 - ss(seg(t, s[0] - .25, s[0] - .02)));
  if (t >= s[0]) write(s, eo(seg(t, s[0], s[0] + .5)), 1);
}
// ---------------------------------------------------------------- quatrefoil frame (gold ground, punched diaper, vermilion band with pearls)
let OV, OVg, OM, OMg;
function quatrefoil(cx, cy, Lx, Ly, R) {
  const C = [[cx + Lx, cy], [cx, cy + Ly], [cx - Lx, cy], [cx, cy - Ly]], P = [];
  for (let i = 0; i < 4; i++) { const A = C[i], B = C[(i + 1) % 4], mx = (A[0] + B[0]) / 2, my = (A[1] + B[1]) / 2, dx = B[0] - A[0], dy = B[1] - A[1], d = Math.hypot(dx, dy), h = Math.sqrt(Math.max(0, R * R - d * d / 4));
    const p1 = [mx - dy / d * h, my + dx / d * h], p2 = [mx + dy / d * h, my - dx / d * h]; P.push(Math.hypot(p1[0] - cx, p1[1] - cy) > Math.hypot(p2[0] - cx, p2[1] - cy) ? p1 : p2); }
  return P2(q => { for (let i = 0; i < 4; i++) { const c = C[i], a0 = Math.atan2(P[(i + 3) % 4][1] - c[1], P[(i + 3) % 4][0] - c[0]), a1 = Math.atan2(P[i][1] - c[1], P[i][0] - c[0]); q.arc(c[0], c[1], R, a0, a1, false); } q.closePath(); });
}
function goldGround(o, s, cx, cy, dimv) {
  leaf(o, P2(q => q.rect(-50, -50, W + 100, H + 100)), [-50, -50, W + 100, H + 100], { dim: dimv, line: false, rim: false, nomask: true, scale: SCR_LS });
  o.strokeStyle = 'rgba(100,54,6,.42)'; o.lineWidth = 1.4; const step = 64 * s;
  for (let k = -40; k <= 40; k++) { o.beginPath(); o.moveTo(cx + k * step, -60); o.lineTo(cx + k * step + 1300, 1240); o.stroke(); o.beginPath(); o.moveTo(cx + k * step, -60); o.lineTo(cx + k * step - 1300, 1240); o.stroke(); }
  o.fillStyle = 'rgba(100,54,6,.6)';
  for (let i = -20; i <= 20; i++) for (let j = -12; j <= 12; j++) { const x = cx + i * step, y = cy + j * step; if (x < -40 || x > W + 40 || y < -40 || y > H + 40) continue;
    for (let a = 0; a < 6; a++) { o.beginPath(); o.arc(x + Math.cos(a * TAU / 6) * 7 * s, y + Math.sin(a * TAU / 6) * 7 * s, 1.9 * s, 0, TAU); o.fill(); } o.beginPath(); o.arc(x, y, 2.2 * s, 0, TAU); o.fill(); }
}
function maskOverlay(holePath) {   // gold ground lit as screen leaf; the world under it gets no light
  const m = OMg; m.setTransform(1, 0, 0, 1, 0, 0); m.globalCompositeOperation = 'source-over'; m.clearRect(0, 0, W, H);
  m.fillStyle = '#f00'; m.fillRect(0, 0, W, H); if (holePath) { m.globalCompositeOperation = 'destination-out'; m.fill(holePath); m.globalCompositeOperation = 'source-over'; }
  if (MK) { MK.g.save(); MK.g.setTransform(1, 0, 0, 1, 0, 0); const out = new Path2D(); out.addPath(P2(q => q.rect(-50, -50, W + 100, H + 100))); if (holePath) out.addPath(holePath);
    MK.g.globalCompositeOperation = 'destination-out'; MK.g.fillStyle = '#000'; MK.g.fill(out, 'evenodd'); MK.g.globalCompositeOperation = 'source-over'; MK.g.drawImage(OM, 0, 0); MK.g.restore(); }
}
function ensureOV() { if (!OV) { OV = cnv(W, H); OVg = OV.getContext('2d'); OM = cnv(W, H); OMg = OM.getContext('2d'); } }
function drawQuatrefoil(g, s, dimv, plaque) {
  ensureOV();
  s *= VERT ? .82 : 1; const cx = W / 2, cy = H / 2, Lx = 250 * s, Ly = 205 * s, Rl = 300 * s, qf = e => quatrefoil(cx, cy, Lx, Ly, Rl + e * s);
  const open = qf(0), e3 = qf(10), e2 = qf(36), e1 = qf(46), all = P2(q => q.rect(-50, -50, W + 100, H + 100));
  const o = OVg; o.setTransform(1, 0, 0, 1, 0, 0); o.globalCompositeOperation = 'source-over'; o.clearRect(0, 0, W, H); o.__gp = null;
  const saveMK = MK; MK = null; const saveZ = ZOOM; setZoom(1);
  goldGround(o, s, cx, cy, dimv);
  o.save(); o.translate(6 * s, 8 * s); o.fillStyle = 'rgba(40,20,4,.35)'; o.fill(e1); o.restore();
  o.fillStyle = VERM; o.fill(e2); rimShade(o, e2, VERM_D, 10 * s);
  o.save(); o.clip(e3); leaf(o, all, [-50, -50, W + 100, H + 100], { dim: dimv, line: false, rim: false, nomask: true, scale: SCR_LS }); o.restore();
  const band = new Path2D(); band.addPath(e2); band.addPath(e3);
  o.save(); o.clip(band, 'evenodd');
  for (let i = 0; i < 4; i++) { const c = [[cx + Lx, cy], [cx, cy + Ly], [cx - Lx, cy], [cx, cy - Ly]][i]; pearls(o, c[0], c[1], Rl + 23 * s, 40, 3.6 * s, .92); }
  o.restore();
  for (const p of [e1, e2, e3]) { o.strokeStyle = INK; o.lineWidth = 3.4; o.lineJoin = 'round'; o.stroke(p); }
  if (plaque) plaque(o);
  o.globalCompositeOperation = 'destination-out'; o.fillStyle = '#000'; o.fill(open); o.globalCompositeOperation = 'source-over';
  o.strokeStyle = INK; o.lineWidth = 4; o.stroke(open);
  MK = saveMK; setZoom(saveZ);
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(OV, 0, 0); g.restore();
  const hole = new Path2D(); hole.addPath(open);
  const m = OMg; m.setTransform(1, 0, 0, 1, 0, 0); m.globalCompositeOperation = 'source-over'; m.clearRect(0, 0, W, H);
  m.fillStyle = '#f00'; m.fillRect(0, 0, W, H); m.globalCompositeOperation = 'destination-out'; m.fill(e2); m.globalCompositeOperation = 'source-over'; m.fill(e3);
  m.globalCompositeOperation = 'destination-out'; m.fill(open); m.globalCompositeOperation = 'source-over';
  if (plaque) { m.globalCompositeOperation = 'destination-out'; plaque(m, true); m.globalCompositeOperation = 'source-over'; }
  if (MK) { MK.g.save(); MK.g.setTransform(1, 0, 0, 1, 0, 0); const out = new Path2D(); out.addPath(all); out.addPath(open); MK.g.globalCompositeOperation = 'destination-out'; MK.g.fillStyle = '#000'; MK.g.fill(out, 'evenodd');
    MK.g.globalCompositeOperation = 'source-over'; MK.g.drawImage(OM, 0, 0); MK.g.restore(); }
  OCCg.setTransform(1, 0, 0, 1, 0, 0); OCCg.fillStyle = '#000'; const occ = new Path2D(); occ.addPath(all); occ.addPath(open); OCCg.fill(occ, 'evenodd');
}

// the holy card's plaques: the title lettered in bole then gilded, and the book and chapter (t0 = when the card is complete)
function holyPlaques(o, t, t0, isMask) {
  const k = eo(seg(t, t0, t0 + .6)); if (k <= 0) return;
  const pl = (cx, cy, w, h) => P2(q => { q.moveTo(cx - w / 2, cy - h / 2); q.lineTo(cx + w / 2, cy - h / 2); q.lineTo(cx + w / 2 + 18, cy); q.lineTo(cx + w / 2, cy + h / 2); q.lineTo(cx - w / 2, cy + h / 2); q.lineTo(cx - w / 2 - 18, cy); q.closePath(); });
  const P1 = VERT ? [W / 2, 330] : [262, 540], P2_ = VERT ? [W / 2, 1450] : [1658, 540];
  o.font = '104px Uncial'; const tw = Math.max(300, o.measureText(EP.title).width + 60);
  const A = pl(P1[0], P1[1], (VERT ? tw : Math.min(tw, 360)) * k, 150), B = pl(P2_[0], P2_[1], 330 * k, 110);
  if (isMask) { o.fill(A); o.fill(B); return; }
  for (const p of [A, B]) { o.fillStyle = VELL; o.fill(p); rimShade(o, p, '#c9b386', 10); o.strokeStyle = INK; o.lineWidth = 3.2; o.stroke(p); }
  if (k < .99) return;
  const w1 = eo(seg(t, t0 + .55, t0 + 1.2)), gild = ss(seg(t, t0 + 1.1, t0 + 1.6));
  const fs = VERT ? 104 : Math.min(104, 104 * 320 / o.measureText(EP.title).width);
  o.save(); o.beginPath(); o.rect(P1[0] - tw / 2, 0, tw * w1, H); o.clip(); o.textAlign = 'center'; o.font = fs + 'px Uncial';
  o.fillStyle = BOLE; o.fillText(EP.title, P1[0], P1[1] + fs * .36);
  if (gild > 0) { o.globalAlpha = gild; o.fillStyle = goldPat(o); o.fillText(EP.title, P1[0], P1[1] + fs * .36); o.globalAlpha = 1; o.strokeStyle = INK; o.lineWidth = 1.6; o.strokeText(EP.title, P1[0], P1[1] + fs * .36); }
  o.restore();
  const w2 = eo(seg(t, t0 + 1.0, t0 + 1.7)); o.save(); o.beginPath(); o.rect(P2_[0] - 170, 0, 340 * w2, H); o.clip(); o.textAlign = 'center'; o.font = '44px Fell'; o.fillStyle = '#4a2c16'; o.fillText(EP.ref, P2_[0], P2_[1] + 15); o.restore();
}

// ---------------------------------------------------------------- render
function render(t) {
  t = clamp(t, 0, DUR - 1e-4); TX = [];
  const S = shot(t); S.c = { ...S.c, z: S.c.z * ZV };
  resetCtx(FRg); MCg.setTransform(1, 0, 0, 1, 0, 0); MCg.clearRect(0, 0, W, H);
  MK = { g: MCg, pre: new DOMMatrix(), col: '#fff' };
  const M = camMatrix(S.c); setZoom(S.c.z); FRg.setTransform(M);
  drawWorld(FRg, S.st);
  OCCd = null;
  if (S.overlay) { OCCg.setTransform(1, 0, 0, 1, 0, 0); OCCg.clearRect(0, 0, W, H); FRg.setTransform(1, 0, 0, 1, 0, 0); S.overlay(FRg, M); FRg.setTransform(M); OCCd = OCCg.getImageData(0, 0, W, H).data; }
  FRg.setTransform(1, 0, 0, 1, 0, 0); FRg.save(); FRg.globalCompositeOperation = 'multiply'; FRg.globalAlpha = .14; FRg.fillStyle = FRg.createPattern(GRAINC, 'repeat'); FRg.fillRect(0, 0, W, H); FRg.restore();
  MK = null;
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'source-over'; ctx.drawImage(FR, 0, 0);
  if (S.night > 0) { ctx.globalCompositeOperation = 'multiply'; ctx.globalAlpha = S.night; ctx.fillStyle = 'rgb(150,158,206)'; ctx.fillRect(0, 0, W, H); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'; }
  if (S.pools) { ctx.setTransform(M); ctx.globalCompositeOperation = 'screen';   // warm light from a fire in the picture, under the gold's own light
    for (const [x, y, r, a] of S.pools) { if (hidden(M, x, y)) continue; const rg = ctx.createRadialGradient(x, y, 0, x, y, r); rg.addColorStop(0, `rgba(255,190,110,${a})`); rg.addColorStop(.45, `rgba(220,150,80,${a * .4})`); rg.addColorStop(1, 'rgba(200,140,80,0)'); ctx.fillStyle = rg; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); }
    ctx.globalCompositeOperation = 'source-over'; ctx.setTransform(1, 0, 0, 1, 0, 0); }
  glintPass(M, S.lights, S.amb || 0);
  glowPass(.6);
  flashes(M, S.lights);
  if (S.glow) { ctx.setTransform(M); ctx.globalCompositeOperation = 'lighter'; for (const [x, y, r] of S.glow) { const rr = r || 40, rg = ctx.createRadialGradient(x, y, 0, x, y, rr); rg.addColorStop(0, 'rgba(255,236,180,.7)'); rg.addColorStop(1, 'rgba(255,210,140,0)'); ctx.fillStyle = rg; ctx.beginPath(); ctx.arc(x, y, rr, 0, TAU); ctx.fill(); } ctx.globalCompositeOperation = 'source-over'; }
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  const v = ctx.createRadialGradient(W * .5, H * .45, Math.min(W, H) * .42, W / 2, H / 2, Math.max(W, H) * .6); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(14,16,50,.32)');
  ctx.fillStyle = v; ctx.fillRect(0, 0, W, H);
  if (!window.BRAND) drawBanderole(ctx, t); else window.BRAND(ctx, t);
}
let DUR = 60;
(async () => {
  await Promise.all(['104px Uncial', '38px Fell', 'italic 38px FellI'].map(f => document.fonts.load(f, 'aãçÉ')));
  GOLDC = makeGold(); GOLDF = makeGoldFine(512, 3, 1); GOLDFF = makeGoldFine(1024, 9, 1.6); SPKC = makeSpk(); GRAINC = makeGrain(); PAINTC = makePaint();
  DUR = EP.dur; buildWorld();
  FR = cnv(W, H); FRg = FR.getContext('2d'); OCC = cnv(W, H); OCCg = OCC.getContext('2d', { willReadFrequently: true }); MC = cnv(W, H); MCg = MC.getContext('2d', { willReadFrequently: true });
  const ev = episodeEvents(); TIMING.forEach((l, i) => ev.push({ t: l.s, type: 'vo', i }));
  window.DUR = DUR; window.render = render; window.EV = ev.sort((a, b) => a.t - b.t); window.SUBS = SUBS;
  window.TEXTS = t => { render(t); return TX.map(o => ({ ...o })); };
  render(Q.get('t') ? +Q.get('t') : 5); window.READY = true;
})();
