// ===== Mexico museum 1985 · icons (all INVENTED drawings, not copies of the real objects)
const JADE = '#3fae7a', JADE2 = '#2b7d57', JADE3 = '#7fd9a8', OBS = '#1a1d22', GLD = '#e2bd4e', GLD2 = '#a8862c', SHELL = '#efe9d8';
const LANDM = '#163246', SEAM = '#07182a';
// jade mosaic mask: tiles are a seeded random tessellation (not the real mask's layout)
I.jmask = (w = 300, id = '') => { let s = 7; const r = () => (s = (s * 9301 + 49297) % 233280) / 233280; const tiles = [];
  for (let y = 30; y < 300; y += 26) for (let x = 40; x < 260; x += 26) { const dx = x - 150, dy = (y - 160) * .82; if (dx * dx / 12100 + dy * dy / 17000 > 1) continue; const c = [JADE, JADE2, JADE3, '#56c08d'][Math.floor(r() * 4)];
    tiles.push(`<path d="M${x + r() * 4} ${y + r() * 4} l${22 + r() * 4} ${r() * 5} l${-r() * 4} ${22 + r() * 4} l${-22} ${r() * 4}Z" fill="${c}" stroke="#123a2a" stroke-width="2"/>`); }
  return `<svg width="${w}" height="${w * 1.15}" viewBox="0 0 300 345"><ellipse cx="150" cy="168" rx="118" ry="160" fill="#1f5c40" stroke="#e6f1f6" stroke-width="6"/>${tiles.join('')}
  <g id="${id}ey"><path d="M78 140 Q105 122 132 140 Q105 156 78 140Z" fill="${SHELL}" stroke="#123a2a" stroke-width="3"/><path d="M168 140 Q195 122 222 140 Q195 156 168 140Z" fill="${SHELL}" stroke="#123a2a" stroke-width="3"/>
  <circle cx="105" cy="140" r="9" fill="${OBS}"/><circle cx="195" cy="140" r="9" fill="${OBS}"/></g><path d="M140 170 L150 212 L160 170" fill="none" stroke="#123a2a" stroke-width="5"/>
  <path d="M105 250 Q150 272 195 250 Q150 262 105 250Z" fill="#c23b3b" stroke="#123a2a" stroke-width="3"/></svg>`; };
// bat god mask: jade plaques, ears, fangs (invented)
I.batmask = (w = 300) => `<svg width="${w}" height="${w}" viewBox="0 0 300 300"><path d="M60 40 L110 110 L190 110 L240 40 L250 150 Q250 260 150 280 Q50 260 50 150Z" fill="${JADE}" stroke="#e6f1f6" stroke-width="6"/>
  ${[0, 1, 2, 3, 4].map(i => `<line x1="${70 + i * 40}" y1="120" x2="${70 + i * 40}" y2="270" stroke="${JADE2}" stroke-width="4"/>`).join('')}<path d="M70 70 L105 115 L80 125Z M230 70 L195 115 L220 125Z" fill="${JADE2}"/>
  <circle cx="110" cy="160" r="20" fill="${SHELL}" stroke="#123a2a" stroke-width="4"/><circle cx="190" cy="160" r="20" fill="${SHELL}" stroke="#123a2a" stroke-width="4"/><circle cx="110" cy="160" r="8" fill="${OBS}"/><circle cx="190" cy="160" r="8" fill="${OBS}"/>
  <path d="M135 185 L150 205 L165 185" fill="${JADE2}" stroke="#123a2a" stroke-width="3"/><path d="M100 225 Q150 250 200 225 L190 238 L180 226 L170 242 L160 228 L150 246 L140 228 L130 242 L120 226 L110 238Z" fill="${SHELL}" stroke="#123a2a" stroke-width="3"/>
  ${[0, 1, 2].map(i => `<circle cx="${110 + i * 40}" cy="292" r="8" fill="${JADE3}" stroke="#123a2a" stroke-width="2"/>`).join('')}</svg>`;
