const hook = (ids, t, main) => { ids.forEach(i => { $(i).style.opacity = 1; $(i).style.transform = ''; }); const k = .85 + .15 * eo(p(t, 0, .35)); $(main).style.transform = `scale(${k})`; $(main).style.transformOrigin = '0 0'; rgb(main, t < .3 ? 10 : 0); };
const YR = (id, x, y, txt, col = '#ff6b3d', fs = 120) => `<div class="abs anton" id="${id}" style="left:${x}px;top:${y}px;font-size:${fs}px;color:${col};line-height:1">${txt}</div>`;
const SVGV = (inner, ex = '') => `<svg class="abs" style="left:0;top:0;${ex}" width="1080" height="1920">${inner}</svg>`;
const TAG = (id, x, y, fs, txt) => `<div class="abs paper" id="${id}" style="left:${x}px;top:${y}px;padding:${fs * .25}px ${fs * .5}px;font-size:${fs}px;font-weight:bold;white-space:nowrap">${txt}</div>`;
const HEARTV = (w = 200, col = '#ff3b47') => `<svg width="${w}" height="${w * .9}" viewBox="0 0 200 180"><path d="M100 170 L24 92 Q-6 56 26 24 Q62 -6 100 40 Q138 -6 174 24 Q206 56 176 92 Z" fill="${col}" stroke="#e6f1f6" stroke-width="6"/></svg>`;
const BEACHV = () => SVGV(BEACHBG(1080, 1240, false) + WALL(0, 470, 1080, 200));
