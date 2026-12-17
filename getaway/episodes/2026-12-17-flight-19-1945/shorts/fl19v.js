// vertical map helpers (1080x1920; map area x 60-1020, y 220-1230)
const MV = FLV.pts;
const TRIV = `M${MV.fll} L${MV.shoals} L${MV.east} L${MV.north} L${MV.fll}`;
const LANDV = `<rect x="0" y="0" width="1080" height="1920" fill="${SEAC}"/>${[...Array(14)].map((_, i) => `<line x1="${i * 80}" y1="0" x2="${i * 80}" y2="1920" stroke="#0e2638" stroke-width="2"/>`).join('')}<path d="${FLV.cu}" fill="#15304a" stroke="#3d5a6e" stroke-width="2"/><path d="${FLV.us}" fill="${LANDC}" stroke="#7fd6ff" stroke-width="3"/><path d="${FLV.bs}" fill="#24506b" stroke="#9dbccd" stroke-width="2"/>`;
const VMAP = (q, inner = "") => `<svg class="abs" style="left:0;top:0" width="1080" height="1920">${LANDV}${inner}</svg>`;
