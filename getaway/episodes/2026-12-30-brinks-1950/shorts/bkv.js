// vertical helpers for the Brink's Shorts
const VSVG = (inner) => `<svg class="abs" style="left:0;top:0" width="1080" height="1920">${inner}</svg>`;
const BKROOFV = (id = 'rv') => VSVG(`<rect width="1080" height="1920" fill="#071422"/>${[...Array(30)].map((_, i) => `<circle cx="${(i * 197) % 1080}" cy="${(i * 83) % 600}" r="${1 + i % 3}" fill="#9dbccd" opacity=".5"/>`).join('')}
 <path d="M0 980 H220 V900 H420 V1040 H640 V940 H860 V1010 H1080 V1920 H0Z" fill="#0d1e2e" stroke="#1f3a50" stroke-width="5"/>${[...Array(10)].map((_, i) => `<rect x="${40 + i * 105}" y="${1080 + (i % 3) * 70}" width="46" height="56" fill="${i % 4 === 1 ? '#5a4520' : '#0b1a26'}"/>`).join('')}`);
const K$ = v => '$' + Math.round(v).toLocaleString('en-US');
const VGANG = (pre, n, x0, y0, dx, w) => [...Array(n)].map((_, i) => ICO(pre + i, x0 + i * dx, y0 + (i % 2) * 14, I.robber(w, pre + 'r' + i, ['#16324a', '#1b2a3a', '#14283a'][i % 3]))).join('');
