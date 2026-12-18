// vertical helpers (1080x1920)
const VSVG = inner => `<svg class="abs" style="left:0;top:0" width="1080" height="1920">${inner}</svg>`;
const VW_ = (id, y0, n = 6) => VSVG(WAVES(id, y0, n, 1080, 70, '#0c3550', 1920));
const NV = NCV.pts;
const VMAPD = (inner = '') => VSVG(`<rect width="1080" height="1920" fill="${SEAD}"/>` + [...Array(14)].map((_, i) => `<line x1="${i * 80}" y1="0" x2="${i * 80}" y2="1920" stroke="#0e2638" stroke-width="2"/>`).join('') + NCV.d.map(d => `<path d="${d}" fill="${LANDD}" stroke="#5d8aa3" stroke-width="3"/>`).join('') + inner);
const hook = (ids, t, main) => { ids.forEach(i => { $(i).style.opacity = 1; $(i).style.transform = ''; }); const k = .85 + .15 * eo(p(t, 0, .35)); $(main).style.transform = `scale(${k})`; $(main).style.transformOrigin = '0 0'; rgb(main, t < .3 ? 10 : 0); };
const CATS = (q, y, w = 290) => [0, 1, 2].map(i => ICO(q + i, 70 + i * 325, y, I.cat(w, ['#c98a4b', '#9aa8b0', '#e2bd4e'][i]))).join('');
