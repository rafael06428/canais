// vertical helpers for the Baker Street Shorts
const VBSX = (id, y, sc = .5625) => `<div class="abs" id="${id}w" style="left:0;top:${y}px;width:1920px;height:1080px;transform:scale(${sc});transform-origin:0 0">${BSX(id)}</div>`;
const sigV = (id, t, a) => { for (let i = 0; i < 3; i++) SET(id + 's' + i, 'opacity', t < a ? 0 : (((t - a) * 2.2 - i * .33) % 1 + 1) % 1 < .55 ? 1 : .15); };
const recV = (id, t, a) => { const on = t > a; [0, 1].forEach(i => { const e = $(id + 'r' + i); if (e) e.style.transform = `rotate(${on ? (t - a) * 160 : 0}deg)`; }); SET(id + 'rec', 'opacity', on ? (Math.floor(t * 2) % 2 ? 1 : .35) : .25); };
const LBV = v => '£' + Math.round(v).toLocaleString('en-US');
const BQ2 = (id, x, y, txt, col = '#e6f1f6', fs = 60) => CHIPR(id, x, y, txt, col, fs);
