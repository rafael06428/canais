// ===== Great Brink's Robbery (Boston, 1950) · icons, all INVENTED drawings made with code (no photos, no logos)
// chauffeur's cap (the FBI's evidence item, drawn from scratch): crown id+'cr', badge id+'bd'
I.bcap = (w = 360, id = 'bc', tag = false) => `<svg width="${w}" height="${w * .62}" viewBox="0 0 360 224"><g id="${id}">
 <path id="${id}cr" d="M58 120 Q40 40 180 30 Q320 40 302 120 Z" fill="#1b2633" stroke="#e6f1f6" stroke-width="5"/>
 <path d="M70 118 Q180 96 290 118 L290 146 Q180 128 70 146Z" fill="#0d141c" stroke="#e6f1f6" stroke-width="4"/>
 <path d="M64 146 Q180 132 300 146 Q330 196 250 206 Q180 214 120 198 Q60 186 64 146Z" fill="#0a0f15" stroke="#e6f1f6" stroke-width="5"/>
 <rect id="${id}bd" x="160" y="58" width="40" height="30" rx="5" fill="#d6b25a" stroke="#0a0f15" stroke-width="3"/>
 ${tag ? `<g transform="translate(250 150) rotate(12)"><rect width="100" height="56" rx="6" fill="#efe6d2" stroke="#5a4a36" stroke-width="3"/><text x="50" y="24" font-family="DejaVu Sans Mono" font-size="15" fill="#5a4a36" text-anchor="middle">EVIDENCE</text><text x="50" y="44" font-family="DejaVu Sans Mono" font-size="13" fill="#b3262f" text-anchor="middle">1950</text></g>` : ''}
</g></svg>`;
// generic rubber Halloween mask (INVENTED face): mouth id+'m'
I.hmask = (w = 260, id = 'hm', col = '#e9d2b4') => `<svg width="${w}" height="${w * 1.2}" viewBox="0 0 260 312"><g id="${id}">
 <path d="M40 90 Q40 10 130 10 Q220 10 220 90 L214 200 Q200 296 130 302 Q60 296 46 200Z" fill="${col}" stroke="#06131f" stroke-width="6"/>
 <path d="M60 70 Q130 40 200 70" stroke="#8a6a4a" stroke-width="10" fill="none" stroke-linecap="round"/>
 <ellipse cx="88" cy="120" rx="30" ry="22" fill="#06131f"/><ellipse cx="172" cy="120" rx="30" ry="22" fill="#06131f"/>
 <path d="M130 130 L112 196 L148 196Z" fill="#d3b090" stroke="#06131f" stroke-width="4"/>
 <path id="${id}m" d="M80 232 Q130 262 180 232 Q130 248 80 232Z" fill="#06131f" stroke="#06131f" stroke-width="6" stroke-linejoin="round"/>
 <circle cx="70" cy="196" r="16" fill="#e89a8a" opacity=".6"/><circle cx="190" cy="196" r="16" fill="#e89a8a" opacity=".6"/>
 <path d="M40 110 Q14 112 20 150" stroke="#06131f" stroke-width="5" fill="none"/><path d="M220 110 Q246 112 240 150" stroke="#06131f" stroke-width="5" fill="none"/>
</g></svg>`;
// masked robber silhouette: cap + pea coat + mask (generic figure)
I.robber = (w = 160, id = 'rb', col = '#16324a') => `<svg width="${w}" height="${w * 2.1}" viewBox="0 0 160 336"><g id="${id}">
 <path d="M24 336 L30 170 Q34 128 80 124 Q126 128 130 170 L136 336Z" fill="${col}" stroke="#e6f1f6" stroke-width="4"/>
 <path d="M80 130 L80 336" stroke="#0a1a28" stroke-width="4"/><circle cx="68" cy="190" r="5" fill="#d6b25a"/><circle cx="68" cy="230" r="5" fill="#d6b25a"/><circle cx="92" cy="190" r="5" fill="#d6b25a"/><circle cx="92" cy="230" r="5" fill="#d6b25a"/>
 <ellipse cx="80" cy="92" rx="34" ry="40" fill="#e9d2b4" stroke="#06131f" stroke-width="4"/><ellipse cx="68" cy="88" rx="8" ry="6" fill="#06131f"/><ellipse cx="92" cy="88" rx="8" ry="6" fill="#06131f"/><path d="M66 112 Q80 120 94 112" stroke="#06131f" stroke-width="4" fill="none"/>
 <path d="M42 64 Q40 30 80 28 Q120 30 118 64Z" fill="#0d141c" stroke="#e6f1f6" stroke-width="3"/><path d="M40 64 Q80 56 124 66 Q118 78 80 74 Q46 74 40 64Z" fill="#0a0f15" stroke="#e6f1f6" stroke-width="3"/>
 <path d="M28 220 Q14 260 22 290" stroke="#e6f1f6" stroke-width="4" fill="none"/><path d="M132 220 Q146 260 138 290" stroke="#e6f1f6" stroke-width="4" fill="none"/>
</g></svg>`;
// door with a lock cylinder that slides out (cylinder group id+'c', key id+'k')
I.bdoor = (w = 300, id = 'bd') => `<svg width="${w}" height="${w * 1.7}" viewBox="0 0 300 510"><g id="${id}">
 <rect x="20" y="10" width="260" height="490" rx="6" fill="#2a1f16" stroke="#e6f1f6" stroke-width="5"/>
 <rect x="50" y="40" width="200" height="180" fill="none" stroke="#4a3a2a" stroke-width="6"/><rect x="50" y="260" width="200" height="200" fill="none" stroke="#4a3a2a" stroke-width="6"/>
 <rect x="200" y="225" width="60" height="70" rx="8" fill="#9dbccd" stroke="#06131f" stroke-width="4"/><circle cx="230" cy="248" r="13" fill="#06131f"/>
 <g id="${id}c"><circle cx="230" cy="248" r="18" fill="#d6b25a" stroke="#06131f" stroke-width="4"/><rect x="226" y="236" width="8" height="24" fill="#06131f"/></g>
</g></svg>`;
// lock cylinder + freshly cut key (key group id+'k')
I.cyl = (w = 420, id = 'cy') => `<svg width="${w}" height="${w * .5}" viewBox="0 0 420 210"><g id="${id}">
 <rect x="20" y="60" width="170" height="90" rx="14" fill="#d6b25a" stroke="#06131f" stroke-width="5"/><circle cx="60" cy="105" r="30" fill="#b8932f" stroke="#06131f" stroke-width="4"/><rect x="56" y="86" width="8" height="38" fill="#06131f"/>
 ${[0, 1, 2, 3, 4].map(i => `<rect x="${100 + i * 16}" y="48" width="9" height="${18 + (i * 7) % 14}" fill="#8a6a2a"/>`).join('')}
 <g id="${id}k"><circle cx="260" cy="105" r="36" fill="none" stroke="#e6f1f6" stroke-width="14"/><path d="M296 98 H404 V112 H296Z" fill="#e6f1f6"/><path d="M330 112 v16 h10 v-10 h10 v14 h10 v-20 h12 v12 h10 v-12" fill="#e6f1f6"/></g>
</g></svg>`;
// binoculars
I.binoc = (w = 260) => `<svg width="${w}" height="${w * .6}" viewBox="0 0 260 156"><rect x="20" y="40" width="90" height="100" rx="30" fill="#1b2633" stroke="#e6f1f6" stroke-width="5"/><rect x="150" y="40" width="90" height="100" rx="30" fill="#1b2633" stroke="#e6f1f6" stroke-width="5"/>
 <rect x="104" y="60" width="52" height="34" fill="#2a3a4a" stroke="#e6f1f6" stroke-width="4"/><circle cx="65" cy="112" r="22" fill="#7fd6ff" opacity=".8"/><circle cx="195" cy="112" r="22" fill="#7fd6ff" opacity=".8"/><rect x="40" y="18" width="50" height="26" rx="8" fill="#0d141c" stroke="#e6f1f6" stroke-width="4"/><rect x="170" y="18" width="50" height="26" rx="8" fill="#0d141c" stroke="#e6f1f6" stroke-width="4"/></svg>`;