// obsidian monkey vessel (generic crouching monkey pot)
I.monkey = (w = 300) => `<svg width="${w}" height="${w}" viewBox="0 0 300 300"><ellipse cx="150" cy="270" rx="90" ry="16" fill="#000" opacity=".35"/>
  <path d="M70 180 Q60 90 150 86 Q240 90 230 180 Q226 262 150 266 Q74 262 70 180Z" fill="${OBS}" stroke="#7fd6ff" stroke-width="5"/>
  <ellipse cx="150" cy="92" rx="52" ry="12" fill="#06131f" stroke="#7fd6ff" stroke-width="4"/>
  <circle cx="232" cy="120" r="34" fill="${OBS}" stroke="#7fd6ff" stroke-width="5"/><circle cx="222" cy="114" r="6" fill="#9dbccd"/><circle cx="242" cy="114" r="6" fill="#9dbccd"/><path d="M220 134 Q232 142 244 134" stroke="#9dbccd" stroke-width="4" fill="none"/>
  <circle cx="262" cy="98" r="10" fill="${OBS}" stroke="#7fd6ff" stroke-width="4"/><path d="M86 248 Q40 262 44 230 Q48 206 70 220" fill="none" stroke="#7fd6ff" stroke-width="9" stroke-linecap="round"/><path d="M196 150 Q236 170 222 210 M104 150 Q70 176 92 214" stroke="#7fd6ff" stroke-width="9" fill="none" stroke-linecap="round"/>
  <path d="M100 230 Q120 210 140 236 M200 230 Q180 210 160 236" stroke="#7fd6ff" stroke-width="6" fill="none"/><path d="M100 140 Q120 120 140 130" stroke="#e6f1f6" stroke-width="5" opacity=".5" fill="none"/></svg>`;
// gold pectoral / necklace (generic)
I.gold = (w = 300) => `<svg width="${w}" height="${w}" viewBox="0 0 300 300"><path d="M40 40 Q150 170 260 40" fill="none" stroke="${GLD}" stroke-width="8"/>
  ${[...Array(9)].map((_, i) => { const a = i / 8, x = 40 + 220 * a, y = 40 + 4 * 130 * a * (1 - a) * .62; return `<circle cx="${x}" cy="${y}" r="10" fill="${GLD}" stroke="${GLD2}" stroke-width="3"/>`; }).join('')}
  <circle cx="150" cy="170" r="56" fill="${GLD}" stroke="${GLD2}" stroke-width="6"/><circle cx="150" cy="170" r="30" fill="none" stroke="${GLD2}" stroke-width="5"/><circle cx="150" cy="170" r="10" fill="${JADE}"/>
  ${[0, 1, 2, 3, 4].map(i => `<path d="M${102 + i * 24} 226 v22 l10 14 l10 -14 v-22Z" fill="${GLD}" stroke="${GLD2}" stroke-width="3"/>`).join('')}</svg>`;
// glass display case on a pedestal; inner object in group id+'in', glass front id+'gl'
I.vitrine = (w = 300, inner = '', id = 'vt', empty = false) => `<svg width="${w}" height="${w * 1.3}" viewBox="0 0 300 390"><rect x="40" y="250" width="220" height="130" fill="#132a3b" stroke="#9dbccd" stroke-width="5"/><rect x="60" y="270" width="180" height="20" fill="#0d2233"/>
  <g id="${id}in" opacity="${empty ? 0 : 1}">${inner}</g><rect id="${id}gl" x="30" y="30" width="240" height="220" fill="rgba(127,214,255,.10)" stroke="#e6f1f6" stroke-width="5"/>
  <path d="M60 60 L110 40 M60 110 L170 50" stroke="#e6f1f6" stroke-width="4" opacity=".35"/><text x="150" y="350" text-anchor="middle" font-family="DejaVu Sans Mono" font-size="20" fill="#9dbccd" letter-spacing="3">NO ALARM</text></svg>`;
