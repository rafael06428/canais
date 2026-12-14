'use strict';
// Davi e Golias: one timeline in film seconds (62.5 s), locked to the narration (pm_alex, 11 lines).
// Light reaches only gold (glintPass, per leaf square); the stone is the only light that moves until the touch.

const SDUR = 62.5, DUR = WK[WK.length - 1][1], TOUCH = 51.35, CUTW = 51.95;
// subtitle chunks [start, end, text]: each spoken line cut at its sentences, digits on screen
const LINES = [
  [0.40, 5.82, ['Há 3 mil anos, dois exércitos se encaravam num vale de Israel.', 'De um lado, os filisteus.']],
  [6.37, 9.33, ['Do outro, o povo de Israel... paralisado de medo.']],
  [9.88, 18.78, ['O motivo tinha quase 3 metros de altura. Golias.', 'Armadura de bronze, uma lança enorme,', 'e 40 dias desafiando qualquer um a lutar com ele.']],
  [19.33, 26.86, ['Ninguém aceitava. Até que chegou um pastor de ovelhas.', 'Um garoto chamado Davi,', 'que só tinha ido levar comida para os irmãos.']],
  [27.41, 32.60, ['O rei Saul ofereceu a própria armadura.', 'Davi experimentou... e devolveu. Pesada demais.']],
  [33.15, 38.18, ['Ele desceu até o riacho e escolheu 5 pedras lisas.', 'Uma funda, e 5 pedras.']],
  [38.73, 43.10, ['Golias riu. “Sou eu algum cachorro,', 'para você vir contra mim com pedaços de pau?"']],
  [43.65, 47.96, ['Davi respondeu: “Você vem com espada e lança.', 'Eu venho em nome do Senhor."']],
  [48.51, 51.12, ['Ele correu. Girou a funda. Uma pedra. Uma só.']],
  [51.67, 53.84, ['E o gigante caiu de cara no chão.']],
  [54.39, 59.26, ['O menor homem do vale venceu o maior.', 'E o mundo nunca mais esqueceu esse nome. Davi.']]];
LINES.forEach((l, i) => { l[0] = VO[i].f; l[1] = VO[i].f + VO[i].d; });
function WARP(f) { for (let i = 1; i < WK.length; i++) if (f <= WK[i][1]) return lerp(WK[i - 1][0], WK[i][0], (f - WK[i - 1][1]) / (WK[i][1] - WK[i - 1][1])); return SDUR; }
const SUBS = [];
LINES.forEach(([a, b, parts], li) => { const n = parts.reduce((s, p) => s + p.length, 0); let t = a;
  parts.forEach((p, k) => { const d = (b - a) * p.length / n, last = k === parts.length - 1; SUBS.push([t, last ? b : t + d, p, li]); t += d; }); });