// flashlight with beam id+'b'
I.flash = (w = 300, id = 'fl') => `<svg width="${w}" height="${w * .55}" viewBox="0 0 300 165"><path id="${id}b" d="M120 70 L300 0 L300 165 L120 100Z" fill="#ffd36b" opacity=".0"/><rect x="10" y="66" width="80" height="38" rx="8" fill="#9dbccd" stroke="#06131f" stroke-width="4"/><path d="M90 60 L124 52 L124 118 L90 110Z" fill="#c9d6de" stroke="#06131f" stroke-width="4"/><rect x="40" y="58" width="16" height="10" fill="#ff6b3d"/></svg>`;
// green 1949-style stake-body truck (generic), wheels id+'w0/w1'
I.ftruck = (w = 520, id = 'ft', cut = false) => `<svg width="${w}" height="${w * .48}" viewBox="0 0 520 250"><g id="${id}">
 <path d="M20 70 H300 V190 H20Z" fill="${cut ? 'none' : '#2f5a3a'}" stroke="#e6f1f6" stroke-width="5" ${cut ? 'stroke-dasharray="14 10"' : ''}/>${[0, 1, 2, 3, 4, 5].map(i => `<line x1="${40 + i * 50}" y1="70" x2="${40 + i * 50}" y2="190" stroke="#1f3a28" stroke-width="8"/>`).join('')}
 <path d="M310 110 L360 60 H430 Q470 62 480 120 L496 130 V196 H310Z" fill="${cut ? '#2f5a3a' : '#3a6a46'}" stroke="#e6f1f6" stroke-width="5" ${cut ? 'transform="translate(30 30) rotate(14 400 130)"' : ''}/><path d="M370 74 H426 V118 H344Z" fill="#7fd6ff" opacity=".7"/>
 <g id="${id}w0"><circle cx="100" cy="200" r="36" fill="#0d141c" stroke="#e6f1f6" stroke-width="5"/><circle cx="100" cy="200" r="12" fill="#9dbccd"/></g>
 <g id="${id}w1"><circle cx="420" cy="200" r="36" fill="#0d141c" stroke="#e6f1f6" stroke-width="5"/><circle cx="420" cy="200" r="12" fill="#9dbccd"/></g>
 ${cut ? '<path d="M150 40 L180 120 M250 20 L230 230" stroke="#ff6b3d" stroke-width="8" stroke-dasharray="10 8"/>' : ''}
</g></svg>`;
// canvas money bag (label)
I.cbag = (w = 200, lab = '$') => `<svg width="${w}" height="${w * 1.15}" viewBox="0 0 200 230"><path d="M60 40 Q100 66 140 40 L130 70 Q196 110 184 180 Q176 224 100 224 Q24 224 16 180 Q4 110 70 70Z" fill="#c9b48a" stroke="#06131f" stroke-width="6"/><path d="M56 34 Q100 52 144 34" stroke="#5a4a36" stroke-width="10" fill="none" stroke-linecap="round"/><text x="100" y="170" font-family="Anton" font-size="${lab.length > 2 ? 40 : 80}" fill="#5a4a36" text-anchor="middle">${lab}</text></svg>`;
// coil of rope
I.rope = (w = 220) => `<svg width="${w}" height="${w * .7}" viewBox="0 0 220 154">${[0, 1, 2, 3].map(i => `<ellipse cx="110" cy="${70 + i * 6}" rx="${90 - i * 14}" ry="${50 - i * 9}" fill="none" stroke="#c9a86a" stroke-width="12"/>`).join('')}<path d="M190 80 Q216 120 180 150" stroke="#c9a86a" stroke-width="12" fill="none" stroke-linecap="round"/></svg>`;
// brick wall with a hidden cooler (panel id+'p' slides, cooler id+'c')
I.wallc = (w = 640, id = 'wc') => `<svg width="${w}" height="${w * .7}" viewBox="0 0 640 448"><rect width="640" height="448" fill="#5a2e22"/>${[...Array(14)].map((_, r) => [...Array(9)].map((_, c) => `<rect x="${c * 80 - (r % 2) * 40}" y="${r * 32}" width="76" height="28" fill="#7a3e2c"/>`).join('')).join('')}
 <rect x="200" y="140" width="260" height="190" fill="#140b08"/><g id="${id}c"><rect x="226" y="190" width="208" height="128" rx="10" fill="#7fd6ff" stroke="#06131f" stroke-width="5"/><rect x="226" y="190" width="208" height="34" rx="8" fill="#e6f1f6" stroke="#06131f" stroke-width="5"/><rect x="300" y="174" width="60" height="18" rx="6" fill="#e6f1f6" stroke="#06131f" stroke-width="4"/><text x="330" y="290" font-family="Anton" font-size="56" fill="#06131f" text-anchor="middle">$</text></g>
 <rect id="${id}p" x="200" y="140" width="260" height="190" fill="#c9b48a" stroke="#06131f" stroke-width="5"/></svg>`;
