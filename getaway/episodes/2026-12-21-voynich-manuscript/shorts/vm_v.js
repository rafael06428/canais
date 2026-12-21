const op = (id, v) => { $(id).style.opacity = v; };
const hook = (ids, t, main) => { ids.forEach(i => { $(i).style.opacity = 1; $(i).style.transform = ''; }); const k = .85 + .15 * eo(p(t, 0, .35)); $(main).style.transform = `scale(${k})`; $(main).style.transformOrigin = '0 0'; rgb(main, t < .3 ? 10 : 0); };
const sway = (id, t, amp = 2, f = 1.1) => { $(id).style.transform += ` rotate(${Math.sin(t * f) * amp}deg)`; };
const YR = (id, x, y, txt, col = '#ff6b3d', fs = 120) => `<div class="abs anton" id="${id}" style="left:${x}px;top:${y}px;font-size:${fs}px;color:${col};line-height:1">${txt}</div>`;
if (!I.qmark) I.qmark = w => '';
