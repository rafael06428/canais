const VSVG = inner => `<svg class="abs" style="left:0;top:0" width="1080" height="1920">${inner}</svg>`;
const hook = (ids, t, main) => { ids.forEach(i => { $(i).style.opacity = 1; $(i).style.transform = ''; }); const k = .85 + .15 * eo(p(t, 0, .35)); $(main).style.transform = `scale(${k})`; $(main).style.transformOrigin = '0 0'; rgb(main, t < .3 ? 10 : 0); };
const DOORK = (id, k) => { $(id + 'dr').style.transform = `scaleX(${1 - k}) skewY(${-5 * k}deg)`; };
if (!I.magnify) I.magnify = (w = 200) => `<svg width="${w}" height="${w}" viewBox="0 0 200 200"><circle cx="84" cy="84" r="60" fill="rgba(127,214,255,.15)" stroke="#e6f1f6" stroke-width="12"/><line x1="128" y1="128" x2="186" y2="186" stroke="#e6f1f6" stroke-width="20" stroke-linecap="round"/></svg>`;
if (!I.qmark) I.qmark = w => '';