// arcade machine (generic)
I.arcade = (w = 220, id = 'ar') => `<svg width="${w}" height="${w * 1.7}" viewBox="0 0 220 374"><path d="M30 20 H190 L200 120 L190 360 H30 L20 120Z" fill="#3a2a5a" stroke="#e6f1f6" stroke-width="5"/><rect x="46" y="44" width="128" height="96" fill="#0d141c" stroke="#7fd6ff" stroke-width="4"/><circle id="${id}l" cx="110" cy="92" r="20" fill="#ffd36b"/>
 <rect x="40" y="170" width="140" height="40" fill="#1b2633"/><circle cx="80" cy="190" r="10" fill="#ff3b47"/><circle cx="140" cy="190" r="10" fill="#7fd6ff"/><rect x="88" y="250" width="44" height="14" rx="4" fill="#06131f"/><text x="110" y="310" font-family="Anton" font-size="30" fill="#ffd36b" text-anchor="middle">PLAY 5¢</text></svg>`;
// hourglass (sand top id+'t', bottom id+'b')
I.hglass = (w = 200, id = 'hg') => `<svg width="${w}" height="${w * 1.5}" viewBox="0 0 200 300"><rect x="20" y="10" width="160" height="20" rx="6" fill="#d6b25a"/><rect x="20" y="270" width="160" height="20" rx="6" fill="#d6b25a"/>
 <path d="M40 30 Q40 120 96 150 Q40 180 40 270 H160 Q160 180 104 150 Q160 120 160 30Z" fill="rgba(127,214,255,.12)" stroke="#e6f1f6" stroke-width="5"/>
 <path id="${id}t" d="M52 40 H148 Q148 110 100 146 Q52 110 52 40Z" fill="#ffd36b"/><path id="${id}b" d="M100 160 Q52 200 52 262 H148 Q148 200 100 160Z" fill="#ffd36b" style="transform-origin:100px 262px"/></svg>`;
