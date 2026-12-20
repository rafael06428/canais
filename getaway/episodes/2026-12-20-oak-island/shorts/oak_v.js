const VSVG = (inner, id = '') => `<svg class="abs" ${id ? `id="${id}"` : ''} style="left:0;top:0" width="1080" height="1920">${inner}</svg>`;
const hook = (ids, t, main) => { ids.forEach(i => { $(i).style.opacity = 1; $(i).style.transform = ''; }); const k = .85 + .15 * eo(p(t, 0, .35)); $(main).style.transform = `scale(${k})`; $(main).style.transformOrigin = '0 0'; rgb(main, t < .3 ? 10 : 0); };
const water = (id, t, a, d, topFt, bot = 870) => { const k = eo(p(t, a, d)), top = 110 + topFt * 7, y = bot - k * (bot - top), e = $(id + 'wt'); e.setAttribute('y', y + Math.sin(t * 3) * 3); e.setAttribute('height', Math.max(0, bot - y)); e.setAttribute('opacity', k > 0 ? .85 : 0); };
const op = (id, v) => { $(id).style.opacity = v; };
if (!I.qmark) I.qmark = w => '';