// small objects that sit inside a vitrine (in its 300x390 box)
const VIN = { mask: `<g transform="translate(90 70) scale(.4)">${I.jmask(300).replace(/<\/?svg[^>]*>/g, '')}</g>`, monkey: `<g transform="translate(80 70) scale(.47)">${I.monkey(300).replace(/<\/?svg[^>]*>/g, '')}</g>`,
  gold: `<g transform="translate(80 60) scale(.47)">${I.gold(300).replace(/<\/?svg[^>]*>/g, '')}</g>`, bat: `<g transform="translate(85 65) scale(.43)">${I.batmask(300).replace(/<\/?svg[^>]*>/g, '')}</g>` };
// air-conditioning duct, cross-section with grate; id+'cr' = a crawling figure
I.duct = (w = 900, id = 'du') => `<svg width="${w}" height="${w * .36}" viewBox="0 0 900 324"><rect x="10" y="80" width="880" height="170" fill="#132a3b" stroke="#9dbccd" stroke-width="6"/>
  ${[...Array(11)].map((_, i) => `<line x1="${90 + i * 75}" y1="80" x2="${90 + i * 75}" y2="250" stroke="#1f3d52" stroke-width="4"/>`).join('')}<rect x="10" y="80" width="40" height="170" fill="#0d2233" stroke="#e6f1f6" stroke-width="5"/>
  ${[0, 1, 2, 3, 4].map(i => `<line x1="10" y1="${102 + i * 32}" x2="50" y2="${102 + i * 32}" stroke="#e6f1f6" stroke-width="4"/>`).join('')}
  <g id="${id}cr"><circle cx="0" cy="-48" r="22" fill="#7fd6ff"/><path d="M-20 -30 L-80 -10 L-110 6 M-40 -20 L-60 10 M10 -30 L40 6" stroke="#7fd6ff" stroke-width="18" stroke-linecap="round" fill="none"/></g>
  <text x="450" y="300" text-anchor="middle" font-family="DejaVu Sans Mono" font-size="24" fill="#9dbccd" letter-spacing="4">AIR-CONDITIONING DUCT · SCHEMATIC</text></svg>`;
// rounded 1980s compact car, side view (generic, no logo)
I.vw = (w = 320, col = '#7fd6ff') => `<svg width="${w}" height="${w * .5}" viewBox="0 0 320 160"><path d="M20 120 Q20 92 50 86 Q80 26 160 24 Q240 26 270 86 Q300 92 300 120 Z" fill="${col}" stroke="#e6f1f6" stroke-width="5"/>
  <path d="M92 84 Q112 44 156 42 V84Z M166 42 Q212 44 232 84 H166Z" fill="#0b1d2c" opacity=".8"/><circle cx="80" cy="124" r="26" fill="#1d1a16" stroke="#e6f1f6" stroke-width="5"/><circle cx="240" cy="124" r="26" fill="#1d1a16" stroke="#e6f1f6" stroke-width="5"/>
  <circle cx="80" cy="124" r="9" fill="#9dbccd"/><circle cx="240" cy="124" r="9" fill="#9dbccd"/><rect x="160" y="90" width="20" height="6" rx="3" fill="#0b1d2c"/></svg>`;
// Christmas: small decorated tree, cookies + glasses
I.xtree = (w = 220) => `<svg width="${w}" height="${w * 1.2}" viewBox="0 0 220 264"><path d="M110 10 L40 110 H80 L20 200 H200 L140 110 H180Z" fill="#2b7d57" stroke="#e6f1f6" stroke-width="5"/><rect x="95" y="200" width="30" height="40" fill="#8a6a3a"/>
  ${[[100, 70, '#ff6b3d'], [80, 130, '#7fd6ff'], [140, 150, '#ffd36b'], [70, 180, '#ff3b47'], [150, 186, '#7fd6ff'], [118, 112, '#ffd36b']].map(([x, y, c], i) => `<circle class="xl" cx="${x}" cy="${y}" r="9" fill="${c}"/>`).join('')}<path d="M110 0 l6 14 h14 l-11 9 l4 14 l-13 -8 l-13 8 l4 -14 l-11 -9 h14Z" fill="#ffd36b"/></svg>`;
