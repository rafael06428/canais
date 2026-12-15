// vertical cross-section (1080 wide): grass shop -> under the avenue -> vault. Schematic, not to scale.
const TUNV = q => SVG(`<rect x="0" y="560" width="1080" height="640" fill="#2a1f16"/>` + [...Array(70)].map((_, i) => `<circle cx="${rnd(i) * 1080}" cy="${575 + rnd(i + 99) * 600}" r="${2 + rnd(i + 7) * 3}" fill="#4a3a2a" opacity=".6"/>`).join('') +
  `<rect x="0" y="552" width="1080" height="10" fill="#5d7486"/><rect x="380" y="536" width="300" height="18" fill="#3a4650"/>` +
  `<rect x="30" y="380" width="330" height="176" fill="#d9cdb0" stroke="#e6f1f6" stroke-width="5"/><rect x="46" y="396" width="298" height="54" rx="6" fill="#1f6f3a"/><text x="195" y="434" text-anchor="middle" font-family="Anton" font-size="30" fill="#e6f1f6">PS GRAMA SINTÉTICA</text><rect x="0" y="548" width="370" height="8" fill="${GRASS}"/>` +
  `<rect x="700" y="300" width="350" height="256" fill="#1c3a50" stroke="#e6f1f6" stroke-width="5"/>` + [...Array(3)].map((_, r) => [...Array(4)].map((_, c) => `<rect x="${724 + c * 80}" y="${324 + r * 70}" width="50" height="40" fill="#7fd6ff" opacity=".45"/>`).join('')).join('') +
  `<rect id="${q}v" x="740" y="640" width="260" height="140" fill="#132a3b" stroke="#e6f1f6" stroke-width="6"/><text x="870" y="726" text-anchor="middle" font-family="Anton" font-size="50" fill="#9dbccd">VAULT</text><rect x="740" y="780" width="260" height="26" fill="${CONC}"/>` +
  [420, 540, 660].map(x => `<circle cx="${x}" cy="610" r="14" fill="#2f6fa0" stroke="#7fd6ff" stroke-width="4"/>`).join('') +
  `<line x1="0" y1="1120" x2="1080" y2="1120" stroke="#3b85bd" stroke-width="5" stroke-dasharray="26 16"/>` +
  `<path d="M190 560 V900 H870 V800" fill="none" stroke="#120c08" stroke-width="56"/>` +
  LINE(q + 's', 'M190 560 V900', '#c98a4b', 44) + LINE(q + 'h', 'M190 900 H870', '#c98a4b', 44) + LINE(q + 'u', 'M870 900 V810', '#ff6b3d', 44) +
  `<circle id="${q}d" cx="190" cy="900" r="20" fill="#ff6b3d" stroke="#06131f" stroke-width="4" opacity="0"/>`);
function tunDotV(q, t, a, d, rev = false) { const k = eo(p(t, a, d)); const el = $(q + 'd'); const L = 340 + 680; let s = (rev ? 1 - k : k) * L; let x, y; if (s < 340) { x = 190; y = 560 + s; } else { x = 190 + (s - 340); y = 900; } el.setAttribute('cx', x); el.setAttribute('cy', y); el.setAttribute('opacity', t > a - .2 ? 1 : 0); if (t > a) sfx(q + 'dm', { t: a, fx: 'rattle', d: Math.min(d, 1.5) }); }
const BMAPV = (q, pts = []) => SVG(`<path d="${BRV.sa}" fill="#0b1d2b" stroke="#1d3a50" stroke-width="2"/><path d="${BRV.br}" fill="#123049" stroke="#7fd6ff" stroke-width="3"/>` +
  pts.map(([k, col, r]) => `<circle id="${q}${k}" cx="${BRV.pts[k][0]}" cy="${BRV.pts[k][1]}" r="${r || 16}" fill="${col}" stroke="#06131f" stroke-width="4"/>`).join(''));
