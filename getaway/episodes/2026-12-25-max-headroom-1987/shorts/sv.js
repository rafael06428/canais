const hook = (ids, t, main) => { ids.forEach(i => { $(i).style.opacity = 1; $(i).style.transform = ''; }); const k = .85 + .15 * eo(p(t, 0, .35)); $(main).style.transform = `scale(${k})`; $(main).style.transformOrigin = '0 0'; rgb(main, t < .3 ? 10 : 0); };
const SVGV = (inner, ex = '') => `<svg class="abs" style="left:0;top:0;${ex}" width="1080" height="1920">${inner}</svg>`;
const fn = v => Math.round(v) + '';
const SET = (id, a, v) => { const e = $(id); if (e) e.setAttribute(a, v); };
const TVP = (id, x, y, w, ch, pid) => ICO(id, x, y, I.tv(w, PIR(w, pid), ch, pid + 't'));
const TVI = (id, x, y, w, ch, inner, tid) => ICO(id, x, y, I.tv(w, inner, ch, tid));
const wvs = (id, t, a) => { for (let k = 0; k < 4; k++) { const e = $(id + k); if (e) e.style.opacity = t < a ? 0 : (.25 + .75 * ((Math.floor((t - a) * 6) + 4 - k) % 4 === 0 ? 1 : .35)); } };
const BOLTV = (id, a, b, col = '#ff6b3d', sw = 10) => LINE(id, `M${a[0]} ${a[1]} Q${(a[0] + b[0]) / 2} ${Math.min(a[1], b[1]) - 120} ${b[0]} ${b[1]}`, col, sw, '');