for (let i = 0; i < SUBS.length; i++) { const nx = SUBS[i + 1]; SUBS[i][1] = nx ? Math.min(nx[0] - .02, SUBS[i][1] + (nx[3] === SUBS[i][3] ? 0 : .6)) : SUBS[i][1] + .6; if (nx && nx[3] === SUBS[i][3]) SUBS[i][1] = nx[0] - .02; }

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
let BANDW = 0;
function bandWidth(g) { if (!BANDW) SUBS.forEach(s => { g.font = '38px Fell'; BANDW = Math.max(BANDW, g.measureText(s[2]).width); }); return BANDW; }
function drawBanderole(g, t) {
  const A = subAt(t); if (!A || A.open <= 0) return;
  const s = A.s, open = A.open;
  g.setTransform(1, 0, 0, 1, 0, 0);
  const cx = W / 2, cy = 984, hw = (bandWidth(g) / 2 + 60) * open, h = 78;
  for (const sd of [-1, 1]) { const ex = cx + sd * hw; const tail = P2(q => { q.moveTo(ex - sd * 6, cy - h / 2 + 18); q.lineTo(ex + sd * 56, cy - h / 2 + 28); q.lineTo(ex + sd * 34, cy + 4); q.lineTo(ex + sd * 62, cy + h / 2 + 18); q.lineTo(ex - sd * 6, cy + h / 2 - 6); q.closePath(); });
    g.fillStyle = '#d8c69c'; g.fill(tail); rimShade(g, tail, '#a8926a', 8); g.strokeStyle = INK; g.lineWidth = 3; g.lineJoin = 'round'; g.stroke(tail);
    const fold = P2(q => { q.moveTo(ex - sd * 3, cy + h / 2 - 6); q.lineTo(ex - sd * 3, cy + h / 2 + 12); q.lineTo(ex + sd * 22, cy + h / 2 + 2); q.closePath(); }); g.fillStyle = '#8a7552'; g.fill(fold); g.lineWidth = 2; g.stroke(fold); }
  const band = P2(q => { q.moveTo(cx - hw, cy - h / 2); q.bezierCurveTo(cx - hw * .4, cy - h / 2 - 9, cx + hw * .4, cy - h / 2 + 8, cx + hw, cy - h / 2); q.lineTo(cx + hw, cy + h / 2);
    q.bezierCurveTo(cx + hw * .4, cy + h / 2 + 8, cx - hw * .4, cy + h / 2 - 9, cx - hw, cy + h / 2); q.closePath(); });
  g.fillStyle = VELL; g.fill(band); g.save(); g.clip(band); g.globalAlpha = .5; g.fillStyle = g.__sp || (g.__sp = g.createPattern(SPKC, 'repeat')); g.fillRect(cx - hw, cy - h, hw * 2, h * 2); g.restore();
  rimShade(g, band, '#c9b386', 8); g.strokeStyle = INK; g.lineWidth = 3; g.stroke(band);
  g.strokeStyle = 'rgba(255,252,238,.75)'; g.lineWidth = 2; g.beginPath(); g.moveTo(cx - hw + 12, cy - h / 2 + 7); g.lineTo(cx + hw - 12, cy - h / 2 + 6); g.stroke();
  const write = (S, wipe, alpha) => { g.save(); g.globalAlpha = alpha * clamp((open - .2) / .3); g.clip(band); g.beginPath(); g.rect(cx - hw, 0, hw * 2 * wipe, H); g.clip();
    g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.font = '38px Fell'; g.fillStyle = '#4a2c16'; g.fillText(S[2], cx, cy + 12); g.restore();
    TX.push({ id: 'sub', text: S[2], x0: cx - hw, y0: cy - h / 2, x1: cx + hw, y1: cy + h / 2 }); };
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
  const cx = W / 2, cy = H / 2, Lx = 250 * s, Ly = 205 * s, Rl = 300 * s, qf = e => quatrefoil(cx, cy, Lx, Ly, Rl + e * s);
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
// the opening: an empty gold ground; the first stroke of colour is the stream; the picture is brushed in from it
function drawOpening(g, t, M) {
  ensureOV();
  const C = catmull(STREAM, 8), S = C.map(p => { const q = new DOMPoint(p[0], p[1]).matrixTransform(M); return [q.x, q.y]; });
  const ext = [S[0], ...S, [S[S.length - 1][0] - 30, H + 80]];
  const f = ss(seg(t, .3, 1.45)), R = 26 + eo(seg(t, 1.35, 4.7)) * 1700;
  const o = OVg; o.setTransform(1, 0, 0, 1, 0, 0); o.globalCompositeOperation = 'source-over'; o.clearRect(0, 0, W, H); o.__gp = null;
  const saveMK = MK; MK = null; const saveZ = ZOOM; setZoom(1);
  goldGround(o, 1, W / 2, H / 2, .55);
  MK = saveMK; setZoom(saveZ);
  // the stroke: laid from the top of the stream down
  const L = arclen(ext), n = Math.max(2, Math.ceil(ext.length * f)), part = ext.slice(0, n);
  const hole = P2(q => { if (R > 30) for (let i = 0; i < ext.length; i += 2) { const p = ext[i], r = R * (.8 + .4 * h2(i, 3)); q.moveTo(p[0] + r, p[1]); q.arc(p[0], p[1], r, 0, TAU); } });
  if (R > 30) { o.globalCompositeOperation = 'destination-out'; o.fillStyle = '#000'; o.fill(hole); o.globalCompositeOperation = 'source-over'; }
  if (f > 0 && R < 900) { o.strokeStyle = INK; o.lineCap = 'round'; o.lineJoin = 'round'; o.lineWidth = 40; o.beginPath(); part.forEach((p, i) => i ? o.lineTo(p[0], p[1]) : o.moveTo(p[0], p[1])); o.stroke();
    o.strokeStyle = AZUR; o.lineWidth = 32; o.stroke(); o.strokeStyle = 'rgba(255,252,238,.8)'; o.lineWidth = 3; o.setLineDash([10, 18]); o.stroke(); o.setLineDash([]); }
  g.save(); g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(OV, 0, 0); g.restore();
  maskOverlay(R > 30 ? hole : null);
  OCCg.setTransform(1, 0, 0, 1, 0, 0); OCCg.fillStyle = '#000'; OCCg.drawImage(OV, 0, 0);
}

// ---------------------------------------------------------------- the people over time
const DAVI = { tun: [VERM, VERM_D, VERM_L], hair: '#7a4518', curls: true, s: 1.1 };
const d1x = monotone([[19.4, -80], [26.5, 900]]);
function d1F(t, final) { const x = final ? 900 : d1x(t), mov = !final && t > 19.4 && t < 26.5; return { ...DAVI, x, y: D1.y, dir: 1, step: mov ? Math.sin((x + 80) / 26) : 0, bob: mov ? -Math.abs(Math.sin((x + 80) / 26)) * 3 : 0, armB: [-.35, .9], armF: [mov ? .3 * Math.sin((x + 80) / 26) : .15, .2], basket: true }; }
function d2F(t, final) { const k = final ? 0 : 1 - ss(seg(t, 30.25, 30.9)); return { ...DAVI, x: D2.x, y: D2.y, dir: 1, armor: k, frown: k > .5, armF: k > .5 ? [.3, .2] : [.15, .3], armB: [-.1, .2] }; }
function d3F(t, final) { const pick = final ? .5 : .45 + .25 * Math.max(0, Math.sin((t - 33.5) * 5)) * (t > 33.6 && t < 36.4 ? 1 : 0), up = final ? 0 : ss(seg(t, 36.5, 36.95));
  return { ...DAVI, x: D3.x, y: D3.y, dir: 1, kneel: 1, armF: [lerp(pick, 2.3, up), lerp(.1, .35, up)], armB: [-.2, .4], sling: up > .5 ? { whirl: 0, stone: false } : null, tilt: lerp(.25, -.05, up) }; }
const STONE_T = [34.55, 34.95, 35.35, 35.75, 36.15];
function d4F(t) {
  const u = ss(seg(t, 48.5, 50.0)), x = lerp(D4A.x, D4B.x, u), y = lerp(D4A.y, D4B.y, u), mov = t > 48.5 && t < 50.0;
  const wh = ss(seg(t, 48.9, 49.3)) * (t < 51.06 ? 1 : 0), after = t >= 51.06;
  let armF = [.2, .2]; const armB = t > 45.9 && t < 48.2 ? [lerp(-.1, 2.7, ss(seg(t, 45.9, 46.4))), .15] : [-.15, .25];
  if (wh > 0) armF = [lerp(.2, 2.35, wh), lerp(.2, .7, wh)];
  if (after) armF = [lerp(2.35, 1.55, eo(seg(t, 51.06, 51.4))), -.15];
  return { ...DAVI, x, y, dir: 1, step: mov ? Math.sin((x - D4A.x) / 20) * 1.3 : 0, bob: mov ? -Math.abs(Math.sin((x - D4A.x) / 20)) * 6 : 0, armF, armB, tilt: wh > 0 ? -.08 : 0,
    sling: { whirl: wh, ph: t * 13.5, stone: t < 51.06 } };
}
function figLocal(F, p) { const M = new DOMMatrix().translate(F.x, F.y + (F.bob || 0)).rotate((F.rot || 0) * 180 / Math.PI).scale(F.dir * (F.s || 1), F.s || 1), q = new DOMPoint(p[0], p[1]).matrixTransform(M); return [q.x, q.y]; }
function handF(F) { const shY = lerp(-100, -52, F.kneel || 0) - 72; return figLocal(F, armPts([6, shY + 4], ...F.armF)[2]); }
const CPT = (() => { const x = GOL.x - 24 * GOL.s, y = GOL.y - 218 * GOL.s; return { x, y }; })();   // the brow of the helmet
function golState(t) {
  const laugh = t > 38.7 && t < 42.9 ? ss(seg(t, 38.7, 39.0)) * (1 - ss(seg(t, 42.5, 42.9))) : 0;
  const fall = ei(seg(t, 52.0, 53.25)), settle = t > 53.25 ? Math.sin(Math.PI * seg(t, 53.25, 53.55)) * .03 : 0;
  const hit = t > TOUCH ? Math.sin(Math.PI * seg(t, TOUCH, TOUCH + .45)) : 0;
  return { tilt: -laugh * (.16 + .07 * Math.sin(t * 13)) + hit * .22 + (t > TOUCH ? .1 : 0), mouth: laugh * (.6 + .4 * Math.abs(Math.sin(t * 13))) + (t > TOUCH ? .4 : 0), rot: -(1.5 * fall - settle),
    armF: t > TOUCH ? [lerp(1.1, 1.8, eo(seg(t, TOUCH, 52.4))), -.4] : [1.1, -.9], armB: t > TOUCH ? [lerp(-.25, -1.2, eo(seg(t, TOUCH, 52.4))), .3] : [-.25, .25] };
}
function stoneFlight(t) { if (t < 51.08 || t > 51.95) return null; if (t < TOUCH) { const u = seg(t, 51.08, TOUCH); return [lerp(CPT.x - 760, CPT.x, u), lerp(CPT.y + 150, CPT.y, u) - Math.sin(Math.PI * u) * 40]; }
  const u = seg(t, TOUCH, 51.95); return [CPT.x - 60 * u, CPT.y + 900 * u * u - 120 * u]; }

// ---------------------------------------------------------------- the world at time t
function drawWorld(g, st) {
  const t = st.t; DIM = st.dim; GP = [];
  drawSky(g); drawStars(g); for (const c of WD.clouds) drawCloud(g, c);
  for (const S of WD.far) drawSpire(g, S); for (const S of WD.back) drawSpire(g, S);
  drawMeadow(g);
  for (const T of WD.tentsI) drawTent(g, T, AZUR, AZUR_D); for (const T of WD.tentsP) drawTent(g, T, LILAC, LILAC_D);
  const scared = t < TOUCH;
  for (const S of WD.isr) drawSoldier(g, S, t, scared, false); for (const S of WD.phi) drawSoldier(g, S, t, false, true);
  drawTent(g, { x: TENT.x, y: TENT.y, w: 240, h: 230 }, VERM, VERM_D);
  drawStream(g, t);
  if (t > 30.9) drawPile(g, D2.x - 70, D2.y + 4);
  // sheep follow the boy on the hill, then graze
  const sx = t < 19.4 ? -300 : d1x(Math.min(t, 26.5)) - 90;
  for (let i = 0; i < 3; i++) drawSheep(g, Math.min(sx - i * 80, 760 - i * 90) + (t > 26.5 ? Math.sin(t * .7 + i) * 6 : 0), D1.y + 10 + i * 14, 1, 1, t + i);
  drawFig(g, { x: SAUL.x, y: SAUL.y, dir: -1, s: 1.1, tun: ['#d4877c', '#94503f', '#f4c4b6'], long: true, cloak: [ULTRA, ULTRA_D], crown: true, beard: '#a9a39a', hair: '#a9a39a',
    armF: t > 27.4 && t < 30.2 ? [lerp(.15, 1.35, ss(seg(t, 27.4, 27.9))), -.3] : [.15, .25], armB: [-.15, .2] });
  // Davi: one painting, the same boy several times (each only in his own scene until the end paints them all in)
  const fin = st.final || 0;
  if (st.d1 || fin) drawFig(g, { ...d1F(t, !st.d1), lay: st.d1 ? 1 : clamp((t - fin) / .9) });
  if (st.d2 || fin) drawFig(g, { ...d2F(t, !st.d2), lay: st.d2 ? 1 : clamp((t - fin - .6) / .9) });
  if (st.d3 || fin) drawFig(g, { ...d3F(t, !st.d3), lay: st.d3 ? 1 : clamp((t - fin - 1.2) / .9) });
  if (st.d3) STONE_T.forEach((t0, i) => { const k = popS(seg(t, t0, t0 + .5), 1); if (t >= t0) { g.save(); g.translate(2492 + i * 15, 2482 - (i % 2) * 6); g.scale(k, k); drawStone(g, 0, 0, 6.5); g.restore(); } });
  if (st.d4) drawFig(g, d4F(t));
  drawGolias(g, { gol: golState(t) });
  const sp = stoneFlight(t); if (sp) drawStone(g, sp[0], sp[1], 8);
  if (t > 53.2) { const u = seg(t, 53.2, 55.2); for (let i = 0; i < 7; i++) { const x = GOL.x - 300 - i * 120 + (h2(i, 2) - .5) * 80, y = GOL.y - 20 + (h2(i, 5) - .5) * 30, r = (40 + 50 * h2(i, 7)) * popS(u * 2.5, 1) * (1 - ss(seg(t, 54.2, 55.6)));
    if (r > 2) { const p = P2(q => { for (let k = 0; k < 5; k++) { const a = Math.PI + k / 4 * Math.PI; q.moveTo(x + Math.cos(a) * r + r * .35, y + Math.sin(a) * r * .6); q.arc(x + Math.cos(a) * r, y + Math.sin(a) * r * .6, r * .35, 0, TAU); } });
      g.fillStyle = '#efe6d2'; g.fill(p); ink(g, p, 1.6); } } }
  return { stone: sp };
}

// ---------------------------------------------------------------- shots: camera c, world state st, amb, lights, overlay
const SHOTS = [0, 6.2, 9.7, 19.1, 27.2, 32.9, 38.5, 43.6, 47.0, 48.3, 51.1, CUTW, 54.2];
const AMB0 = .26;
function shot(t) {
  const st = { t, dim: t < TOUCH ? .7 : .35 };
  const dim = st.dim;
  if (t < 6.2) {   // 1: the empty gold ground; the stream; the valley brushed in; drift toward the Philistines
    const u = ss(seg(t, 4.3, 6.2));
    const c = { x: lerp(2600, 3850, u), y: lerp(1420, 1720, u), z: Math.exp(lerp(Math.log(.395), Math.log(.62), u)), r: 0 };
    return { c, st, amb: AMB0, lights: [{ type: 'b', x: lerp(-500, 5600, seg(t, 0, 3.0)), y: 1300, nx: .9, ny: -.44, w: 380, a: .7 * (1 - ss(seg(t, 2.4, 3.0))) }], overlay: (g, M) => { if (t < 4.75) drawOpening(g, t, M); } };
  }
  if (t < 9.7) { const u = seg(t, 6.2, 9.7); return { c: { x: lerp(760, 560, u), y: 1470, z: lerp(.98, 1.06, u), r: 0 }, st, amb: AMB0, lights: [] }; }
  if (t < 19.1) {   // 3: Golias, feet to head, then the whole of him
    const a = eio(seg(t, 9.7, 12.8)), b = eio(seg(t, 15.0, 19.0));
    let c = { x: 3470, y: lerp(2150, 1560, a), z: lerp(1.25, 1.42, seg(t, 12.8, 15)), r: 0 };
    c = { x: lerp(c.x, 3560, b), y: lerp(c.y, 1540, b), z: Math.exp(lerp(Math.log(c.z), Math.log(.5), b)), r: 0 };
    return { c, st, amb: AMB0, lights: [{ type: 'b', x: lerp(2900, 4200, seg(t, 9.9, 14.5)), y: 1700, nx: .95, ny: .3, w: 170, a: .55 * Math.sin(Math.PI * seg(t, 9.9, 14.5)) }] };
  }
  if (t < 27.2) { st.d1 = true; const x = d1x(clamp(t, 19.4, 26.5)); return { c: { x: Math.max(240, x + 240), y: 1500, z: 1.12, r: 0 }, st, amb: AMB0, lights: [] }; }
  if (t < 32.9) {   // 5: the king's tent, held in a quatrefoil; pushed through toward the stream
    st.d2 = true; const p = eio(seg(t, 31.9, 32.9)), c6 = cam6(32.9);
    const c0 = { x: 1215, y: lerp(1505, 1490, seg(t, 27.2, 31.9)), z: lerp(1.62, 1.75, seg(t, 27.2, 31.9)) };
    const c = { x: lerp(c0.x, c6.x, p), y: lerp(c0.y, c6.y, p), z: Math.exp(lerp(Math.log(c0.z), Math.log(c6.z), p)), r: 0 };
    const qs = 1 + Math.pow(p, 1.4) * 3.4;
    return { c, st, amb: AMB0, lights: [{ type: 'r', x: TENT.x, y: TENT.y - 230, r: 260, a: .5 }], overlay: g => { if (qs < 4.3) drawQuatrefoil(g, qs, .6); } };
  }
  if (t < 38.5) { st.d3 = true; return { c: cam6(t), st, amb: AMB0, lights: [] }; }
  st.d4 = true;
  if (t < 43.6) { const sh = Math.sin(t * 13) * 3 * (t > 38.7 && t < 42.9 ? 1 : 0); return { c: { x: 3440 + sh, y: 1585 + sh * .6, z: lerp(1.85, 2.0, seg(t, 38.5, 43.6)), r: 0 }, st, amb: AMB0, lights: [] }; }
  if (t < 47.0) { const F = d4F(t), hd = figLocal(F, [4, -208]); const z = lerp(3.5, 3.85, seg(t, 43.6, 47)); return { c: { x: hd[0], y: hd[1] + (540 - 394) / z, z, r: 0 }, st, amb: AMB0, lights: [] }; }
  if (t < 48.3) { const u = seg(t, 47, 48.3); return { c: { x: lerp(2800, 2880, u), y: 1880, z: .62, r: 0 }, st, amb: AMB0 * .8, lights: [] }; }
  if (t < 51.1) {   // 8: the run, the sling; push in on the loop
    const F = d4F(t), h = handF(F), p = eio(seg(t, 50.15, 51.0));
    const c0 = { x: F.x + 330, y: 2080, z: lerp(1.05, 1.25, seg(t, 48.3, 50.15)) }, c1 = { x: h[0], y: h[1] - 10, z: 3.3 };
    return { c: { x: lerp(c0.x, c1.x, p), y: lerp(c0.y, c1.y, p), z: Math.exp(lerp(Math.log(c0.z), Math.log(c1.z), p)), r: 0 }, st, amb: AMB0, lights: [] };
  }
  const ring = t >= TOUCH ? [{ type: 'o', x: CPT.x, y: CPT.y, rad: eo(seg(t, TOUCH, TOUCH + .9)) * 760, w: 56, a: 1.35 }, { type: 'o', x: CPT.x, y: CPT.y, rad: eo(seg(t, TOUCH + .2, TOUCH + 1.1)) * 760, w: 36, a: .6 },
    { type: 'r', x: CPT.x, y: CPT.y, r: 260, a: .7 * (1 - ss(seg(t, TOUCH, TOUCH + 1.4))) }] : [];
  if (t < CUTW) {   // 9: the touch
    const sp = stoneFlight(t), sk = t > TOUCH ? Math.sin(t * 70) * 5 * (1 - seg(t, TOUCH, TOUCH + .4)) : 0;
    return { c: { x: CPT.x - 150 + sk, y: CPT.y + 50, z: 2.6, r: 0 }, st, amb: AMB0, lights: [...ring, ...(sp && t < TOUCH ? [{ type: 'r', x: sp[0], y: sp[1], r: 220, a: 1.1 }] : [])], stoneGlow: sp && t < TOUCH ? sp : null };
  }
  if (t < 54.2) { const u = seg(t, CUTW, 54.2); return { c: { x: lerp(3020, 2980, u), y: lerp(1930, 1960, u), z: lerp(.64, .61, u), r: 0 }, st, amb: .42, lights: [...ring, { type: 'r', x: CPT.x, y: CPT.y, r: 900, a: .35 * (1 - seg(t, CUTW, 54)) }] }; }
  // 10: the whole painting, the boy painted in where he was; then the holy card
  st.final = 54.75;
  const band = { type: 'b', x: lerp(5800, -700, ss(seg(t, 54.4, 57.4))), y: 1500, nx: .92, ny: .38, w: 330, a: 1.0 * Math.sin(Math.PI * seg(t, 54.4, 57.4)) };
  const pb = eio(seg(t, 54.2, 57.1)), pf = eio(seg(t, 57.25, 58.35));
  const ca = { x: lerp(2980, 2600, pb), y: lerp(1960, 1380, pb), z: Math.exp(lerp(Math.log(.61), Math.log(.37), pb)) };
  const cb = { x: D4B.x + 30, y: D4B.y - 150, z: lerp(1.95, 2.05, seg(t, 58.35, SDUR)) };
  const c = { x: lerp(ca.x, cb.x, pf), y: lerp(ca.y, cb.y, pf), z: Math.exp(lerp(Math.log(ca.z), Math.log(cb.z), pf)), r: 0 };
  const qs = lerp(4.3, .8, pf);
  const sweep = { type: 'b', x: lerp(-1200, 4200, ss(seg(t, 59.3, 62.0))), y: 1800, nx: .9, ny: -.44, w: 420, a: .8 * Math.sin(Math.PI * seg(t, 59.3, 62.0)) };
  return { c, st, amb: .4, lights: [band, ...(t > 59.2 ? [sweep] : [])], overlay: g => { if (pf > 0) drawQuatrefoil(g, qs, .3, (o, isMask) => titlePlaques(o, t, isMask)); } };
}
function cam6(t) { return { x: 2540, y: 2372, z: lerp(2.2, 2.38, seg(t, 32.9, 38.5)), r: 0 }; }
function titlePlaques(o, t, isMask) {   // DAVI, lettered in bole then gilded; and the book and chapter
  const k = eo(seg(t, 57.9, 58.5)); if (k <= 0) return;
  const pl = (cx, cy, w, h) => P2(q => { q.moveTo(cx - w / 2, cy - h / 2); q.lineTo(cx + w / 2, cy - h / 2); q.lineTo(cx + w / 2 + 18, cy); q.lineTo(cx + w / 2, cy + h / 2); q.lineTo(cx - w / 2, cy + h / 2); q.lineTo(cx - w / 2 - 18, cy); q.closePath(); });
  const A = pl(262, 540, 330 * k, 150), B = pl(1658, 540, 330 * k, 110);
  if (isMask) { o.fill(A); o.fill(B); return; }
  for (const p of [A, B]) { o.fillStyle = VELL; o.fill(p); rimShade(o, p, '#c9b386', 10); o.strokeStyle = INK; o.lineWidth = 3.2; o.stroke(p); }
  if (k < .99) return;
  const w1 = eo(seg(t, 58.45, 59.1)), gild = ss(seg(t, 59.0, 59.5));
  o.save(); o.beginPath(); o.rect(262 - 170, 0, 340 * w1, H); o.clip(); o.textAlign = 'center'; o.font = '104px Uncial';
  o.fillStyle = BOLE; o.fillText('DAVI', 262, 578);
  if (gild > 0) { o.globalAlpha = gild; o.fillStyle = goldPat(o); o.fillText('DAVI', 262, 578); o.globalAlpha = 1; o.strokeStyle = INK; o.lineWidth = 1.6; o.strokeText('DAVI', 262, 578); }
  o.restore();
  const w2 = eo(seg(t, 58.9, 59.6)); o.save(); o.beginPath(); o.rect(1658 - 170, 0, 340 * w2, H); o.clip(); o.textAlign = 'center'; o.font = '44px Fell'; o.fillStyle = '#4a2c16'; o.fillText('1 Samuel 17', 1658, 555); o.restore();
}

// ---------------------------------------------------------------- render

function render(tf) {
  tf = clamp(tf, 0, DUR - 1e-4); TX = []; const t = Math.min(WARP(tf), SDUR - 1e-4);
  const S = shot(t);
  resetCtx(FRg); MCg.setTransform(1, 0, 0, 1, 0, 0); MCg.clearRect(0, 0, W, H);
  MK = { g: MCg, pre: new DOMMatrix(), col: '#fff' };
  const M = camMatrix(S.c); setZoom(S.c.z); FRg.setTransform(M);
  drawWorld(FRg, S.st);
  OCCd = null;
  if (S.overlay) { OCCg.setTransform(1, 0, 0, 1, 0, 0); OCCg.clearRect(0, 0, W, H); FRg.setTransform(1, 0, 0, 1, 0, 0); S.overlay(FRg, M); FRg.setTransform(M); OCCd = OCCg.getImageData(0, 0, W, H).data; }
  FRg.setTransform(1, 0, 0, 1, 0, 0); FRg.save(); FRg.globalCompositeOperation = 'multiply'; FRg.globalAlpha = .14; FRg.fillStyle = FRg.createPattern(GRAINC, 'repeat'); FRg.fillRect(0, 0, W, H); FRg.restore();
  MK = null;
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'source-over'; ctx.drawImage(FR, 0, 0);
  glintPass(M, S.lights, S.amb || 0);
  glowPass(.6);
  flashes(M, S.lights);
  if (S.stoneGlow) { ctx.setTransform(M); ctx.globalCompositeOperation = 'lighter'; const [x, y] = S.stoneGlow, rg = ctx.createRadialGradient(x, y, 0, x, y, 40); rg.addColorStop(0, 'rgba(255,236,180,.7)'); rg.addColorStop(1, 'rgba(255,210,140,0)'); ctx.fillStyle = rg; ctx.beginPath(); ctx.arc(x, y, 40, 0, TAU); ctx.fill(); ctx.globalCompositeOperation = 'source-over'; }
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  const v = ctx.createRadialGradient(W * .5, H * .45, H * .42, W / 2, H / 2, H * 1.05); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(14,16,50,.32)');
  ctx.fillStyle = v; ctx.fillRect(0, 0, W, H);
  if (!window.BRAND) drawBanderole(ctx, tf); else window.BRAND(ctx, tf);
}

// ---------------------------------------------------------------- sound cues (window.EV)
function buildEvents() {
  const ev = [], E = (t, type, o = {}) => ev.push({ t: +t.toFixed(3), type, ...o });
  E(0.05, 'bell_far'); E(0.3, 'brush'); E(1.4, 'brush_fill');
  for (const c of [6.2, 9.7, 19.1, 27.2, 32.9, 38.5, 43.6, 47.0, 48.3, 51.1, CUTW]) E(c, 'cut');
  E(6.25, 'murmur'); E(9.9, 'metal'); E(13.0, 'metal'); E(15.4, 'giant_step'); E(16.9, 'giant_step');
  E(18.75, 'bleat'); E(21.6, 'bleat'); E(24.9, 'bleat');
  for (let t = 19.5; t < 26.5; t += .52) E(t, 'step');
  E(27.45, 'armor'); E(30.3, 'armor_slide'); E(30.9, 'armor_land'); E(31.9, 'push_frame');
  E(32.95, 'water'); STONE_T.forEach((t, i) => E(t, 'pebble', { i })); E(36.6, 'sling_show');
  E(38.7, 'laugh'); E(47.0, 'silence');
  for (let t = 48.55; t < 50.0; t += .3) E(t, 'run');
  for (let t = 49.1; t < 51.0; t += TAU / 13.5) E(t, 'whirl');
  E(51.06, 'release'); E(TOUCH, 'touch'); E(52.0, 'fall'); E(53.25, 'boom'); E(53.45, 'silence2');
  E(54.4, 'band'); E(54.75, 'paint', { i: 0 }); E(55.35, 'paint', { i: 1 }); E(55.95, 'paint', { i: 2 }); E(57.25, 'push_frame'); E(58.45, 'write'); E(59.0, 'gild'); E(59.3, 'band2');
  LINES.forEach((l, i) => E(l[0], 'vo', { i }));
  return ev.sort((a, b) => a.t - b.t);
}

(async () => {
  await Promise.all(['104px Uncial', '38px Fell', 'italic 38px FellI'].map(f => document.fonts.load(f, 'aãç')));
  GOLDC = makeGold(); GOLDF = makeGoldFine(512, 3, 1); GOLDFF = makeGoldFine(1024, 9, 1.6); SPKC = makeSpk(); GRAINC = makeGrain(); PAINTC = makePaint();
  buildWorld();
  FR = cnv(W, H); FRg = FR.getContext('2d'); OCC = cnv(W, H); OCCg = OCC.getContext('2d', { willReadFrequently: true }); MC = cnv(W, H); MCg = MC.getContext('2d', { willReadFrequently: true });
  window.DUR = DUR; window.render = render; window.EV = buildEvents(); window.SUBS = SUBS;
  window.TEXTS = t => { render(t); return TX.map(o => ({ ...o })); };
  render(Q.get('t') ? +Q.get('t') : 20.5); window.READY = true;
})();
