// ===== Louvre crown jewels heist 2025 · icons (all INVENTED drawings by code: generic jewels, generic facade, no photos, no real people)
const LGD = '#d6b25a', LGD2 = '#9c7a2e', EMR = '#2fbf7a', SAPH = '#3d6fd6', PRL = '#f3ecdf', DIAC = '#dff4ff', WALLC = '#132a3b';
const sparkle = (x, y, r = 10, col = '#ffffff', cls = 'spk') => `<path class="${cls}" d="M${x} ${y - r} L${x + r * .25} ${y - r * .25} L${x + r} ${y} L${x + r * .25} ${y + r * .25} L${x} ${y + r} L${x - r * .25} ${y + r * .25} L${x - r} ${y} L${x - r * .25} ${y - r * .25}Z" fill="${col}"/>`;
Object.assign(I, {
  // imperial crown, generic (arches, orb, small eagle on top id+'eg'); crushed = bent arches, eagle gone (dashed ghost)
  crown: (w = 420, id = 'cr', crushed = false) => {
    const D = []; const arch = crushed ? [[60, 'M60 270 Q80 170 200 150 Q300 150 340 270'], [130, 'M130 270 Q150 190 205 150 Q250 175 270 270']] : [[60, 'M60 270 Q60 90 200 70 Q340 90 340 270'], [130, 'M130 270 Q140 100 200 70 Q260 100 270 270']];
    for (let a = 0; a < 2; a++) for (let k = 0; k < 9; k++) { const tt = k / 8, x0 = arch[a][0], x1 = 400 - x0, top = crushed ? 150 : 70; const xl = x0 + (200 - x0) * tt, xr = x1 - (x1 - 200) * tt, y = 270 - (270 - top) * Math.sin(tt * Math.PI / 2); D.push(`<circle cx="${xl}" cy="${y}" r="6" fill="${DIAC}"/><circle cx="${xr}" cy="${y}" r="6" fill="${DIAC}"/>`); }
    return `<svg width="${w}" height="${w * .9}" viewBox="0 0 400 360"><g ${crushed ? 'transform="rotate(-7 200 260)"' : ''}>
    ${arch.map(a => `<path d="${a[1]}" fill="none" stroke="${LGD}" stroke-width="16" stroke-linecap="round"/>`).join('')}${D.join('')}
    <rect x="40" y="262" width="320" height="58" rx="12" fill="${LGD}" stroke="${LGD2}" stroke-width="5" ${crushed ? 'transform="skewX(-8) translate(30 0)"' : ''}/>
    ${[...Array(8)].map((_, i) => `<ellipse cx="${crushed ? 92 + i * 37 : 70 + i * 37}" cy="291" rx="12" ry="17" fill="${EMR}" stroke="#0e5c39" stroke-width="3"/>`).join('')}
    ${[...Array(16)].map((_, i) => `<circle cx="${56 + i * 19 + (crushed ? 22 : 0)}" cy="${i % 2 ? 268 : 314}" r="4.5" fill="${DIAC}"/>`).join('')}
    <circle cx="${crushed ? 205 : 200}" cy="${crushed ? 142 : 62}" r="20" fill="${LGD}" stroke="${LGD2}" stroke-width="4"/></g>
    ${crushed ? `<g id="${id}eg" opacity=".8"><path d="M170 60 Q200 20 230 60 L220 92 H180Z" fill="none" stroke="#ff3b47" stroke-width="4" stroke-dasharray="10 8"/><text x="200" y="22" text-anchor="middle" font-family="DejaVu Sans Mono" font-size="18" fill="#ff3b47">EAGLE MISSING</text></g>`
      : `<g id="${id}eg"><path d="M200 8 L214 26 L246 18 L226 40 L214 40 L206 54 H194 L186 40 L174 40 L154 18 L186 26Z" fill="${LGD}" stroke="${LGD2}" stroke-width="3"/></g>`}</svg>`;
  },
  // tiara: kind 'pearl' (pearl drops) or 'sapph' (big blue stones) or 'plain'
  tiara: (w = 420, kind = 'pearl', id = 'ti') => {
    const pts = [...Array(9)].map((_, i) => { const a = Math.PI * (.12 + .76 * i / 8); return [200 - Math.cos(a) * 170, 210 - Math.sin(a) * 110]; });
    const peaks = pts.map(([x, y], i) => `<path d="M${x - 18} ${y + 22} L${x} ${y - (i % 2 ? 30 : 50)} L${x + 18} ${y + 22}" fill="none" stroke="${kind === 'sapph' ? LGD : DIAC}" stroke-width="7" stroke-linejoin="round"/>`).join('');
    const stones = pts.map(([x, y], i) => kind === 'pearl' ? `<ellipse cx="${x}" cy="${y + 34}" rx="11" ry="15" fill="${PRL}" stroke="#bfb6a5" stroke-width="2"/>` + (i % 2 ? '' : `<circle cx="${x}" cy="${y - 30}" r="9" fill="${PRL}"/>`)
      : kind === 'sapph' ? `<ellipse cx="${x}" cy="${y + 6}" rx="${i === 4 ? 26 : 16}" ry="${i === 4 ? 32 : 20}" fill="${SAPH}" stroke="#d9e6ff" stroke-width="3"/>` : '').join('');
    return `<svg width="${w}" height="${w * .62}" viewBox="0 0 400 248"><path d="M30 220 Q200 70 370 220" fill="none" stroke="${kind === 'sapph' ? LGD : DIAC}" stroke-width="12" stroke-linecap="round"/>${peaks}${stones}
    ${[...Array(22)].map((_, i) => { const a = Math.PI * (.08 + .84 * i / 21); return `<circle cx="${200 - Math.cos(a) * 185}" cy="${222 - Math.sin(a) * 122}" r="3.5" fill="#ffffff"/>`; }).join('')}<g id="${id}sp" opacity="0">${sparkle(90, 90, 16)}${sparkle(300, 70, 12)}${sparkle(210, 40, 18)}</g></svg>`;
  },
  // necklace: col = stone colour
  necklace: (w = 380, col = EMR, id = 'nk') => {
    const P = [...Array(11)].map((_, i) => { const a = Math.PI * i / 10; return [200 - Math.cos(a) * 160, 40 + Math.sin(a) * 170]; });
    return `<svg width="${w}" height="${w * .8}" viewBox="0 0 400 320"><path d="M40 40 Q200 360 360 40" fill="none" stroke="${LGD}" stroke-width="5"/>
    ${P.map(([x, y], i) => `<ellipse cx="${x}" cy="${y}" rx="${i === 5 ? 24 : 14}" ry="${i === 5 ? 30 : 17}" fill="${col}" stroke="${DIAC}" stroke-width="4"/>` + (i > 1 && i < 9 ? `<line x1="${x}" y1="${y + 17}" x2="${x}" y2="${y + 40}" stroke="${LGD}" stroke-width="3"/><ellipse cx="${x}" cy="${y + 52}" rx="9" ry="13" fill="${col}" stroke="${DIAC}" stroke-width="3"/>` : '')).join('')}
    <g id="${id}sp" opacity="0">${sparkle(120, 120, 14)}${sparkle(280, 150, 12)}</g></svg>`;
  },
  // brooch: 'bow' (large bow with tassels) or 'rel' (round brooch with centre stone)
  brooch: (w = 300, kind = 'bow') => kind === 'bow'
    ? `<svg width="${w}" height="${w}" viewBox="0 0 300 300"><path d="M150 110 Q70 30 30 90 Q20 150 150 130Z" fill="none" stroke="${DIAC}" stroke-width="12"/><path d="M150 110 Q230 30 270 90 Q280 150 150 130Z" fill="none" stroke="${DIAC}" stroke-width="12"/>
      <rect x="128" y="98" width="44" height="44" rx="8" fill="${DIAC}"/><path d="M140 140 L100 270 M160 140 L200 270 M150 140 L150 280" stroke="${DIAC}" stroke-width="8" stroke-linecap="round"/>${[[100, 270], [200, 270], [150, 280]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="10" fill="${PRL}"/>`).join('')}</svg>`
    : `<svg width="${w}" height="${w}" viewBox="0 0 300 300"><circle cx="150" cy="150" r="110" fill="none" stroke="${LGD}" stroke-width="10"/>${[...Array(18)].map((_, i) => `<circle cx="${150 + Math.cos(i / 18 * 6.283) * 110}" cy="${150 + Math.sin(i / 18 * 6.283) * 110}" r="9" fill="${DIAC}"/>`).join('')}
      <path d="M150 80 L200 150 L150 220 L100 150Z" fill="${DIAC}" stroke="#9fc7da" stroke-width="5"/><path d="M100 150 H200 M150 80 V220" stroke="#9fc7da" stroke-width="3"/></svg>`,
  earring: (w = 120, col = SAPH) => `<svg width="${w}" height="${w * 1.6}" viewBox="0 0 120 192"><circle cx="60" cy="24" r="14" fill="${DIAC}"/><line x1="60" y1="38" x2="60" y2="70" stroke="${LGD}" stroke-width="4"/><ellipse cx="60" cy="118" rx="34" ry="48" fill="${col}" stroke="${DIAC}" stroke-width="6"/></svg>`,
  // big famous diamond, generic cushion cut
  regent: (w = 300) => `<svg width="${w}" height="${w}" viewBox="0 0 300 300"><path d="M70 40 H230 L280 110 L150 280 L20 110Z" fill="#cfefff" stroke="#ffffff" stroke-width="6"/><path d="M20 110 H280 M70 40 L110 110 L150 40 L190 110 L230 40 M110 110 L150 280 L190 110" fill="none" stroke="#8fc3da" stroke-width="4"/>${sparkle(240, 60, 22)}${sparkle(60, 170, 14)}</svg>`,
  // battery disc cutter with spinning disc id+'d' and sparks id+'sp'
  cutter: (w = 340, id = 'ct') => `<svg width="${w}" height="${w * .6}" viewBox="0 0 340 204"><rect x="120" y="70" width="190" height="64" rx="22" fill="#e0a21b" stroke="#7a5a10" stroke-width="5"/><rect x="250" y="80" width="56" height="44" rx="8" fill="#1d2228"/><rect x="150" y="40" width="80" height="26" rx="10" fill="#1d2228"/>
    <g id="${id}d" style="transform-origin:90px 102px"><circle cx="90" cy="102" r="78" fill="#9aa6ad" stroke="#5b666d" stroke-width="5"/><circle cx="90" cy="102" r="16" fill="#3a434a"/><path d="M90 26 V60 M90 144 V178 M14 102 H48 M132 102 H166" stroke="#5b666d" stroke-width="6"/></g>
    <g id="${id}sp" opacity="0">${[...Array(9)].map((_, i) => `<line x1="40" y1="160" x2="${-20 - i * 8}" y2="${190 - i * 14}" stroke="${i % 2 ? '#ffd166' : '#ff6b3d'}" stroke-width="4" stroke-linecap="round"/>`).join('')}</g></svg>`,
  helmet: (w = 200, col = '#1d2228') => `<svg width="${w}" height="${w * .8}" viewBox="0 0 200 160"><path d="M20 120 Q20 20 110 20 Q190 24 190 110 L190 130 H20Z" fill="${col}" stroke="#9dbccd" stroke-width="5"/><path d="M60 70 H180 V110 H70 Q56 110 60 70Z" fill="#3a5566" stroke="#9dbccd" stroke-width="4"/></svg>`,
  vest: (w = 200) => `<svg width="${w}" height="${w}" viewBox="0 0 200 200"><path d="M50 20 L80 20 Q100 60 120 20 L150 20 L180 70 L170 190 H30 L20 70Z" fill="#e8d21d" stroke="#8a7a10" stroke-width="5"/><rect x="28" y="110" width="144" height="16" fill="#d9e2e6"/><rect x="28" y="146" width="144" height="16" fill="#d9e2e6"/></svg>`,
  torch: (w = 200) => `<svg width="${w}" height="${w * .6}" viewBox="0 0 200 120"><rect x="20" y="50" width="100" height="40" rx="12" fill="#3d6fd6" stroke="#1f3a5a" stroke-width="4"/><path d="M120 62 H160 V78 H120" fill="#9aa6ad"/><path d="M160 70 Q190 50 196 70 Q190 90 160 70Z" fill="#ff6b3d"/></svg>`,
  jerry: (w = 150) => `<svg width="${w}" height="${w * 1.2}" viewBox="0 0 150 180"><path d="M20 40 H110 L130 60 V170 H20Z" fill="#b3262f" stroke="#6a1219" stroke-width="5"/><rect x="40" y="14" width="50" height="22" rx="6" fill="#6a1219"/><path d="M40 80 L110 150 M110 80 L40 150" stroke="#6a1219" stroke-width="6"/></svg>`,
  blanket: (w = 200) => `<svg width="${w}" height="${w * .6}" viewBox="0 0 200 120"><path d="M10 30 Q100 0 190 30 V110 Q100 80 10 110Z" fill="#6c4f8a" stroke="#3a2a4a" stroke-width="5"/><path d="M10 60 Q100 30 190 60" stroke="#3a2a4a" stroke-width="3" fill="none"/></svg>`,
  scooter: (w = 300, col = '#7fd6ff') => `<svg width="${w}" height="${w * .6}" viewBox="0 0 300 180"><circle cx="60" cy="140" r="32" fill="none" stroke="#e6f1f6" stroke-width="10"/><circle cx="240" cy="140" r="32" fill="none" stroke="#e6f1f6" stroke-width="10"/><path d="M60 140 H170 Q200 90 240 140" fill="none" stroke="${col}" stroke-width="12"/><path d="M90 120 Q100 70 170 80 L200 80 L230 30 H260" fill="none" stroke="${col}" stroke-width="12" stroke-linecap="round"/><rect x="90" y="70" width="90" height="20" rx="8" fill="#1d2228"/></svg>`,
  // security camera with view cone id+'cn'; dir = 'L' or 'R'
  ccam: (w = 260, id = 'cc', dir = 'L') => `<svg width="${w}" height="${w * .6}" viewBox="0 0 260 156" style="${dir === 'R' ? 'transform:scaleX(-1)' : ''}"><path id="${id}cn" d="M110 60 L0 0 V150 Z" fill="#ff6b3d" opacity=".25"/><rect x="100" y="44" width="110" height="44" rx="10" fill="#e6f1f6"/><circle cx="104" cy="66" r="14" fill="#1d2228"/><circle id="${id}led" cx="190" cy="56" r="5" fill="#ff3b47"/><path d="M190 88 V120 H250" stroke="#9dbccd" stroke-width="8" fill="none"/></svg>`,
  // login box for a video server, password text in id+'pw'
  login: (w = 700, id = 'lg') => `<div style="width:${w}px;height:${w * .55}px;background:#0b1e2d;border:5px solid #9dbccd;border-radius:16px;position:relative"><div class="mono" style="position:absolute;left:36px;top:26px;font-size:30px;letter-spacing:3px;color:#9dbccd">VIDEO SURVEILLANCE SERVER</div>
    <div class="mono" style="position:absolute;left:36px;top:${w * .14}px;font-size:34px;color:#e6f1f6">USER: admin</div><div class="mono" style="position:absolute;left:36px;top:${w * .24}px;font-size:34px;color:#e6f1f6">PASSWORD:</div>
    <div class="mono" style="position:absolute;left:36px;top:${w * .32}px;width:${w - 82}px;height:${w * .1}px;border:4px solid #7fd6ff;border-radius:10px;font-size:${w * .07}px;line-height:${w * .1}px;padding-left:20px;color:#ff6b3d;letter-spacing:6px" id="${id}pw"></div>
    <div class="mono" style="position:absolute;left:36px;bottom:20px;font-size:22px;color:#6f8ea0">RECONSTRUCTION · AS REPORTED FROM A 2014 AUDIT</div></div>`,
  interpol: (w = 220) => `<svg width="${w}" height="${w}" viewBox="0 0 220 220"><circle cx="110" cy="110" r="96" fill="#1f3a5a" stroke="#e6f1f6" stroke-width="6"/><ellipse cx="110" cy="110" rx="40" ry="96" fill="none" stroke="#7fd6ff" stroke-width="4"/><path d="M14 110 H206 M30 60 H190 M30 160 H190" stroke="#7fd6ff" stroke-width="4"/></svg>`,
  stones: (w = 300) => `<svg width="${w}" height="${w * .6}" viewBox="0 0 300 180">${[[50, 120, 26], [110, 90, 18], [160, 130, 22], [210, 80, 14], [250, 130, 20], [90, 150, 12], [190, 160, 10], [140, 60, 12]].map(([x, y, r]) => `<path d="M${x - r} ${y} L${x - r * .5} ${y - r * .8} H${x + r * .5} L${x + r} ${y} L${x} ${y + r}Z" fill="${DIAC}" stroke="#8fc3da" stroke-width="3"/>`).join('')}</svg>`,
  furnace: (w = 220) => `<svg width="${w}" height="${w}" viewBox="0 0 220 220"><path d="M60 60 L160 60 L140 180 H80Z" fill="#3a434a" stroke="#9dbccd" stroke-width="5"/><ellipse cx="110" cy="60" rx="50" ry="14" fill="#ff6b3d"/><path d="M90 40 Q100 10 110 40 Q120 10 130 40" stroke="#ffd166" stroke-width="5" fill="none"/></svg>`,
  screen: (w = 260, off = true) => `<svg width="${w}" height="${w * .75}" viewBox="0 0 260 195"><rect x="10" y="10" width="240" height="150" rx="10" fill="${off ? '#0b1e2d' : '#1f3a5a'}" stroke="#9dbccd" stroke-width="6"/><rect x="110" y="160" width="40" height="20" fill="#9dbccd"/><rect x="70" y="178" width="120" height="10" rx="5" fill="#9dbccd"/>${off ? '<path d="M90 60 L170 120 M170 60 L90 120" stroke="#ff3b47" stroke-width="10" stroke-linecap="round"/>' : ''}</svg>`,
});
// River-side wall of a big palace museum (generic, not to scale): balcony + window id+'win', cut outline id+'cut', camera id+'cam' facing west (left),
// truck on the quay with a boom id+'bm' (scaleY from the bottom) and basket id+'bk' (move with liftK), smoke id+'fire'
const QUAY = (id, w = 1000) => `<svg width="${w}" height="${w * .7}" viewBox="0 0 1000 700">
  <rect x="60" y="40" width="920" height="530" fill="${WALLC}" stroke="#e6f1f6" stroke-width="5"/>
  ${[0, 1, 2, 3, 4, 5].map(i => `<path d="M${110 + i * 145} 470 V420 Q${150 + i * 145} 380 ${190 + i * 145} 420 V470Z" fill="#0b1e2d" stroke="#9dbccd" stroke-width="3"/>`).join('')}
  ${[0, 1, 2, 3, 4, 5].filter(i => i !== 2).map(i => `<rect x="${110 + i * 145}" y="120" width="80" height="150" fill="#0b1e2d" stroke="#9dbccd" stroke-width="3"/>`).join('')}
  <rect id="${id}win" x="390" y="110" width="100" height="170" fill="#ffd98a" opacity=".85" stroke="#9dbccd" stroke-width="4"/><rect id="${id}cut" x="396" y="116" width="88" height="158" fill="none" stroke="#ff3b47" stroke-width="7" stroke-dasharray="14 8" opacity="0"/>
  <rect x="360" y="280" width="160" height="16" fill="#9dbccd"/>${[0, 1, 2, 3, 4, 5, 6].map(i => `<line x1="${368 + i * 24}" y1="296" x2="${368 + i * 24}" y2="330" stroke="#9dbccd" stroke-width="5"/>`).join('')}<rect x="360" y="328" width="160" height="10" fill="#9dbccd"/>
  <g id="${id}cam"><path id="${id}cn" d="M180 70 L0 10 V170Z" fill="#ff6b3d" opacity=".28"/><rect x="176" y="56" width="70" height="30" rx="8" fill="#e6f1f6"/><circle cx="180" cy="71" r="10" fill="#1d2228"/><line x1="230" y1="86" x2="230" y2="110" stroke="#9dbccd" stroke-width="6"/></g>
  <rect x="0" y="570" width="1000" height="40" fill="#24394a"/><rect x="0" y="610" width="1000" height="90" fill="#0d2a40"/>${[0, 1, 2, 3, 4, 5, 6].map(i => `<path d="M${i * 150} 650 q35 -16 70 0 t70 0" stroke="#2c5f86" stroke-width="5" fill="none"/>`).join('')}
  <g id="${id}bm" style="transform-origin:470px 520px"><rect x="456" y="330" width="28" height="190" fill="#e0a21b" stroke="#7a5a10" stroke-width="4"/><rect x="462" y="336" width="16" height="184" fill="none" stroke="#7a5a10" stroke-width="2"/></g>
  <g id="${id}bk"><rect x="420" y="300" width="110" height="36" fill="none" stroke="#e0a21b" stroke-width="6"/><line x1="420" y1="318" x2="530" y2="318" stroke="#e0a21b" stroke-width="3"/>
    <g id="${id}men">${[0, 1].map(i => `<circle cx="${450 + i * 46}" cy="${270 - i * 4}" r="14" fill="#1d2228" stroke="#e6f1f6" stroke-width="3"/><rect x="${438 + i * 46}" y="${284 - i * 4}" width="24" height="20" rx="4" fill="#e8d21d"/>`).join('')}</g></g>
  <g><rect x="360" y="500" width="240" height="56" rx="6" fill="#e6f1f6" stroke="#9dbccd" stroke-width="4"/><path d="M600 512 H660 L690 540 V556 H600Z" fill="#cfd8dd" stroke="#9dbccd" stroke-width="4"/><rect x="618" y="518" width="36" height="22" fill="#4a6a80"/>
    <circle cx="410" cy="566" r="20" fill="#1d2228" stroke="#9dbccd" stroke-width="4"/><circle cx="560" cy="566" r="20" fill="#1d2228" stroke="#9dbccd" stroke-width="4"/><circle cx="650" cy="566" r="20" fill="#1d2228" stroke="#9dbccd" stroke-width="4"/></g>
  <g id="${id}fire" opacity="0"><path d="M450 500 Q470 440 490 500 Q510 450 520 500Z" fill="#ff6b3d"/><path d="M462 500 Q472 470 484 500Z" fill="#ffd166"/></g>
  <text x="70" y="690" font-family="DejaVu Sans Mono" font-size="20" fill="#9dbccd" letter-spacing="2">SCHEMATIC · NOT TO SCALE · INVENTED DRAWING</text>
  <text x="20" y="30" font-family="Anton" font-size="34" fill="#ff6b3d">◄ W</text></svg>`;
// lift position: k 0 = basket down on the truck, 1 = at the balcony
function liftK(id, k) { k = cl(k); $(id + 'bm').style.transform = `scaleY(${.18 + .82 * k})`; $(id + 'bk').setAttribute('transform', `translate(0 ${(1 - k) * 156})`); }
// schematic Paris area map (not to scale): Louvre, Seine, Aubervilliers, Louvres, airport; ids id+'rt' (escape), id+'n' (north line)
const LPM_P = { lv: [880, 640], aub: [960, 400], lvs: [1020, 150], cdg: [1260, 210], esc: [1350, 760] };
const LPMAP = (id, w = 1920, h = 1080) => `<svg class="abs" style="left:0;top:0" width="${w}" height="${h}" viewBox="0 0 1920 1080">
  <path d="M0 600 Q300 560 560 660 Q760 740 880 660 Q1000 590 1180 700 Q1400 820 1920 760" fill="none" stroke="#2c5f86" stroke-width="36" stroke-linecap="round"/>
  <ellipse cx="900" cy="640" rx="420" ry="300" fill="none" stroke="#9dbccd" stroke-width="4" stroke-dasharray="16 12" opacity=".7"/>
  <path id="${id}rt" d="M880 640 Q1000 610 1150 690 Q1260 740 1350 760" fill="none" stroke="#ff6b3d" stroke-width="10" stroke-linecap="round" pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="1"/>
  <path id="${id}n" d="M880 640 L960 400 L1020 150" fill="none" stroke="#7fd6ff" stroke-width="7" stroke-linecap="round" pathLength="1" stroke-dasharray="1 1" stroke-dashoffset="1"/>
  ${[['lv', '#ff6b3d'], ['aub', '#e6f1f6'], ['lvs', '#e6f1f6'], ['cdg', '#e6f1f6']].map(([k, c]) => `<circle id="${id}${k}" cx="${LPM_P[k][0]}" cy="${LPM_P[k][1]}" r="18" fill="${c}" stroke="#06131f" stroke-width="5"/>`).join('')}
  <text x="1500" y="1050" font-family="DejaVu Sans Mono" font-size="24" fill="#9dbccd">SCHEMATIC · NOT TO SCALE</text></svg>`;
// put a whole icon svg inside another svg at (x, y)
const INS = (svg, x, y) => svg.replace('<svg ', `<svg x="${x}" y="${y}" `);
// glass display case on a stand: contents id+'in', glass id+'gl', cut hole id+'ck'
I.gcase = (w = 300, inner = '', id = 'gc') => `<svg width="${w}" height="${w * 1.3}" viewBox="0 0 300 390"><rect x="40" y="250" width="220" height="130" fill="#132a3b" stroke="#9dbccd" stroke-width="5"/><rect x="60" y="270" width="180" height="20" fill="#0d2233"/>
  <g id="${id}in">${inner}</g><rect id="${id}gl" x="30" y="30" width="240" height="220" fill="rgba(127,214,255,.10)" stroke="#e6f1f6" stroke-width="5"/>
  <path d="M60 60 L110 40 M60 110 L170 50" stroke="#e6f1f6" stroke-width="4" opacity=".35"/><path id="${id}ck" d="M150 90 L190 120 L170 170 L120 180 L100 130Z" fill="#06131f" stroke="#ff3b47" stroke-width="6" opacity="0"/></svg>`;