// pact: two hands shaking (generic)
I.pact = (w = 300) => `<svg width="${w}" height="${w * .55}" viewBox="0 0 300 165"><path d="M0 70 H80 L130 50 Q160 44 176 62 L210 90 Q220 104 206 110 L170 92" fill="#c9b48a" stroke="#06131f" stroke-width="5"/><path d="M300 70 H230 L190 56 Q160 52 142 70 L110 104 Q100 120 118 124 Q140 128 160 112 L180 104 L210 124 Q224 130 232 118 L236 110" fill="#e9d2b4" stroke="#06131f" stroke-width="5"/><rect x="0" y="60" width="40" height="70" fill="#16324a"/><rect x="260" y="60" width="40" height="70" fill="#3a2a5a"/></svg>`;
// three-storey brick building (generic, no sign): money-room windows id+'w0..2' lit
I.bkbld = (w = 700, id = 'bb') => `<svg width="${w}" height="${w * .78}" viewBox="0 0 700 546"><rect x="20" y="40" width="660" height="500" fill="#6a3424" stroke="#e6f1f6" stroke-width="5"/>${[...Array(16)].map((_, r) => `<line x1="20" y1="${70 + r * 30}" x2="680" y2="${70 + r * 30}" stroke="#5a2a1c" stroke-width="3"/>`).join('')}
 <rect x="10" y="26" width="680" height="24" fill="#3a1c14" stroke="#e6f1f6" stroke-width="4"/>
 ${[0, 1, 2].map(r => [0, 1, 2, 3, 4].map(c => { const mr = r === 1 && c >= 2; return `<rect ${mr ? `id="${id}w${c - 2}"` : ''} x="${60 + c * 125}" y="${90 + r * 150}" width="80" height="100" fill="${mr ? '#0b1a26' : '#0b1a26'}" stroke="#e6f1f6" stroke-width="4"/>`; }).join('')).join('')}
 <rect x="300" y="430" width="100" height="110" fill="#1b120c" stroke="#e6f1f6" stroke-width="4"/></svg>`;