I.party = (w = 300) => `<svg width="${w}" height="${w * .6}" viewBox="0 0 300 180"><ellipse cx="110" cy="150" rx="90" ry="18" fill="#e6f1f6"/>${[[70, 132], [105, 140], [140, 132], [88, 120], [124, 120]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="18" ry="9" fill="#c98a4b" stroke="#8a5a34" stroke-width="3"/>`).join('')}
  <path d="M210 60 H250 L244 160 H216Z" fill="rgba(127,214,255,.2)" stroke="#e6f1f6" stroke-width="5"/><rect x="219" y="128" width="22" height="28" fill="#ffd36b" opacity=".6"/><path d="M262 80 H292 L288 160 H266Z" fill="rgba(127,214,255,.2)" stroke="#e6f1f6" stroke-width="5"/></svg>`;
// guard with a peaked cap
I.guard = (w = 140, col = '#9dbccd') => `<svg width="${w}" height="${w * 2}" viewBox="0 0 70 140"><circle cx="35" cy="26" r="15" fill="${col}"/><path d="M16 16 H54 L50 8 H20Z M12 18 H58" stroke="${col}" stroke-width="5" fill="${col}"/>
  <path d="M14 134 V68 Q14 46 35 46 Q56 46 56 68 V134 H42 V94 H28 V134Z" fill="${col}"/><rect x="24" y="56" width="10" height="8" fill="#ffd36b"/></svg>`;
// sports bag, open shows wrapped bundles (id+'b0..5')
I.sbag = (w = 600, open = true, id = 'sb') => `<svg width="${w}" height="${w * .62}" viewBox="0 0 600 372"><path d="M210 110 Q210 40 300 40 Q390 40 390 110" fill="none" stroke="#1d2228" stroke-width="22"/>
  <path d="M40 140 Q40 104 80 104 H520 Q560 104 560 140 V320 Q560 352 524 352 H76 Q40 352 40 320Z" fill="#23415a" stroke="#e6f1f6" stroke-width="6"/><rect x="60" y="300" width="480" height="18" fill="#ff6b3d" opacity=".85"/>
  ${open ? `<path d="M70 120 Q300 70 530 120 L520 150 Q300 110 80 150Z" fill="#0b1d2c"/>` + [[120, 96, 0], [210, 84, 1], [300, 80, 2], [390, 84, 3], [470, 96, 4], [260, 110, 5]].map(([x, y, k]) => `<g id="${id}b${k}"><ellipse cx="${x}" cy="${y}" rx="${44 + (k % 2) * 8}" ry="34" fill="#efe6cf" stroke="#b9ab8a" stroke-width="4"/><path d="M${x - 30} ${y - 10} Q${x} ${y + 6} ${x + 30} ${y - 12} M${x - 34} ${y + 10} Q${x} ${y + 24} ${x + 34} ${y + 8}" stroke="#c9bd9e" stroke-width="3" fill="none"/></g>`).join('')
    : `<path d="M70 118 H530" stroke="#9dbccd" stroke-width="6" stroke-dasharray="6 6"/><rect x="300" y="108" width="26" height="20" rx="4" fill="#e6f1f6"/>`}</svg>`;
// a bundle wrapped in toilet paper, with an object peeking out
I.wrap = (w = 220, peek = JADE) => `<svg width="${w}" height="${w * .8}" viewBox="0 0 220 176"><ellipse cx="110" cy="96" rx="96" ry="70" fill="#efe6cf" stroke="#b9ab8a" stroke-width="5"/>
  ${[0, 1, 2, 3].map(i => `<path d="M${24 + i * 10} ${60 + i * 20} Q110 ${80 + i * 20} ${196 - i * 10} ${56 + i * 20}" stroke="#c9bd9e" stroke-width="4" fill="none"/>`).join('')}<path d="M80 40 Q110 18 140 40 L130 60 H90Z" fill="${peek}" stroke="#123a2a" stroke-width="3"/></svg>`;
// museum building: long flat facade + courtyard canopy on one column (schematic)
I.museum = (w = 900) => `<svg width="${w}" height="${w * .42}" viewBox="0 0 900 378"><rect x="20" y="150" width="860" height="200" fill="#132a3b" stroke="#9dbccd" stroke-width="5"/>
  ${[...Array(14)].map((_, i) => `<rect x="${50 + i * 60}" y="190" width="30" height="120" fill="#0d2233" stroke="#1f3d52" stroke-width="3"/>`).join('')}<rect x="20" y="120" width="860" height="30" fill="#e6f1f6"/>
  <rect x="360" y="40" width="300" height="24" fill="#9dbccd"/><rect x="498" y="64" width="24" height="86" fill="#9dbccd"/><path d="M380 64 Q510 120 640 64" stroke="#7fd6ff" stroke-width="4" fill="none" stroke-dasharray="6 8"/>
  <text x="450" y="372" text-anchor="middle" font-family="DejaVu Sans Mono" font-size="22" fill="#9dbccd" letter-spacing="4">SCHEMATIC · NOT TO SCALE</text></svg>`;
// fence with spikes
I.fence = (w = 700) => `<svg width="${w}" height="${w * .3}" viewBox="0 0 700 210"><rect x="0" y="180" width="700" height="10" fill="#5d7486"/><rect x="0" y="40" width="700" height="10" fill="#5d7486"/>
  ${[...Array(18)].map((_, i) => `<path d="M${18 + i * 38} 200 V20 l-8 12 M${18 + i * 38} 20 l8 12" stroke="#9dbccd" stroke-width="7" fill="none"/>`).join('')}</svg>`;
// closet with two doors (id+'dl', id+'dr' swing), the bag inside
I.closet = (w = 420, id = 'cl') => `<svg width="${w}" height="${w * 1.35}" viewBox="0 0 420 567"><rect x="20" y="20" width="380" height="530" fill="#0b1d2c" stroke="#e6f1f6" stroke-width="6"/><rect x="40" y="90" width="340" height="10" fill="#5d7486"/>
  ${[0, 1, 2, 3].map(i => `<path d="M${80 + i * 70} 100 v20 l-30 30 h60 l-30 -30" stroke="#9dbccd" stroke-width="4" fill="none"/>`).join('')}<g transform="translate(60 330) scale(.5)">${I.sbag(600, false)}</g>
  <g id="${id}dl"><rect x="20" y="20" width="190" height="530" fill="#8a5a34" stroke="#e6f1f6" stroke-width="5"/><circle cx="190" cy="290" r="9" fill="#ffd36b"/></g>
  <g id="${id}dr"><rect x="210" y="20" width="190" height="530" fill="#8a5a34" stroke="#e6f1f6" stroke-width="5"/><circle cx="230" cy="290" r="9" fill="#ffd36b"/></g></svg>`;
// wiretap: reel-to-reel recorder with headphones; reels id+'r0', id+'r1'
I.wtap = (w = 340, id = 'wt') => `<svg width="${w}" height="${w * .8}" viewBox="0 0 340 272"><rect x="10" y="40" width="320" height="220" rx="16" fill="#132a3b" stroke="#e6f1f6" stroke-width="6"/>
  ${[0, 1].map(k => `<g id="${id}r${k}" transform="translate(${100 + k * 140} 130)"><circle r="54" fill="#0d2233" stroke="#9dbccd" stroke-width="6"/>${[0, 1, 2].map(i => `<rect x="-6" y="-50" width="12" height="36" fill="#9dbccd" transform="rotate(${i * 120})"/>`).join('')}<circle r="10" fill="#ff6b3d"/></g>`).join('')}
  <rect x="60" y="210" width="220" height="18" rx="9" fill="#0d2233"/><circle cx="300" cy="66" r="10" fill="#ff3b47"/><path d="M60 40 Q60 0 170 0 Q280 0 280 40" fill="none" stroke="#9dbccd" stroke-width="10"/></svg>`;
// pesos reward stack
I.pesos = (w = 260) => `<svg width="${w}" height="${w * .62}" viewBox="0 0 260 162">${[0, 1, 2, 3, 4].map(i => `<rect x="${20 + (i % 2) * 8}" y="${110 - i * 22}" width="210" height="44" rx="6" fill="#d4c7a1" stroke="#7a6a43" stroke-width="4"/>`).join('')}<text x="128" y="44" text-anchor="middle" font-family="Anton" font-size="34" fill="#5a4a23">$ PESOS</text></svg>`;
// calendar page
I.cal = (w = 220, top = 'DEC', num = '24', col = '#ff3b47') => `<svg width="${w}" height="${w * 1.05}" viewBox="0 0 220 231"><rect x="10" y="20" width="200" height="200" rx="14" fill="#e8e1cf" stroke="#e6f1f6" stroke-width="5"/><rect x="10" y="20" width="200" height="56" rx="14" fill="${col}"/>
  <text x="110" y="62" text-anchor="middle" font-family="Anton" font-size="38" fill="#fff">${top}</text><text x="110" y="182" text-anchor="middle" font-family="Anton" font-size="100" fill="#1d1a16">${num}</text><rect x="50" y="6" width="14" height="30" rx="6" fill="#5d7486"/><rect x="156" y="6" width="14" height="30" rx="6" fill="#5d7486"/></svg>`;
// silhouette of a student (backpack)
I.student = (w = 120, col = '#7fd6ff') => `<svg width="${w}" height="${w * 2}" viewBox="0 0 70 140"><rect x="44" y="52" width="18" height="40" rx="6" fill="#ff6b3d"/><circle cx="35" cy="22" r="16" fill="${col}"/><path d="M14 132 V66 Q14 44 35 44 Q56 44 56 66 V132 H42 V92 H28 V132Z" fill="${col}"/></svg>`;
I.camera = (w = 180) => `<svg width="${w}" height="${w * .72}" viewBox="0 0 180 130"><rect x="10" y="30" width="160" height="90" rx="12" fill="#132a3b" stroke="#e6f1f6" stroke-width="5"/><rect x="60" y="14" width="60" height="20" rx="4" fill="#132a3b" stroke="#e6f1f6" stroke-width="5"/><circle cx="90" cy="76" r="30" fill="#0d2233" stroke="#7fd6ff" stroke-width="6"/><circle cx="146" cy="46" r="6" fill="#ff6b3d"/></svg>`;
I.sketch = (w = 260) => `<svg width="${w}" height="${w * .8}" viewBox="0 0 260 208"><rect x="8" y="8" width="244" height="192" rx="6" fill="#e8e1cf"/><path d="M30 40 H230 V170 H30Z M30 100 H120 V170 M160 40 V120 H230" stroke="#1d1a16" stroke-width="4" fill="none"/>
  <circle cx="70" cy="70" r="10" fill="#c23b3b"/><circle cx="190" cy="150" r="10" fill="#c23b3b"/><path d="M80 70 Q130 60 180 140" stroke="#c23b3b" stroke-width="4" fill="none" stroke-dasharray="8 6"/></svg>`;
I.cocaine = (w = 160) => `<svg width="${w}" height="${w}" viewBox="0 0 160 160"><path d="M30 50 H130 L120 140 H40Z" fill="#efe6cf" stroke="#9dbccd" stroke-width="5"/><path d="M30 50 Q80 20 130 50" fill="#e6f1f6"/><text x="80" y="110" text-anchor="middle" font-family="Anton" font-size="34" fill="#ff3b47">?</text></svg>`;
I.ribbon = (w = 260) => `<svg width="${w}" height="${w * .5}" viewBox="0 0 260 130"><rect x="10" y="40" width="240" height="50" fill="#ff3b47"/><path d="M130 65 L70 10 L60 120Z M130 65 L190 10 L200 120Z" fill="#c23b3b" stroke="#e6f1f6" stroke-width="4"/><circle cx="130" cy="65" r="18" fill="#ffd36b"/></svg>`;
// schematic Mexico map from Natural Earth (map.js MXH / MXV)
const MMAP = (q, inner = '') => SVG(`<rect width="1920" height="1080" fill="${SEAM}"/>` + MG(1920) + MXH.d.map(d => `<path d="${d}" fill="${LANDM}" stroke="#5d8aa3" stroke-width="3"/>`).join('') + inner) + CAP(q + 'cp', 70, 1014, 'MAP · NATURAL EARTH DATA');
const MP = MXH.pts;
