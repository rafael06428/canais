const hook = (ids, t, main) => { ids.forEach(i => { $(i).style.opacity = 1; $(i).style.transform = ''; }); const k = .85 + .15 * eo(p(t, 0, .35)); $(main).style.transform = `scale(${k})`; $(main).style.transformOrigin = '0 0'; rgb(main, t < .3 ? 10 : 0); };
const SVGV = (inner, ex = '') => `<svg class="abs" style="left:0;top:0;${ex}" width="1080" height="1920">${inner}</svg>`;
const TAG = (id, x, y, fs, txt) => `<div class="abs paper" id="${id}" style="left:${x}px;top:${y}px;padding:${fs * .25}px ${fs * .5}px;font-size:${fs}px;font-weight:bold;white-space:nowrap">${txt}</div>`;
const fn = v => Math.round(v) + '';
const SET = (id, a, v) => { const e = $(id); if (e) e.setAttribute(a, v); };
const VT = (id, x, y, w, kind, empty = false) => ICO(id, x, y, I.vitrine(w, VIN[kind], id, empty));
const bundles = (id, t, a) => { for (let k = 0; k < 6; k++) { const e = $(id + 'b' + k); if (e) e.setAttribute('opacity', t >= a + k * .15 ? 1 : 0); } };
