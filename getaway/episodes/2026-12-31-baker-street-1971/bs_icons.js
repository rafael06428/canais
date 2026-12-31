// ===== Baker Street robbery (London, 1971) · icons, all INVENTED drawings (no logos, no photos)
Object.assign(I, {
  // walkie-talkie: antenna, grille, LED id+'l', signal arcs id+'s0..2'
  walkie: (w = 200, id = 'wk', col = '#2a3440') => `<svg width="${w}" height="${w * 1.9}" viewBox="0 0 200 380" overflow="visible">
    <rect x="128" y="0" width="16" height="120" rx="6" fill="#1a2028" stroke="#e6f1f6" stroke-width="4"/>
    ${[0, 1, 2].map(i => `<path id="${id}s${i}" d="M${165 + i * 22} ${20 - i * 6} q${18 + i * 10} ${30 + i * 8} 0 ${60 + i * 16}" fill="none" stroke="#7fd6ff" stroke-width="6" stroke-linecap="round" opacity="0"/>`).join('')}
    <rect x="30" y="100" width="140" height="270" rx="22" fill="${col}" stroke="#e6f1f6" stroke-width="5"/>
    <rect x="52" y="128" width="96" height="60" rx="8" fill="#0b1520" stroke="#9dbccd" stroke-width="3"/>
    <text x="100" y="168" text-anchor="middle" font-family="DejaVu Sans Mono" font-size="26" fill="#7fd6ff">CH 2</text>
    ${[...Array(6)].map((_, i) => `<rect x="56" y="${210 + i * 18}" width="88" height="8" rx="4" fill="#0b1520"/>`).join('')}
    <circle id="${id}l" cx="150" cy="330" r="10" fill="#ff3b47"/>
    <rect x="16" y="200" width="16" height="70" rx="5" fill="#ff6b3d" stroke="#e6f1f6" stroke-width="3"/></svg>`,
  // closed umbrella used as a measuring stick, with tick marks
  umbr: (w = 520) => `<svg width="${w}" height="${w * .25}" viewBox="0 0 520 130"><path d="M40 70 L420 54 L420 86 Z" fill="#14283a" stroke="#e6f1f6" stroke-width="5"/>
    <path d="M420 70 H470 Q500 70 500 100 Q500 122 478 122" fill="none" stroke="#c9a46a" stroke-width="12" stroke-linecap="round"/><path d="M40 70 H14" stroke="#e6f1f6" stroke-width="6"/>
    ${[...Array(9)].map((_, i) => `<path d="M${70 + i * 40} 96 v${i % 2 ? 14 : 24}" stroke="#ff6b3d" stroke-width="4"/>`).join('')}</svg>`,
  // floor tiles grid with a highlighted measured row id+'r'
  tiles: (w = 560, id = 'tl') => `<svg width="${w}" height="${w * .62}" viewBox="0 0 560 348"><rect x="4" y="4" width="552" height="340" fill="#0d1e2e" stroke="#9dbccd" stroke-width="4"/>
    ${[...Array(8)].map((_, i) => `<path d="M${4 + i * 69} 4 V344" stroke="#1f3a50" stroke-width="3"/>`).join('')}${[...Array(5)].map((_, i) => `<path d="M4 ${4 + i * 68} H556" stroke="#1f3a50" stroke-width="3"/>`).join('')}
    <rect id="${id}r" x="4" y="140" width="552" height="68" fill="#ff6b3d" opacity="0"/><text x="280" y="330" text-anchor="middle" font-family="DejaVu Sans Mono" font-size="26" fill="#9dbccd">9 IN · 9 IN · 9 IN …</text></svg>`,
  // shop front (generic), name text, door, window bags
  shop: (w = 520, id = 'sh', name = 'LE SAC') => `<svg width="${w}" height="${w * .9}" viewBox="0 0 520 470"><rect x="10" y="60" width="500" height="400" fill="#1b2a3a" stroke="#e6f1f6" stroke-width="5"/>
    <rect x="10" y="60" width="500" height="80" fill="#3b2418" stroke="#e6f1f6" stroke-width="5"/><text x="260" y="118" text-anchor="middle" font-family="Anton" font-size="56" fill="#e2bd4e" letter-spacing="6">${name}</text>
    <rect x="40" y="170" width="260" height="220" fill="#0b1a26" stroke="#9dbccd" stroke-width="4"/>${[0, 1, 2].map(i => `<path d="M${70 + i * 80} 330 h56 l-8 -60 h-40 Z" fill="${['#8a5a34', '#5e3a1f', '#a0673a'][i]}"/><path d="M${84 + i * 80} 270 q14 -26 28 0" fill="none" stroke="#c9a46a" stroke-width="5"/>`).join('')}
    <rect id="${id}d" x="340" y="190" width="130" height="270" fill="#2a1a12" stroke="#e6f1f6" stroke-width="4"/><circle cx="450" cy="330" r="7" fill="#e2bd4e"/>
    <text x="40" y="430" font-family="DejaVu Sans Mono" font-size="24" fill="#9dbccd">LEATHER GOODS</text></svg>`,
  // safe deposit box: closed or forced open
  dbox: (w = 220, id = 'db', open = false) => `<svg width="${w}" height="${w * .6}" viewBox="0 0 220 132" overflow="visible"><rect x="6" y="40" width="208" height="86" fill="#5d7486" stroke="#e6f1f6" stroke-width="4"/>
    <g id="${id}lid" ${open ? 'transform="rotate(-28 6 40)"' : ''}><rect x="6" y="20" width="208" height="22" fill="#8fa3b3" stroke="#e6f1f6" stroke-width="4"/></g>
    <rect x="90" y="66" width="40" height="30" rx="4" fill="#2a3440"/><circle cx="110" cy="80" r="6" fill="#e2bd4e"/>${open ? '<path d="M150 50 l20 -10 M40 52 l-16 -12" stroke="#ff3b47" stroke-width="5"/>' : ''}</svg>`,
  // wall of boxes: cols x rows, each cell id+k
  bwall: (w = 760, cols = 10, rows = 6, id = 'bw') => { const cw = 760 / cols, rh = 420 / rows; return `<svg width="${w}" height="${w * 420 / 760}" viewBox="0 0 760 420"><rect width="760" height="420" fill="#2a3440"/>
    ${[...Array(cols * rows)].map((_, k) => { const x = (k % cols) * cw, y = Math.floor(k / cols) * rh; return `<rect id="${id}${k}" x="${x + 4}" y="${y + 4}" width="${cw - 8}" height="${rh - 8}" fill="#8fa3b3" stroke="#e6f1f6" stroke-width="2"/><circle cx="${x + cw / 2}" cy="${y + rh / 2}" r="4" fill="#2a3440"/>`; }).join('')}</svg>`; },
  // hydraulic jack
  jack: (w = 240) => `<svg width="${w}" height="${w * 1.1}" viewBox="0 0 240 264"><rect x="30" y="200" width="180" height="56" fill="#c23b3b" stroke="#e6f1f6" stroke-width="5"/><rect x="80" y="70" width="80" height="134" fill="#d9a441" stroke="#e6f1f6" stroke-width="5"/>
    <rect x="96" y="20" width="48" height="56" fill="#8fa3b3" stroke="#e6f1f6" stroke-width="5"/><rect x="60" y="8" width="120" height="18" fill="#5d7486" stroke="#e6f1f6" stroke-width="4"/><path d="M210 226 H236" stroke="#e6f1f6" stroke-width="10"/>
    <text x="120" y="238" text-anchor="middle" font-family="Anton" font-size="30" fill="#fff">100 T</text></svg>`,
  // thermal lance: tube + flame id+'f'
  lance: (w = 460, id = 'ln') => `<svg width="${w}" height="${w * .35}" viewBox="0 0 460 160" overflow="visible"><rect x="20" y="70" width="330" height="20" rx="8" fill="#8fa3b3" stroke="#e6f1f6" stroke-width="4"/><rect x="0" y="62" width="60" height="36" rx="8" fill="#2a3440" stroke="#e6f1f6" stroke-width="4"/>
    <g id="${id}f"><path d="M350 80 q60 -40 100 0 q-40 40 -100 0Z" fill="#ff6b3d"/><path d="M350 80 q40 -20 64 0 q-24 20 -64 0Z" fill="#ffd36b"/></g></svg>`,
  // cassette recorder: reels id+'r0'/id+'r1' (rotate via style.transform), REC light id+'rec'
  cass: (w = 420, id = 'cs') => `<svg width="${w}" height="${w * .62}" viewBox="0 0 420 260"><rect x="6" y="20" width="408" height="234" rx="18" fill="#1f2a36" stroke="#e6f1f6" stroke-width="5"/>
    <rect x="40" y="50" width="250" height="140" rx="10" fill="#0b1520" stroke="#9dbccd" stroke-width="3"/>
    ${[0, 1].map(i => `<g id="${id}r${i}" style="transform-origin:${105 + i * 120}px 120px"><circle cx="${105 + i * 120}" cy="120" r="40" fill="#e6f1f6"/>${[0, 1, 2].map(k => `<rect x="${101 + i * 120}" y="86" width="8" height="24" fill="#1f2a36" transform="rotate(${k * 120} ${105 + i * 120} 120)"/>`).join('')}<circle cx="${105 + i * 120}" cy="120" r="10" fill="#1f2a36"/></g>`).join('')}
    ${[0, 1, 2, 3].map(i => `<rect x="${40 + i * 62}" y="206" width="52" height="30" rx="5" fill="${i === 0 ? '#c23b3b' : '#5d7486'}"/>`).join('')}
    <circle id="${id}rec" cx="350" cy="80" r="16" fill="#ff3b47" opacity=".25"/><text x="350" y="130" text-anchor="middle" font-family="DejaVu Sans Mono" font-size="24" fill="#e6f1f6">REC</text>
    ${[...Array(5)].map((_, i) => `<circle cx="${320 + (i % 3) * 30}" cy="${170 + Math.floor(i / 3) * 30}" r="7" fill="#0b1520"/>`).join('')}</svg>`,
  // ham radio receiver: dial needle id+'n' (x via style.transform), meter needle id+'m'
  ham: (w = 560, id = 'hr') => `<svg width="${w}" height="${w * .5}" viewBox="0 0 560 280"><rect x="6" y="20" width="548" height="250" rx="14" fill="#2b2622" stroke="#e6f1f6" stroke-width="5"/>
    <rect x="40" y="50" width="330" height="110" rx="8" fill="#efe6cf" stroke="#9dbccd" stroke-width="3"/>${[...Array(16)].map((_, i) => `<path d="M${60 + i * 19} 70 v${i % 4 ? 14 : 28}" stroke="#1d1a16" stroke-width="3"/>`).join('')}
    <text x="60" y="140" font-family="DejaVu Sans Mono" font-size="22" fill="#1d1a16">MW  SW  VHF</text><rect id="${id}n" x="120" y="58" width="5" height="96" fill="#c23b3b"/>
    <rect x="400" y="50" width="120" height="80" rx="6" fill="#0b1520" stroke="#9dbccd" stroke-width="3"/><path id="${id}m" d="M460 120 L430 70" stroke="#7fd6ff" stroke-width="4" style="transform-origin:460px 120px"/>
    ${[0, 1, 2].map(i => `<circle cx="${100 + i * 120}" cy="215" r="${i === 1 ? 36 : 26}" fill="#5d4a3a" stroke="#e6f1f6" stroke-width="4"/>`).join('')}<circle cx="460" cy="215" r="30" fill="#1d1a16" stroke="#e6f1f6" stroke-width="4"/></svg>`,
  // bucket of earth
  bucket: (w = 160) => `<svg width="${w}" height="${w}" viewBox="0 0 160 160"><path d="M30 50 H130 L118 150 H42 Z" fill="#5d7486" stroke="#e6f1f6" stroke-width="5"/><path d="M28 50 q52 -46 104 0" fill="none" stroke="#e6f1f6" stroke-width="5"/><ellipse cx="80" cy="50" rx="50" ry="14" fill="#6b4a2e"/></svg>`,
  // lease document with signature path id+'sg' (draw with drawP)
  lease: (w = 420, id = 'le') => `<svg width="${w}" height="${w * 1.25}" viewBox="0 0 420 525"><rect x="8" y="8" width="404" height="509" fill="#efe6d2" stroke="#06131f" stroke-width="5"/>
    <text x="210" y="70" text-anchor="middle" font-family="Anton" font-size="46" fill="#1d1a16">LEASE</text><text x="210" y="106" text-anchor="middle" font-family="DejaVu Sans Mono" font-size="20" fill="#5d4a3a">SHOP · BAKER ST · 1971</text>
    ${[...Array(7)].map((_, i) => `<rect x="40" y="${140 + i * 36}" width="${300 - (i % 3) * 50}" height="10" fill="#b9ad94"/>`).join('')}
    <text x="40" y="430" font-family="DejaVu Sans Mono" font-size="20" fill="#5d4a3a">LESSEE (OWN NAME):</text><path d="M40 480 H380" stroke="#1d1a16" stroke-width="2"/>
    <path id="${id}sg" d="M50 470 q20 -40 34 0 t30 -6 q12 -30 24 0 q16 18 30 -10 q14 -20 26 8 q20 10 44 -14 q18 -10 40 6" fill="none" stroke="#1b3a8a" stroke-width="5" stroke-linecap="round" pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="1"/></svg>`,
  // brick wall with scrawled two-line message (id+'m', id+'m2')
  bwallm: (w = 900, id = 'wm', l1 = 'LET SHERLOCK HOLMES', l2 = 'TRY TO SOLVE THIS') => `<svg width="${w}" height="${w * .5}" viewBox="0 0 900 450"><rect width="900" height="450" fill="#4a3428"/>
    ${[...Array(9)].map((_, r) => [...Array(9)].map((_, c) => `<rect x="${c * 120 - (r % 2) * 60}" y="${r * 50}" width="114" height="44" fill="#5e4232" stroke="#3a281e" stroke-width="3"/>`).join('')).join('')}
    <text id="${id}m" x="450" y="200" text-anchor="middle" font-family="Anton" font-size="62" fill="#e6f1f6" transform="rotate(-4 450 200)">${l1}</text>
    <text id="${id}m2" x="450" y="290" text-anchor="middle" font-family="Anton" font-size="62" fill="#e6f1f6" transform="rotate(-4 450 290)">${l2}</text></svg>`,
  // archive box
  arch: (w = 360, l1 = 'CLOSED UNTIL', l2 = 'JAN 2071') => `<svg width="${w}" height="${w * .8}" viewBox="0 0 360 288"><path d="M20 60 H340 V280 H20 Z" fill="#b08d5a" stroke="#e6f1f6" stroke-width="5"/><path d="M10 30 H350 V64 H10 Z" fill="#c9a46a" stroke="#e6f1f6" stroke-width="5"/>
    <rect x="60" y="100" width="240" height="116" fill="#efe6d2" stroke="#06131f" stroke-width="3"/><text x="180" y="146" text-anchor="middle" font-family="DejaVu Sans Mono" font-size="24" fill="#c23b3b">${l1}</text>
    <text x="180" y="196" text-anchor="middle" font-family="Anton" font-size="44" fill="#c23b3b">${l2}</text><rect x="150" y="240" width="60" height="18" rx="9" fill="#5e3a1f"/></svg>`,
  // explosion flash
  blast: (w = 300) => `<svg width="${w}" height="${w}" viewBox="0 0 300 300">${[...Array(12)].map((_, i) => { const a = i / 12 * 6.283; return `<path d="M150 150 L${150 + Math.cos(a) * 140} ${150 + Math.sin(a) * 140} L${150 + Math.cos(a + .26) * 70} ${150 + Math.sin(a + .26) * 70}Z" fill="${i % 2 ? '#ff6b3d' : '#ffd36b'}"/>`; }).join('')}<circle cx="150" cy="150" r="54" fill="#fff4d0"/></svg>`,
  // headphones
  phones: (w = 220) => `<svg width="${w}" height="${w * .9}" viewBox="0 0 220 198"><path d="M30 130 Q30 20 110 20 Q190 20 190 130" fill="none" stroke="#e6f1f6" stroke-width="12"/><rect x="10" y="110" width="50" height="80" rx="16" fill="#2a3440" stroke="#e6f1f6" stroke-width="5"/><rect x="160" y="110" width="50" height="80" rx="16" fill="#2a3440" stroke="#e6f1f6" stroke-width="5"/></svg>`,
});
// Cross-section of the three buildings (RECONSTRUCTION, not to scale). ids: id+'tn' tunnel path (drawP), id+'h' hole (r), id+'dig' digger dot,
// id+'lk' lookout (opacity), id+'al' alarm marks (opacity), id+'sp' spoil heap (opacity)
const BSX = (id = 'bx', ex = '') => `<svg class="abs" style="left:0;top:0;${ex}" width="1920" height="1080" viewBox="0 0 1920 1080">
  <rect width="1920" height="1080" fill="#06131f"/><rect x="0" y="573" width="1920" height="507" fill="#2a1d14"/><g transform="translate(77,95) scale(.92)"><rect x="0" y="520" width="1920" height="560" fill="#2a1d14"/><path d="M0 520 H1920" stroke="#9dbccd" stroke-width="4"/>
  ${[...Array(40)].map((_, i) => `<circle cx="${(i * 211) % 1920}" cy="${560 + (i * 97) % 500}" r="${3 + i % 4}" fill="#3a2a1e"/>`).join('')}
  <rect x="120" y="190" width="460" height="330" fill="#1b2a3a" stroke="#e6f1f6" stroke-width="5"/><rect x="120" y="190" width="460" height="60" fill="#3b2418"/><text x="350" y="234" text-anchor="middle" font-family="Anton" font-size="40" fill="#e2bd4e">SHOP · NO. 189</text>
  <rect x="120" y="520" width="460" height="150" fill="#14212e" stroke="#9dbccd" stroke-width="4"/><text x="140" y="560" font-family="DejaVu Sans Mono" font-size="24" fill="#9dbccd">SHOP BASEMENT</text>
  <path id="${id}sp" d="M150 668 q70 -80 150 0 Z" fill="#6b4a2e" opacity="0"/>
  <rect x="640" y="230" width="560" height="290" fill="#22313f" stroke="#e6f1f6" stroke-width="5"/><text x="920" y="300" text-anchor="middle" font-family="Anton" font-size="44" fill="#e6f1f6">CHICKEN INN</text><text x="920" y="340" text-anchor="middle" font-family="DejaVu Sans Mono" font-size="24" fill="#9dbccd">RESTAURANT (BETWEEN)</text>
  <rect x="640" y="520" width="560" height="160" fill="#14212e" stroke="#9dbccd" stroke-width="4"/><text x="660" y="560" font-family="DejaVu Sans Mono" font-size="24" fill="#9dbccd">RESTAURANT BASEMENT</text>
  <rect x="1260" y="150" width="560" height="370" fill="#1b2a3a" stroke="#e6f1f6" stroke-width="5"/>${[0, 1, 2, 3].map(i => `<rect x="${1300 + i * 130}" y="200" width="80" height="120" fill="#0b1a26" stroke="#9dbccd" stroke-width="3"/>`).join('')}
  <path d="M1260 150 L1540 70 L1820 150Z" fill="#14283a" stroke="#e6f1f6" stroke-width="5"/><text x="1540" y="420" text-anchor="middle" font-family="Anton" font-size="52" fill="#e6f1f6">BANK · NO. 185</text>
  <rect x="1300" y="560" width="480" height="230" fill="#3a4a58" stroke="#e6f1f6" stroke-width="6"/>${[...Array(12)].map((_, k) => `<rect x="${1320 + (k % 6) * 76}" y="${580 + Math.floor(k / 6) * 70}" width="64" height="58" fill="#8fa3b3" stroke="#06131f" stroke-width="2"/>`).join('')}
  <text x="1540" y="760" text-anchor="middle" font-family="Anton" font-size="44" fill="#ffd36b">VAULT</text>
  <path d="M1300 800 H1780" stroke="#9dbccd" stroke-width="8"/><g id="${id}al" opacity="0">${[0, 1, 2].map(i => `<text x="${1340 + i * 150}" y="848" font-family="DejaVu Sans Mono" font-size="28" fill="#ff3b47">≈ALARM</text>`).join('')}</g>
  <path id="${id}tn" d="M450 670 V880 H1400 V806" pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="1" fill="none" stroke="#ff6b3d" stroke-width="44" stroke-linecap="round" stroke-linejoin="round"/>
  <circle id="${id}h" cx="1400" cy="800" r="0" fill="#ffd36b"/><circle id="${id}dig" cx="450" cy="880" r="0" fill="#e6f1f6"/>
  <text x="920" y="960" text-anchor="middle" font-family="DejaVu Sans Mono" font-size="30" fill="#ff6b3d">TUNNEL · ABOUT 40 FT (12 M)</text>
  <g id="${id}lk" opacity="0"><rect x="1660" y="96" width="30" height="54" fill="#7fd6ff"/><circle cx="1675" cy="82" r="16" fill="#7fd6ff"/><path d="M1694 70 v-30" stroke="#e6f1f6" stroke-width="4"/></g>
  <text x="1880" y="1060" text-anchor="end" font-family="DejaVu Sans Mono" font-size="22" fill="#9dbccd">RECONSTRUCTION · NOT TO SCALE · after published accounts of the case</text></g></svg>`;
