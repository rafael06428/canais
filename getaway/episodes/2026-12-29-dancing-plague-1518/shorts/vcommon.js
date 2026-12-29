// vertical helpers for the Dancing Plague Shorts
const VSVG = (inner) => `<svg class="abs" style="left:0;top:0" width="1080" height="1920">${inner}</svg>`;
const VSTREET = () => VSVG(`${[...Array(4)].map((_, i) => `<g transform="translate(${i * 290 - 60} ${560 + (i % 2) * 40})"><path d="M0 760 V220 L140 90 L280 220 V760Z" fill="#11283a" stroke="#1f3a50" stroke-width="5"/>${[0, 1, 2].map(r => `<path d="M0 ${300 + r * 150} H280 M70 ${300 + r * 150} L140 ${375 + r * 150} L210 ${300 + r * 150}" stroke="#2a4458" stroke-width="7" fill="none"/>`).join('')}<rect x="104" y="${330 + (i % 3) * 60}" width="70" height="80" fill="${i % 3 === 1 ? '#5a4520' : '#0b1a26'}"/></g>`).join('')}<rect x="0" y="1180" width="1080" height="70" fill="#1a2c3a"/>`);
const VDC = ['#16324a', '#3a2a5a', '#5a3a1c', '#1f4a3a', '#4a2030'];
const VCROWD = (pre, n, x0, y0, dx, w) => [...Array(n)].map((_, i) => ICO(pre + i, x0 + i * dx, y0 + (i % 2) * 20, I.dpd(w, pre + 'd' + i, VDC[i % 5], false, i % 3 !== 1))).join('');
const vdance = (pre, n, t, amp = 1) => { for (let i = 0; i < n; i++) DPDANCE(pre + 'd' + i, t, i * 1.3, amp, 1.8 + (i % 3) * .3); };