// rooftop night background (16:9) with a lookout on the right roof (flashlight glow id 'rfg')
const BKROOF = (id = 'rf') => SVG(`<rect width="1920" height="1080" fill="#071422"/>${[...Array(40)].map((_, i) => `<circle cx="${(i * 197) % 1920}" cy="${(i * 83) % 380}" r="${1 + i % 3}" fill="#9dbccd" opacity=".5"/>`).join('')}
 <path d="M0 640 H360 V560 H520 V700 H760 V600 H980 V680 H1220 V520 H1460 V640 H1700 V580 H1920 V1080 H0Z" fill="#0d1e2e" stroke="#1f3a50" stroke-width="5"/>
 ${[...Array(18)].map((_, i) => `<rect x="${40 + i * 105}" y="${720 + (i % 3) * 90}" width="46" height="60" fill="${i % 4 === 1 ? '#5a4520' : '#0b1a26'}"/>`).join('')}
 <circle id="${id}g" cx="1560" cy="560" r="0" fill="#ffd36b" opacity=".85"/>`);
// schematic map, NOT TO SCALE: Boston area + Baltimore/Pennsylvania insets (points in BKM)
const BKM = { ne: [980, 300], tre: [900, 420], sto: [860, 820], bal: [300, 840], pa: [330, 420] };
const BKMAP = (id) => SVG(`<rect width="1920" height="1080" fill="#071827"/>
 <path d="M760 120 Q900 160 1040 140 Q1120 220 1100 330 Q1180 380 1160 470 L1240 520 Q1200 640 1060 700 Q1000 860 1020 1080 H700 Q720 860 680 700 Q620 520 700 380 Q640 240 760 120Z" fill="#11283a" stroke="#2a4a62" stroke-width="5"/>
 <path d="M1100 330 Q1300 300 1920 360 V1080 H1020 Q1000 860 1060 700 Q1200 640 1240 520 L1160 470 Q1180 380 1100 330Z" fill="#0a1d2c"/>
 <text x="1520" y="300" font-family="DejaVu Sans Mono" font-size="34" fill="#2f5a7a" letter-spacing="8">ATLANTIC</text>
 
 <text x="1500" y="1040" font-family="DejaVu Sans Mono" font-size="24" fill="#5f8aa6">SCHEMATIC · NOT TO SCALE</text>
 ${LINE(id + 'r', `M${BKM.ne[0]} ${BKM.ne[1]} Q 960 560 ${BKM.sto[0]} ${BKM.sto[1]}`, '#ff6b3d', 8, '')}
 ${DOT(id + 'ne', BKM.ne, '#ff6b3d', 16)}${DOT(id + 'sto', BKM.sto, '#7fd6ff', 16)}`);
// calendar page reused for deadline: I.cal(w, top, num, col) from the Mexico file