// Schematic map of central London (hand-drawn, not to scale). ids: id+'rg' ring (r), id+'d'k bank dots (opacity), id+'ln' link line (drawP)
const BSMAP = (id = 'bm', ex = '') => `<svg class="abs" style="left:0;top:0;${ex}" width="1920" height="1080" viewBox="0 0 1920 1080"><rect width="1920" height="1080" fill="#071827"/>
  ${[...Array(14)].map((_, i) => `<path d="M${-100 + i * 150} 0 L${100 + i * 150} 1080" stroke="#10283b" stroke-width="${i % 3 ? 6 : 14}"/>`).join('')}${[...Array(9)].map((_, i) => `<path d="M0 ${60 + i * 125} L1920 ${20 + i * 125}" stroke="#10283b" stroke-width="${i % 3 ? 6 : 14}"/>`).join('')}
  <path d="M0 930 Q500 840 900 960 T1920 900" fill="none" stroke="#1d4f73" stroke-width="40" opacity=".8"/><text x="1480" y="990" font-family="DejaVu Sans Mono" font-size="26" fill="#7fd6ff">RIVER THAMES</text>
  <rect x="300" y="110" width="400" height="250" rx="30" fill="#123322" opacity=".9"/><text x="500" y="245" text-anchor="middle" font-family="DejaVu Sans Mono" font-size="26" fill="#5fae7a">REGENT'S PARK</text>
  ${[...Array(60)].map((_, k) => { const x = 140 + ((k * 383) % 1660), y = 90 + ((k * 211) % 800); return `<circle id="${id}d${k}" cx="${x}" cy="${y}" r="10" fill="#9dbccd" opacity="0"/>`; }).join('')}
  <circle id="${id}rg" cx="820" cy="490" r="0" fill="none" stroke="#7fd6ff" stroke-width="5" stroke-dasharray="14 10"/>
  <path d="M640 400 V700" stroke="#e6f1f6" stroke-width="10"/><text x="500" y="750" font-family="Anton" font-size="44" fill="#e6f1f6">BAKER ST</text><circle cx="640" cy="520" r="20" fill="#ff6b3d"/>
  <path d="M1000 380 V660" stroke="#e6f1f6" stroke-width="10"/><text x="940" y="710" font-family="Anton" font-size="44" fill="#e6f1f6">WIMPOLE ST</text><circle cx="1000" cy="470" r="20" fill="#7fd6ff"/>
  <path id="${id}ln" d="M1000 470 L640 520" stroke="#ffd36b" stroke-width="8" pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="1" fill="none"/>
  <text x="1880" y="1060" text-anchor="end" font-family="DejaVu Sans Mono" font-size="22" fill="#9dbccd">SCHEMATIC MAP · NOT TO SCALE</text></svg>`;
