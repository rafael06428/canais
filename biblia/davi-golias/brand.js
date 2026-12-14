'use strict';
// channel art for "Escrituras Iluminadas": ?mode=avatar (draw in the centre 1080×1080) or ?mode=banner (title over the painted valley)
const MODE = new URLSearchParams(location.search).get('mode') || 'banner';
window.BRAND = (g, tf) => {
  g.setTransform(1, 0, 0, 1, 0, 0); setZoom(1); MK = null; DIM = .15;
  if (MODE === 'avatar') {
    const cx = W / 2, cy = H / 2;
    g.fillStyle = g.createPattern(PAINTC, 'repeat'); g.fillRect(0, 0, W, H);
    const R = mulberry(3); for (let i = 0; i < 26; i++) { const a = R() * TAU, r = 470 + R() * 60, x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r, s = 12 + R() * 10; leaf(g, P2(q => star8(q, x, y, s, .42, R() * TAU, 8)), [x - s, y - s, 2 * s, 2 * s], { lw: 1.6, rimW: 2 }); }
    const ring = P2(q => q.arc(cx, cy, 455, 0, TAU)), gold = P2(q => q.arc(cx, cy, 430, 0, TAU)), blue = P2(q => q.arc(cx, cy, 330, 0, TAU));
    g.fillStyle = VERM; g.fill(ring); rimShade(g, ring, VERM_D, 10); ink(g, ring, 3);
    leaf(g, gold, [cx - 430, cy - 430, 860, 860], { lw: 3, rimW: 8, dim: .05 });
    g.save(); g.clip(gold); g.strokeStyle = 'rgba(100,54,6,.5)'; g.lineWidth = 3; for (let a = 0; a < 32; a++) { const an = a / 32 * TAU; g.beginPath(); g.moveTo(cx + Math.cos(an) * 345, cy + Math.sin(an) * 345); g.lineTo(cx + Math.cos(an) * 420, cy + Math.sin(an) * 420); g.stroke(); } g.restore();
    pearls(g, cx, cy, 442, 60, 4.5, .95);
    g.fillStyle = g.createPattern(PAINTC, 'repeat'); g.fill(blue); rimShade(g, blue, ULTRA_D, 14); ink(g, blue, 3.5);
    pearls(g, cx, cy, 316, 48, 4, .9);
    g.save(); g.font = '520px Uncial'; g.textAlign = 'center'; g.textBaseline = 'alphabetic';
    g.fillStyle = 'rgba(6,10,40,.6)'; g.fillText('E', cx + 10, cy + 196);
    g.fillStyle = goldPat(g); g.fillText('E', cx, cy + 186); g.lineWidth = 5; g.strokeStyle = INK; g.strokeText('E', cx, cy + 186); g.restore();
    triad(g, cx - 210, cy - 150, 5, .9); triad(g, cx + 205, cy + 160, 5, .9); triad(g, cx + 200, cy - 160, 5, .9); triad(g, cx - 200, cy + 150, 5, .9);
    return;
  }
  // banner: a vellum plaque with the name, centred in the safe area
  const cx = W / 2, cy = H / 2, w = 1060, h = 230;
  const pl = P2(q => { q.moveTo(cx - w / 2, cy - h / 2); q.lineTo(cx + w / 2, cy - h / 2); q.lineTo(cx + w / 2 + 40, cy); q.lineTo(cx + w / 2, cy + h / 2); q.lineTo(cx - w / 2, cy + h / 2); q.lineTo(cx - w / 2 - 40, cy); q.closePath(); });
  g.save(); g.translate(8, 10); g.fillStyle = 'rgba(10,10,40,.45)'; g.fill(pl); g.restore();
  g.fillStyle = VELL; g.fill(pl); rimShade(g, pl, '#c9b386', 14); ink(g, pl, 4);
  const inner = P2(q => q.rect(cx - w / 2 + 22, cy - h / 2 + 18, w - 44, h - 36)); g.strokeStyle = VERM; g.lineWidth = 5; g.stroke(inner);
  g.textAlign = 'center'; g.font = '76px Uncial'; g.fillStyle = BOLE; g.fillText('Escrituras Iluminadas', cx, cy + 12);
  g.fillStyle = goldPat(g); g.fillText('Escrituras Iluminadas', cx, cy + 8); g.lineWidth = 2; g.strokeStyle = INK; g.strokeText('Escrituras Iluminadas', cx, cy + 8);
  g.font = 'italic 36px FellI'; g.fillStyle = '#4a2c16'; g.fillText('Histórias da Bíblia em iluminuras animadas', cx, cy + 74);
};
