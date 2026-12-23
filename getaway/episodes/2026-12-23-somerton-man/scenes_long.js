// ===== The Somerton Man (1948) · scenes, one per narration block
const ON = ids => ids.forEach(i => { $(i).style.opacity = 1; $(i).style.transform = ''; });
const KNF = (w = 240) => `<svg width="${w}" height="${w * .25}" viewBox="0 0 240 60"><rect x="10" y="20" width="110" height="22" rx="8" fill="#8a6a3a" stroke="#e6f1f6" stroke-width="3"/><path d="M120 22 H200 L180 40 H120 Z" fill="#c9d6de"/></svg>`;
const fn = v => Math.round(v) + '';
const HEART = (w = 200, col = '#ff3b47') => `<svg width="${w}" height="${w * .9}" viewBox="0 0 200 180"><path d="M100 170 L24 92 Q-6 56 26 24 Q62 -6 100 40 Q138 -6 174 24 Q206 56 176 92 Z" fill="${col}" stroke="#e6f1f6" stroke-width="6"/></svg>`;
const SHOE = (w = 200) => `<svg width="${w}" height="${w}" viewBox="0 0 200 200"><path d="M40 40 Q40 170 100 172 Q160 170 160 40" fill="none" stroke="#c9d6de" stroke-width="26" stroke-linecap="round"/>${[0, 1, 2, 3].map(i => `<circle cx="${i < 2 ? 46 : 154}" cy="${70 + (i % 2) * 50}" r="6" fill="#06131f"/>`).join('')}</svg>`;
// 0 cold open: the scrap from the secret pocket, on screen from frame 0
scene(ICO('m0_s', 140, 230, I.scrap(1020, 'm0s')) + ICO('m0_tr', 1330, 150, I.trousers(430, 'm0t')) + LBL('m0_tl', 1360, 625, 'HIDDEN FOB POCKET', 32, 'color:#ff6b3d') + CH('m0_h', 140, 150, '// Found in a secret pocket') +
  CHIPR('m0_c0', 140, 650, 'Ended', '#e6f1f6', 60) + CHIPR('m0_c1', 420, 650, 'Finished', '#ff6b3d', 60) + PL('m0_n', 140, 800, 520, 230, 'YEARS WITHOUT A NAME', '0', '#ff6b3d', 120) + ST('m0_g', 760, 860, 'WHO WAS HE?', 92) + CAP('m0_cap', 1330, 700, 'RECONSTRUCTION, DRAWN BY CODE'),
  (t, w, s) => { ON(['m0_s', 'm0_cap']); $('m0_s').style.transform = `scale(${1 + .03 * Math.min(1, t / 6)})`; pop('m0_h', t, w('secret') - .4); pop('m0_tr', t, w('trousers') - .4, .35, 30); pop('m0_tl', t, w('trousers'), .3, 10);
    $('m0tfob').style.opacity = t > w('trousers') ? (Math.sin(t * 6) > 0 ? 1 : .35) : 1; pop('m0_c0', t, w('ended') - .2, .3, 20); pop('m0_c1', t, w('finished') - .2, .3, 20); sfx('m0_c1', { t: w('finished'), fx: 'thump', g: .6 });
    pop('m0_n', t, w('seventy') - .3, .35, 30); cnt('m0_nn', t, w('seventy') - .2, .9, 0, 73, fn); stp('m0_g', t, w('nobody') + .2, -6); });
// 1 the Somerton Man
scene(SVG(BEACHBG(1920, 1080, false) + WALL(0, 400, 1920, 230)) + ICO('m1_m', 260, 420, I.sman(760, 'm1')) + TX('m1_a', 90, 120, 130, 'The ' + OR('Somerton Man')) + CH('m1_c', 96, 270, '// Adelaide, Australia · Dec 1, 1948') +
  P('m1_p', 1180, 330, 650, 420, `<div class="lbl26" style="position:absolute;left:36px;top:24px;color:#ff6b3d">WHO COULD NAME HIM?</div>`) + ROW('m1_r0', 'Police', 1220, 400, true, 58) + ROW('m1_r1', 'Doctors', 1220, 510, true, 58) + ROW('m1_r2', 'Newspapers', 1220, 620, true, 58) + ST('m1_st', 1150, 820, 'UNKNOWN MAN', 96),
  (t, w, s) => { bbwave(t); glt('m1_a', t, s + .02); pop('m1_c', t, s + .3); pop('m1_m', t, w('found') - .4, .4, 30); pop('m1_p', t, w('police') - .5, .35, 30); tk('m1_r0', t, w('police'), true); tk('m1_r1', t, w('doctors'), true); tk('m1_r2', t, w('newspapers'), true); stp('m1_st', t, w('unknown'), -6); });
// 2 chapters
scene(TX('m2_q', 90, 130, 104, 'Who was he?') + TX('m2_q2', 90, 245, 104, OR('How did he die?')) + ['The man on the beach', 'The suitcase with no name', 'The scrap and the book', 'A code nobody can read'].map((x, i) => ROW('m2_r' + i, x, 90, 420 + i * 112, false, 54)).join('') +
  P('m2_h', 1180, 220, 650, 560, `<div class="lbl26" style="position:absolute;left:36px;top:24px">EXHIBIT · STRANDS OF HAIR</div><div style="position:absolute;left:170px;top:90px">${I.hair(320)}</div><div style="position:absolute;left:250px;top:240px">${I.dna(150)}</div>`) + TX('m2_y', 1180, 820, 110, '2022: ' + OR('a name')),
  (t, w, s) => { glt('m2_q', t, s + .02); glt('m2_q2', t, w('how') - .2); tk('m2_r0', t, w('man')); tk('m2_r1', t, w('suitcase')); tk('m2_r2', t, w('scrap')); tk('m2_r3', t, w('code')); pop('m2_h', t, w('strands') - .4, .35, 30); glt('m2_y', t, w('finally') - .2); sfx('m2_y', { t: w('finally'), fx: 'thump', g: .6 }); });
// 3 map: Somerton Park, evening of Nov 30
scene(AMAP('m3', DOT('m3g', AP.glenelg, '#7fd6ff', 14) + `<circle id="m3p" cx="${AP.somerton[0]}" cy="${AP.somerton[1]}" r="14" fill="none" stroke="#ff6b3d" stroke-width="6"/>` + DOT('m3s', AP.somerton, '#ff6b3d', 16)) +
  LBL('m3_lg', AP.glenelg[0] + 40, AP.glenelg[1] - 30, 'GLENELG', 34, 'color:#7fd6ff') + LBL('m3_ls', AP.somerton[0] + 40, AP.somerton[1] - 10, 'SOMERTON PARK', 34, 'color:#ff6b3d') + LBL('m3_lc', 1260, 470, 'ADELAIDE', 34) +
  CH('m3_c', 90, 140, '// Nov 30, 1948') + TX('m3_t', 90, 200, 120, '7-8 ' + OR('PM')) + P('m3_w', 1240, 600, 620, 300, `<div style="position:absolute;left:40px;top:40px">${I.man(90, '#9dbccd')}</div><div style="position:absolute;left:150px;top:40px">${I.man(90, '#9dbccd')}</div><div class="abs anton" style="left:280px;top:50px;font-size:56px;line-height:1.1">People out<br>walking</div>`) + CHIPR('m3_k', 1140, 940, 'A man against the seawall', '#ff6b3d', 46),
  (t, w, s) => { pop('m3_c', t, s + .02); glt('m3_t', t, w('seven') - .3); pop('m3_lc', t, s + .2); pop('m3g', t, w('glenelg') - .3); pop('m3_lg', t, w('glenelg') - .2, .3, 10); pop('m3s', t, w('somerton') - .3, .3, 0); pop('m3_ls', t, w('somerton') - .1, .3, 10); pulse('m3p', t, w('somerton'));
    pop('m3_w', t, w('walking') - .4, .35, 30); pop('m3_k', t, w('seawall') - .4, .3, 20); });
// 4 he lifts his arm, nobody checks
scene(SVG(BEACHBG() + WALL(0, 400, 1920, 230)) + ICO('m4_m', 560, 430, I.sman(760, 'm4')) + CH('m4_c', 90, 120, '// A witness, later') + TX('m4_a', 90, 180, 96, 'He lifted his') + TX('m4_b', 90, 290, 96, OR('right arm')) +
  CHIPR('m4_q0', 1240, 160, 'Drunk?', '#e6f1f6', 70) + CHIPR('m4_q1', 1600, 160, 'Asleep?', '#e6f1f6', 70) + ST('m4_n', 1260, 400, 'NOBODY CHECKS', 84),
  (t, w, s) => { bbwave(t); ON(['m4_m']); pop('m4_c', t, s + .02); glt('m4_a', t, w('lift') - .5); glt('m4_b', t, w('arm') - .3); $('m4_m').style.transform = `translateY(${t > w('arm') && t < w('drop') + .3 ? -6 : 0}px)`;
    $('m4emb').setAttribute('opacity', .5 + .5 * Math.sin(t * 3)); pop('m4_q0', t, w('drunk') - .2, .3, 20); pop('m4_q1', t, w('asleep') - .2, .3, 20); stp('m4_n', t, w('nobody', 1) - .1, -6); });
// 5 morning: police, the cigarette
scene(SVG(BEACHBG(1920, 1080, false) + WALL(0, 400, 1920, 230)) + ICO('m5_m', 120, 430, I.sman(820, 'm5')) + CLK('m5_k', 90, 130) + CH('m5_c', 96, 300, '// Dec 1, 1948 · Police called') +
  P('m5_p', 1080, 130, 760, 470, `<div class="lbl26" style="position:absolute;left:36px;top:24px;color:#ff6b3d">SAME SPOT</div>`) + ROW('m5_r0', 'Legs stretched out', 1120, 190, false, 52) + ROW('m5_r1', 'Feet crossed', 1120, 300, false, 52) + ROW('m5_r2', 'Half-smoked cigarette', 1120, 410, false, 52) +
  `<svg class="abs" id="m5_ring" style="left:210px;top:470px" width="200" height="200"><circle cx="100" cy="100" r="80" fill="none" stroke="#ff6b3d" stroke-width="10"/></svg>` + ST('m5_d', 1180, 700, 'DEAD', 120),
  (t, w, s) => { bbwave(t); pop('m5_k', t, s + .02); $('m5_kt').textContent = '6:30 AM'; pop('m5_c', t, w('police') - .2); pop('m5_m', t, w('still') - .4, .35, 20); pop('m5_p', t, w('same') - .4, .35, 30); tk('m5_r0', t, w('legs')); tk('m5_r1', t, w('feet')); tk('m5_r2', t, w('cigarette'));
    stamp($('m5_ring'), t, w('cigarette'), 0); sfx('m5_ring', { t: w('cigarette'), fx: 'thump', g: .5 }); stp('m5_d', t, w('dead'), -6); });
// 6 his clothes, every label removed
scene(CH('m6_c', 90, 130, '// About 40 · fit · well dressed') + ICO('m6_tie', 120, 230, I.tie(230, 'm6tie')) + ['White shirt', 'Red, white & blue tie', 'Brown trousers', 'Knitted pullover', 'American-style jacket'].map((x, i) => ROW('m6_r' + i, x, 480, 200 + i * 108, false, 52)).join('') +
  ICO('m6_sc', 1360, 180, I.scis(300)) + ST('m6_st', 1180, 560, 'EVERY LABEL', 96) + ST('m6_st2', 1250, 720, 'REMOVED', 96),
  (t, w, s) => { pop('m6_c', t, s + .02); pop('m6_tie', t, w('tie') - .4, .35, 30); tk('m6_r0', t, w('white')); tk('m6_r1', t, w('tie')); tk('m6_r2', t, w('trousers')); tk('m6_r3', t, w('pullover')); tk('m6_r4', t, w('jacket'));
    pop('m6_sc', t, w('every') - .4, .35, 40); spin('m6_sc', t, w('label'), 0); stp('m6_st', t, w('label'), -5); stp('m6_st2', t, w('removed'), -5); });
// 7 his pockets
scene(TX('m7_a', 90, 110, 96, 'His ' + OR('pockets')) + [[I.ticket(300, 'TRAIN'), 'TRAIN TICKET', 'train', 80], [I.ticket(300, 'BUS'), 'BUS TICKET', 'bus', 450], [I.comb(260), 'US-MADE COMB', 'comb', 820], [I.gum(200), 'CHEWING GUM', 'gum', 1150], [I.cigs(160), 'CIGARETTES', 'cigarettes', 1440]].map(([ic, lb, k, x], i) =>
  ICO('m7_i' + i, x, 270, ic) + LBL('m7_l' + i, x, 500, lb, 28)).join('') + ST('m7_u', 90, 300, 'UNUSED', 70) + LBL('m7_k', 1300, 570, '7 OF ANOTHER BRAND', 28, 'color:#ff6b3d') +
  ['No wallet', 'No ID', 'No name'].map((x, i) => CHIPR('m7_n' + i, 90 + i * 470, 700, x, '#ff3b47', 70)).join(''),
  (t, w, s) => { glt('m7_a', t, s + .02); ['train', 'bus', 'comb', 'gum', 'army'].forEach((k, i) => { pop('m7_i' + i, t, w(k) - .3, .3, 30); pop('m7_l' + i, t, w(k) - .1, .3, 10); }); stp('m7_u', t, w('unused'), -8); pop('m7_k', t, w('another') - .2, .3, 10);
    pop('m7_n0', t, w('wallet') - .2, .3, 20); pop('m7_n1', t, w('id') - .2, .3, 20); pop('m7_n2', t, w('name') - .2, .3, 20); sfx('m7_n2', { t: w('name'), fx: 'thump' }); });
// 8 autopsy
scene(CH('m8_c', 90, 130, '// Post-mortem · Dec 1948') + P('m8_p', 90, 200, 760, 380, `<div class="lbl26" style="position:absolute;left:36px;top:24px">AUTOPSY</div>`) + ROW('m8_r0', 'No sign of violence', 130, 270, false, 50) + ROW('m8_r1', 'No natural cause', 130, 390, false, 50) +
  QUOTEP('m8_q', 920, 200, 920, 380, 'DR JOHN DWYER · PATHOLOGIST', 66) + ICO('m8_b', 1240, 620, I.pbottle(200)) + TX('m8_t', 90, 700, 110, 'Some kind of ' + OR('poison?')),
  (t, w, s) => { pop('m8_c', t, s + .02); pop('m8_p', t, s + .1, .35, 30); tk('m8_r0', t, w('violence')); tk('m8_r1', t, w('sudden')); pop('m8_q', t, w('pathologist') - .4, .35, 30); ty('m8_qt', t, w('could') - .1, w('natural') + .3, '"Could not have been natural."');
    glt('m8_t', t, w('poison') - .5); pop('m8_b', t, w('poison') - .3, .35, 40); });
// 9 the analyst finds nothing
scene(CH('m9_c', 90, 130, '// Government analyst') + [...Array(8)].map((_, i) => ICO('m9_v' + i, 90 + i * 110, 210, `<svg width="80" height="220" viewBox="0 0 80 220"><rect x="20" y="10" width="40" height="190" rx="20" fill="#132a3b" stroke="#e6f1f6" stroke-width="4"/><rect id="m9_f${i}" x="25" y="${110}" width="30" height="85" rx="14" fill="#7fd6ff" opacity=".7"/></svg>`)).join('') +
  ST('m9_n', 120, 480, 'NOTHING FOUND', 96) + QUOTEP('m9_q', 1000, 180, 840, 600, 'R. J. COWAN · INQUEST, JUNE 1949', 50) + CAP('m9_cap', 1000, 800, 'CORONER\'S FILE 71/1949 · STATE RECORDS SA'),
  (t, w, s) => { pop('m9_c', t, s + .02); for (let i = 0; i < 8; i++) { pop('m9_v' + i, t, s + .2 + i * .35, .3, 30); } sfx('m9_v7', { t: s + .2, fx: 'typing', d: 2.6 }); stp('m9_n', t, w('nothing'), -6); pop('m9_q', t, w('inquest') - .4, .35, 30);
    ty('m9_qt', t, w('quite') - .3, w('found') + .2, '"I feel quite satisfied that if death were caused by any common poison, my examination would have revealed its nature."'); pop('m9_cap', t, w('inquest'), .3, 10); });
// 10 Hicks: digitalis and ouabain
scene(TILE('m10_t', 90, 160, 460, 600, I.person(230), 'Prof. Cedric Stanton Hicks', 'SILHOUETTE') + ICO('m10_h', 690, 210, HEART(300)) + CHIPR('m10_d0', 640, 540, 'Digitalis', '#ff6b3d', 64) + CHIPR('m10_d1', 640, 680, 'Ouabain', '#ff6b3d', 64) +
  P('m10_p', 1180, 200, 650, 480, `<div class="lbl26" style="position:absolute;left:36px;top:24px">IN 1949</div>`) + ROW('m10_r0', 'Stops a heart', 1220, 270, false, 52) + ROW('m10_r1', 'Breaks down fast', 1220, 380, false, 52) + ROW('m10_r2', 'Hard to detect', 1220, 490, false, 52) +
  TX('m10_x', 1180, 760, 84, 'Possibility') + STK('m10_y', 1180, 870, 84, OR('Finding')),
  (t, w, s) => { ON(['m10_h']); pop('m10_t', t, s + .02, .35, 30); pop('m10_h', t, w('rare') - .3, .35, 30); $('m10_h').style.transform += ` scale(${1 + .06 * Math.max(0, Math.sin(t * 7))})`; pop('m10_d0', t, w('digitalis') - .2, .3, 20); pop('m10_d1', t, w('ouabain') - .2, .3, 20);
    pop('m10_p', t, w('stop') - .5, .35, 30); tk('m10_r0', t, w('stop')); tk('m10_r1', t, w('break')); tk('m10_r2', t, w('nothing')); glt('m10_x', t, w('possibility') - .2); glt('m10_y', t, w('finding') - .3); strike('m10_yk', t, w('finding') + .2); });
// 11 fingerprints, false names
scene(TX('m11_a', 90, 120, 104, 'The ' + OR('name')) + ICO('m11_fp', 110, 290, I.fp(300)) + ['AUSTRALIA', 'BRITAIN', 'USA', 'NEW ZEALAND'].map((x, i) => CHIPR('m11_c' + i, 520, 260 + i * 120, x, '#7fd6ff', 50)).join('') + ST('m11_n', 110, 800, 'NO MATCH', 100) +
  P('m11_p', 1150, 200, 680, 640, `<div class="lbl26" style="position:absolute;left:36px;top:24px">"I KNOW HIM"</div>`) + [0, 1, 2].map(i => ICO('m11_m' + i, 1190, 270 + i * 180, I.man(60, '#9dbccd')) + STK('m11_s' + i, 1290, 290 + i * 180, 60, ['Name #1', 'Name #2', 'Name #3'][i])).join('') + ST('m11_w', 1260, 880, 'ALL WRONG', 84),
  (t, w, s) => { glt('m11_a', t, s + .02); pop('m11_fp', t, w('fingerprints') - .3, .35, 30); pop('m11_c0', t, w('australia') - .2, .3, 20); ['m11_c1', 'm11_c2', 'm11_c3'].forEach((k, i) => pop(k, t, w('world') - .3 + i * .25, .3, 20)); stp('m11_n', t, w('match'), -6);
    pop('m11_p', t, w('people') - .4, .35, 30); for (let i = 0; i < 3; i++) { pop('m11_m' + i, t, w('people') + i * .35, .3, 20); pop('m11_s' + i, t, w('people') + i * .35, .3, 20); strike('m11_s' + i + 'k', t, w('wrong') - .6 + i * .2); } stp('m11_w', t, w('wrong') + .2, -6); });
// 12 the suitcase at the railway station
scene(CH('m12_c', 90, 120, '// Dec 10: body embalmed · six weeks pass') + ICO('m12_st', 90, 190, I.station(560)) + ICO('m12_lk', 720, 200, I.locker(280)) + ICO('m12_sc', 1100, 180, I.suitcase(420, 'm12')) + LBL('m12_sl', 1100, 520, 'BROWN SUITCASE · CLOAKROOM', 30) +
  SVG(LINE('m12l', 'M140 760 H1780', '#9dbccd', 6)) + [['NOV 30 · ~11 AM', 'CHECKED IN', 200, '#ff6b3d'], ['DEC 1', 'BODY FOUND', 820, '#e6f1f6'], ['JAN 14, 1949', 'SUITCASE FOUND', 1360, '#7fd6ff']].map(([a, b, x, c], i) =>
    `<div class="abs" id="m12_d${i}" style="left:${x}px;top:720px"><div style="width:80px;height:80px;border-radius:50%;background:${c};border:6px solid #06131f"></div><div class="abs anton" style="left:0;top:100px;font-size:52px;white-space:nowrap;color:${c}">${a}</div><div class="abs mono" style="left:0;top:180px;font-size:28px;letter-spacing:3px;white-space:nowrap;color:#9dbccd">${b}</div></div>`).join(''),
  (t, w, s) => { pop('m12_c', t, s + .02); pop('m12_st', t, w('station') - .4, .35, 30); pop('m12_lk', t, w('cloakroom') - .4, .35, 30); pop('m12_sc', t, w('brown') - .3, .4, 40); pop('m12_sl', t, w('suitcase') - .1, .3, 10); drawP('m12l', t, w('january') - .4, 1);
    pop('m12_d2', t, w('january') - .2, .3, 20); pop('m12_d0', t, w('checked') - .2, .3, 20); pop('m12_d1', t, w('before') - .2, .3, 20); });
// 13 what was inside
scene(TX('m13_a', 90, 110, 96, 'Inside the ' + OR('suitcase')) + [[I.slip(220), 'SLIPPERS', 'slippers', 90, 280], [I.screw(260), 'SCREWDRIVER', 'screwdriver', 400, 300], [KNF(240), 'CUT-DOWN KNIFE', 'knife', 740, 290], [I.scis(150), 'SCISSORS', 'scissors', 1090, 260], [I.brush(240), 'STENCIL BRUSH', 'stencil', 1320, 300]].map(([ic, lb, k, x, y], i) =>
  ICO('m13_i' + i, x, y, ic) + LBL('m13_l' + i, x, 460, lb, 28)).join('') +
  ICO('m13_th', 200, 620, I.thread(260)) + LBL('m13_tl', 160, 850, 'ORANGE THREAD', 32, 'color:#ff6b3d') + ARW('m13ar', 500, 720, 1020, 720, '#ff6b3d') + ICO('m13_tr', 1060, 560, I.trousers(260, 'm13t')) + ST('m13_st', 1360, 820, 'SAME THREAD', 76),
  (t, w, s) => { glt('m13_a', t, s + .02); ['slippers', 'screwdriver', 'knife', 'scissors', 'stencil'].forEach((k, i) => { pop('m13_i' + i, t, w(k) - .3, .3, 30); pop('m13_l' + i, t, w(k) - .1, .3, 10); }); pop('m13_th', t, w('thread') - .3, .35, 30); pop('m13_tl', t, w('orange') - .1, .3, 10);
    draw('m13ar', t, w('same') - .2, .5); pop('m13_tr', t, w('trousers') - .4, .35, 30); stp('m13_st', t, w('mend') - .1, -6); });
// 14 T. Keane
scene(ICO('m14_tie', 110, 260, I.tie(260, 'm14tie')) + `<div class="abs paper" id="m14_tg" style="left:300px;top:420px;padding:20px 36px;font-size:60px;font-weight:bold">T. KEANE</div>` + CHIPR('m14_k1', 760, 280, 'Keane', '#e6f1f6', 70) + CHIPR('m14_k2', 760, 420, 'Kean', '#e6f1f6', 70) +
  TX('m14_a', 90, 110, 96, 'A ' + OR('name') + ', at last?') + SEARCH('m14_s', 1080, 240, 760) + P('m14_p', 1080, 400, 760, 360, `<div class="lbl26" style="position:absolute;left:36px;top:24px">MISSING PERSONS</div><div class="abs anton" id="m14_n" style="left:36px;top:80px;font-size:170px;color:#ff3b47">0</div><div class="abs mono" style="left:36px;top:280px;font-size:30px;letter-spacing:4px;color:#9dbccd">MATCHES FOUND</div>`) +
  ST('m14_nf', 1100, 830, 'NEVER FOUND', 90),
  (t, w, s) => { glt('m14_a', t, s + .02); pop('m14_tie', t, w('most') - .2, .35, 30); stamp($('m14_tg'), t, w('keane') - .1, -6); sfx('m14_tg', { t: w('keane'), fx: 'thump' }); pop('m14_k1', t, w('keane', 1) - .2, .3, 20); pop('m14_k2', t, w('kean', 2) - .2, .3, 20);
    pop('m14_s', t, w('search') - .4, .3, 20); ty('m14_st', t, w('search') - .1, w('search') + .9, 'T. Keane, missing'); stp('m14_nf', t, w('never'), -6); pop('m14_p', t, w('across') - .4, .35, 30); });
// 15 the fob pocket
scene(ICO('m15_tr', 140, 150, I.trousers(700, 'm15t')) + `<svg class="abs" id="m15_ring" style="left:440px;top:140px" width="300" height="300"><circle cx="150" cy="150" r="120" fill="none" stroke="#ff6b3d" stroke-width="10"/></svg>` + ICO('m15_r', 520, 300, I.roll(220)) +
  TX('m15_a', 1000, 130, 96, 'The strangest') + TX('m15_b', 1000, 240, 96, OR('clue of all')) + LBL('m15_l', 1000, 380, 'FOB POCKET · SEWN INSIDE THE WAISTBAND', 30) + ICO('m15_s', 920, 520, I.scrap(900, 'm15s')),
  (t, w, s) => { pop('m15_tr', t, s + .02, .35, 30); glt('m15_a', t, s + .1); glt('m15_b', t, w('clue') - .3); stamp($('m15_ring'), t, w('fob') - .1, 0); sfx('m15_ring', { t: w('fob'), fx: 'thump', g: .6 }); pop('m15_l', t, w('waistband') - .3, .3, 10);
    const k = eo(p(t, w('rolled') - .2, .6)); $('m15_r').style.opacity = k; $('m15_r').style.transform = `translate(${k * 160}px,${k * 160}px) scale(${.6 + .4 * k})`; const u = eo(p(t, w('tamam') - .5, .45)); $('m15_s').style.opacity = u; $('m15_s').style.transform = `scaleX(${.05 + .95 * u})`; sfx('m15_s', { t: w('tamam') - .5, fx: 'whoosh' }); });
// 16 the Rubaiyat
scene(ICO('m16_b', 110, 160, I.rubai(380)) + TX('m16_a', 580, 130, 92, 'Rubaiyat of') + TX('m16_b2', 580, 230, 92, OR('Omar Khayyam')) + CHIPR('m16_c0', 580, 370, 'Persian poems', '#e6f1f6', 50) + CHIPR('m16_c1', 580, 480, "Edward FitzGerald's version", '#7fd6ff', 50) +
  ICO('m16_p', 1300, 140, I.lastpage(460, false, 'm16p')) + LBL('m16_pl', 1300, 710, 'THE VERY LAST PAGE', 32, 'color:#ff6b3d') + `<svg class="abs" id="m16_ring" style="left:1300px;top:440px" width="460" height="200"><ellipse cx="230" cy="100" rx="210" ry="70" fill="none" stroke="#ff3b47" stroke-width="10"/></svg>` + ST('m16_st', 160, 800, 'TORN OUT OF THIS BOOK', 76),
  (t, w, s) => { pop('m16_b', t, w('famous') - .3, .4, 40); glt('m16_a', t, w('rubaiyat') - .3); glt('m16_b2', t, w('omar') - .3); pop('m16_c0', t, w('persian') - .2, .3, 20); pop('m16_c1', t, w('fitzgerald') - .2, .3, 20); pop('m16_p', t, w('printed') - .4, .35, 30); pop('m16_pl', t, w('last') - .2, .3, 10);
    stamp($('m16_ring'), t, w('page') - .1, 0); sfx('m16_ring', { t: w('page'), fx: 'thump', g: .5 }); stp('m16_st', t, w('torn'), -5); });
// 17 the book turns up
scene(P('m17_n', 90, 150, 760, 520, `<div class="lbl26" style="position:absolute;left:36px;top:24px;color:#8a7f6e">POLICE APPEAL · RECONSTRUCTION</div><div class="abs anton" style="left:36px;top:80px;font-size:84px;color:#1d1a16;line-height:1.05">WANTED:<br>A BOOK OF POEMS</div><div class="abs mono" style="left:36px;top:300px;font-size:32px;color:#1d1a16;line-height:1.4">Rubaiyat · last words<br>torn away</div>`, 'background:#e8e1cf') +
  CH('m17_c', 960, 150, '// July 1949') + TILE('m17_t', 960, 220, 380, 460, I.person(180), 'A local man', 'NAME WITHHELD') + ICO('m17_car', 1400, 300, I.car(420)) + LBL('m17_cl', 1400, 560, 'FOUND IN HIS CAR', 34, 'color:#ff6b3d') + CHIPR('m17_k', 960, 760, 'Parked near the beach · late Nov 1948', '#e6f1f6', 50),
  (t, w, s) => { pop('m17_n', t, s + .02, .35, 30); pop('m17_c', t, w('july') - .2); pop('m17_t', t, w('man') - .3, .35, 30); pop('m17_car', t, w('car') - .3, .35, 40); pop('m17_cl', t, w('car'), .3, 10); pop('m17_k', t, w('parked') - .2, .3, 20); });
// 18 the matching book, two more clues
scene(ICO('m18_p', 110, 130, I.lastpage(560, true, 'm18p')) + ICO('m18_s', 150, 560, I.scrap(500, 'm18s')) + ST('m18_m', 220, 860, 'MATCH', 96) + CH('m18_c', 820, 140, '// 1941 edition · printed in New Zealand') +
  TX('m18_a', 820, 230, 104, 'Two more ' + OR('clues')) + P('m18_c0', 820, 400, 480, 380, `<div class="lbl26" style="position:absolute;left:36px;top:24px">1 · A PHONE NUMBER</div><div style="position:absolute;left:120px;top:90px">${I.rotary(240, 'm18r')}</div>`) +
  P('m18_c1', 1340, 400, 500, 380, `<div class="lbl26" style="position:absolute;left:36px;top:24px">2 · FIVE LINES</div>${[0, 1, 2, 3, 4].map(i => `<div class="abs mono" style="left:36px;top:${90 + i * 52}px;font-size:36px;letter-spacing:8px;color:#9dbccd">${'■'.repeat(5 + (i * 3) % 7)}</div>`).join('')}`) + CAP('m18_cap', 820, 820, 'WRITTEN FAINTLY IN PENCIL'),
  (t, w, s) => { pop('m18_p', t, s + .02, .35, 30); pop('m18_c', t, w('edition') - .3); const k = eo(p(t, w('matches') - .5, .6)); $('m18_s').style.opacity = p(t, w('torn') - .3, .3); $('m18_s').style.transform = `translate(${-30 * (1 - k)}px,${-215 * k}px) scale(${1 - .05 * k})`; stp('m18_m', t, w('scrap') - .1, -6);
    glt('m18_a', t, w('clues') - .3); pop('m18_c0', t, w('phone') - .3, .35, 30); pop('m18_c1', t, w('lines') - .3, .35, 30); pop('m18_cap', t, w('pencil') - .2, .3, 10); });
// 19 the code
scene(ICO('m19_cd', 90, 170, I.code(980, 'm19')) + TX('m19_a', 1130, 150, 110, 'A ' + OR('code') + '?') + P('m19_p0', 1130, 330, 700, 220, `<div class="lbl26" style="position:absolute;left:36px;top:24px">1978 · DEFENCE CRYPTOGRAPHERS</div><div class="abs anton" style="left:36px;top:80px;font-size:66px">Too few letters</div>`) +
  P('m19_p1', 1130, 590, 700, 220, `<div class="lbl26" style="position:absolute;left:36px;top:24px">2014 · ONE RESEARCHER</div><div class="abs anton" style="left:36px;top:80px;font-size:66px;color:#ff6b3d">Shorthand?</div>`) + ST('m19_st', 300, 820, 'MAY NEVER BE DECODED', 72),
  (t, w, s) => { pop('m19_cd', t, s + .02, .35, 30); for (let k = 0; k < 5; k++) $('m19l' + k).style.opacity = p(t, s + .1 + k * .25, .3) * .85; $('m19x').style.opacity = p(t, w('crossed') - .1, .2); sfx('m19x', { t: w('crossed'), fx: 'thump', g: .4 }); glt('m19_a', t, w('code') - .3);
    pop('m19_p0', t, w('in 1978') - .4, .35, 30); pop('m19_p1', t, w('in 2014') - .4, .35, 30); stp('m19_st', t, w('never') - .1, -4); });
// 20 the phone number leads to Jestyn
scene(AMAP('m20', DOT('m20g', AP.glenelg, '#7fd6ff', 16) + DOT('m20s', AP.somerton, '#ff6b3d', 16) + `<path id="m20l" d="M${AP.somerton[0]} ${AP.somerton[1]} Q ${AP.somerton[0] + 120} ${AP.somerton[1] - 80} ${AP.glenelg[0] + 10} ${AP.glenelg[1]}" fill="none" stroke="#e6f1f6" stroke-width="6" stroke-dasharray="14 10"/>`) +
  ICO('m20_h', AP.glenelg[0] + 60, AP.glenelg[1] - 230, I.house(220)) + LBL('m20_hl', AP.glenelg[0] + 60, AP.glenelg[1] - 10, 'GLENELG · A SHORT WALK', 30) + ICO('m20_r', 90, 160, I.rotary(260, 'm20r')) +
  TILE('m20_t', 1180, 150, 380, 460, I.person(180), '"Jestyn"', 'A NICKNAME') + ICO('m20_b', 1590, 320, I.bust(250, 'm20b')) + LBL('m20_bl', 1560, 640, 'PLASTER CAST', 30) + CAP('m20_cap', 1180, 700, 'SILHOUETTE · NO REAL PORTRAITS'),
  (t, w, s) => { ON(['m20_r']); pop('m20_r', t, s + .02, .35, 30); $('m20rd').style.transform = `rotate(${Math.sin(t * 2) * 40}deg)`; $('m20rd').style.transformOrigin = '120px 148px'; $('m20l').style.opacity = p(t, w('house') - .2, .4); pop('m20_h', t, w('house') - .3, .35, 30); pop('m20_hl', t, w('walk') - .2, .3, 10);
    pop('m20_t', t, w('woman') - .4, .35, 30); pop('m20_b', t, w('plaster') - .3, .35, 30); pop('m20_bl', t, w('plaster'), .3, 10); pop('m20_cap', t, w('woman'), .3, 10); });
// 21 her reaction
scene(ICO('m21_b', 90, 230, I.bust(420, 'm21b')) + LBL('m21_bl', 110, 740, 'PLASTER CAST · 1949', 30) + CHIPR('m21_d', 640, 160, '"I don\'t know him"', '#e6f1f6', 64) + QUOTEP('m21_q', 640, 320, 1180, 300, 'DET. SGT LIONEL LEANE', 80) + ST('m21_f', 760, 650, 'ABOUT TO FAINT?', 76) +
  ICO('m21_rb', 1400, 650, I.rubai(190)) + ARW('m21ar', 1610, 780, 1720, 780, '#ff6b3d') + TX('m21_ab', 1610, 840, 56, OR('Alf Boxall')) + LBL('m21_al', 1610, 920, 'ARMY OFFICER', 26),
  (t, w, s) => { pop('m21_b', t, s + .02, .35, 30); pop('m21_bl', t, s + .2, .3, 10); pop('m21_d', t, w('know') - .3, .3, 20); pop('m21_q', t, w('detective') - .3, .35, 30); ty('m21_qt', t, w('completely') - .1, w('aback') + .3, '"Completely taken aback"'); stp('m21_f', t, w('faint') - .1, -5);
    pop('m21_rb', t, w('rubaiyat') - .3, .35, 30); draw('m21ar', t, w('army') - .2, .4); glt('m21_ab', t, w('alf') - .2); pop('m21_al', t, w('officer') - .2, .3, 10); });
// 22 Boxall's book is intact
scene(TX('m22_a', 90, 120, 100, 'So it must be ' + OR('him?')) + TILE('m22_t', 90, 280, 420, 520, I.person(200), 'Alf Boxall', 'ALIVE · SYDNEY') + ICO('m22_rb', 600, 300, I.rubai(300)) + ICO('m22_p', 990, 230, I.lastpage(420, false, 'm22p')) +
  LBL('m22_pl', 990, 750, 'LAST PAGE COMPLETE', 30, 'color:#7fd6ff') + `<div class="abs paper" id="m22_v" style="left:1480px;top:300px;width:360px;padding:24px 30px;font-size:30px;line-height:1.4">A verse, written<br>inside, signed<br><b>"Jestyn"</b></div>` + ST('m22_st', 1100, 860, 'DIFFERENT BOOK', 90) + ST('m22_st2', 1480, 620, 'DEAD END', 76),
  (t, w, s) => { glt('m22_a', t, s + .02); pop('m22_t', t, w('track') - .3, .35, 30); pop('m22_rb', t, w('still') - .3, .35, 30); pop('m22_p', t, w('complete') - .4, .35, 30); pop('m22_pl', t, w('complete') - .1, .3, 10); pop('m22_v', t, w('verse') - .3, .35, 20); stp('m22_st', t, w('different'), -5); stp('m22_st2', t, w('dead'), -8); });
// 23 the inquest
scene(CH('m23_c', 90, 130, '// Inquest · June 1949') + ICO('m23_g', 110, 220, I.gavel(300)) + DOC('m23_d', 560, 170, 1260, 560, 'CORONER · THOMAS CLELAND', 'RECONSTRUCTION', [['IDENTITY', 'm23_f0', 6], ['CAUSE', 'm23_f1', 9], ['SELF OR OTHER?', 'm23_f2', 1]]) + ST('m23_st', 700, 800, 'CASE STAYS OPEN', 96),
  (t, w, s) => { pop('m23_c', t, s + .02); pop('m23_g', t, s + .1, .35, 30); pop('m23_d', t, w('even') - .4, .35, 30); ty('m23_f0', t, w('who') - .1, w('who') + .5, 'UNKNOWN'); ty('m23_f1', t, w('poison') - .4, w('poison') + .3, 'PROBABLY POISON'); ty('m23_f2', t, w('whether') - .1, w('gave') + .2, 'CANNOT SAY'); stp('m23_st', t, w('open') - .1, -5); });
// 24 burial
scene(SVG(`<rect y="760" width="1920" height="320" fill="#1d2a1f"/>`) + ICO('m24_g', 160, 420, I.grave(330)) + CH('m24_c', 90, 130, "// West Terrace Cemetery, Adelaide") + TX('m24_a', 90, 190, 110, 'No ' + OR('name')) +
  CHIPR('m24_c0', 700, 420, 'Salvation Army service', '#e6f1f6', 60) + CHIPR('m24_c1', 700, 560, 'Paid for by local bookmakers', '#ff6b3d', 60) + TX('m24_u', 700, 720, 76, 'The unknown man'),
  (t, w, s) => { pop('m24_c', t, s + .02); pop('m24_g', t, s + .15, .4, 40); glt('m24_a', t, w('name') - .3); pop('m24_c0', t, w('salvation') - .2, .3, 20); pop('m24_c1', t, w('bookmakers') - .3, .3, 20); glt('m24_u', t, w('unknown') - .2); });
// 25 theories
scene(TX('m25_a', 90, 110, 100, 'The ' + OR('theories')) + [[I.radar(220, 'm25r'), 'Cold War spy'], [HEART(220, '#c23b3b'), 'Heartbroken lover'], [I.ship(260), 'A sailor'], [I.qmark(200), 'His own choice']].map(([ic, lb], i) =>
  TILE('m25_t' + i, 90 + i * 450, 260, 420, 460, ic, lb)).join('') + ST('m25_st', 560, 800, 'NONE EVER PROVEN', 96),
  (t, w, s) => { glt('m25_a', t, s + .02); ['spy', 'lover', 'sailor', 'chose'].forEach((k, i) => pop('m25_t' + i, t, w(k) - .3, .35, 30)); stp('m25_st', t, w('proven'), -5); });
// 26 Derek Abbott
scene(CH('m26_c', 90, 130, '// 2009 · University of Adelaide') + TILE('m26_t', 90, 200, 460, 600, I.person(220), 'Prof. Derek Abbott', 'SILHOUETTE') + ICO('m26_d', 700, 230, I.dna(260)) + TX('m26_a', 1000, 230, 110, 'The answer:') + TX('m26_b', 1000, 350, 110, OR('DNA')) +
  ICO('m26_e', 1000, 540, I.pbottle(150)) + LBL('m26_el', 1180, 600, 'BODY EMBALMED', 34, 'color:#ff3b47') + STK('m26_s', 1000, 800, 72, 'DNA easy to recover'),
  (t, w, s) => { ON(['m26_d']); pop('m26_c', t, s + .02); pop('m26_t', t, w('derek') - .3, .35, 30); pop('m26_d', t, w('dna') - .4, .35, 30); $('m26_d').style.transform += ` rotate(${Math.sin(t) * 6}deg)`; glt('m26_a', t, w('answer') - .3); glt('m26_b', t, w('dna') - .1);
    pop('m26_e', t, w('embalmed') - .4, .35, 30); pop('m26_el', t, w('embalmed') - .2, .3, 10); pop('m26_s', t, w('embalming') - .2, .3, 20); strike('m26_sk', t, w('hard') - .1); });
// 27 the hair in the plaster cast
scene(ICO('m27_b', 120, 200, I.bust(600, 'm27b')) + LBL('m27_bl', 150, 920, 'PLASTER CAST · 1949', 32) + P('m27_p', 1050, 160, 780, 460, `<div class="lbl26" style="position:absolute;left:36px;top:24px;color:#ff6b3d">MAGNIFIED · RECONSTRUCTION</div><div style="position:absolute;left:120px;top:100px">${I.hair(540)}</div>`) +
  TX('m27_a', 1050, 680, 88, 'His own ' + OR('hair')) + PL('m27_n', 1050, 800, 560, 220, 'YEARS IN THE PLASTER', '0', '#ff6b3d', 110),
  (t, w, s) => { pop('m27_b', t, s + .02, .4, 30); pop('m27_bl', t, w('cast') - .2, .3, 10); $('m27bh').setAttribute('opacity', p(t, w('strands') - .2, .3)); sfx('m27bh', { t: w('strands'), fx: 'thump', g: .5 }); pop('m27_p', t, w('hair') - .5, .35, 30); glt('m27_a', t, w('hair') - .2);
    pop('m27_n', t, w('seventy') - .4, .35, 30); cnt('m27_nn', t, w('seventy') - .2, .8, 0, 70, fn); });
// 28 exhumation; Fitzpatrick
scene(CH('m28_c', 90, 130, '// May 19, 2021') + ICO('m28_g', 110, 220, I.grave(300)) + ICO('m28_sp', 440, 260, I.spade(140)) + CHIPR('m28_k', 90, 620, 'Police: their own tests', '#7fd6ff', 52) +
  TX('m28_a', 760, 200, 96, 'The hair got') + TX('m28_b', 760, 310, 96, OR('there first')) + TILE('m28_t', 1360, 160, 460, 560, I.person(200), 'Colleen Fitzpatrick', 'FORENSIC GENEALOGIST · USA') + ICO('m28_h', 780, 500, I.hair(420)),
  (t, w, s) => { pop('m28_c', t, s + .02); pop('m28_g', t, s + .1, .35, 30); pop('m28_sp', t, w('exhume') - .3, .35, 30); osc('m28_sp', t, w('exhume'), 14, 2.2); pop('m28_k', t, w('tests') - .3, .3, 20); glt('m28_a', t, w('hair') - .3); glt('m28_b', t, w('first') - .3);
    pop('m28_h', t, w('first') - .1, .35, 30); pop('m28_t', t, w('colleen') - .3, .35, 30); });
// 29 the family tree
scene(TX('m29_a', 90, 110, 96, 'A family ' + OR('tree')) + ICO('m29_tr', 90, 260, I.tree(1100, 'm29')) + CHIPR('m29_c', 1260, 220, 'Distant cousin', '#7fd6ff', 56) + BIGN('m29_n', 1260, 360, 'PEOPLE IN THE TREE', '#ff6b3d', 130, 580) +
  P('m29_p', 1260, 640, 580, 280, `<div class="lbl26" style="position:absolute;left:36px;top:24px">SEARCH FOR</div><div class="abs anton" style="left:36px;top:80px;font-size:60px;line-height:1.05">One man with<br><span style="color:#ff6b3d">no record of death</span></div>`),
  (t, w, s) => { glt('m29_a', t, s + .02); pop('m29_tr', t, s + .1, .3, 10); for (let k = 0; k < 31; k++) { const a = w('cousin') - .3 + k * .1; const e = $('m29e' + k); if (e) e.style.opacity = p(t, a, .2); $('m29n' + k).style.opacity = p(t, a, .2); } pop('m29_c', t, w('cousin') - .2, .3, 20);
    pop('m29_n', t, w('four') - .4, .35, 30); cnt('m29_nn', t, w('four') - .2, 1.2, 0, 4000, v => '~' + num(v)); pop('m29_p', t, w('search') - .4, .35, 30); const tg = $('m29n24'); tg.setAttribute('fill', t > w('death') ? '#ff6b3d' : '#132a3b'); tg.setAttribute('r', t > w('death') ? 22 + 4 * Math.sin(t * 6) : 14); });
// 30 Carl "Charles" Webb
scene(CH('m30_c', 90, 120, '// July 2022 · announced by Abbott & Fitzpatrick') + DOC('m30_d', 90, 190, 1050, 700, 'FILE · CARL "CHARLES" WEBB', 'RECONSTRUCTION', [['BORN', 'm30_f0', 8], ['JOB', 'm30_f1', 9], ['LIKED', 'm30_f2', 7], ['LAST RECORD', 'm30_f3', 1]]) +
  ICO('m30_bk', 1260, 200, I.book(220, 'POEMS', '', '#2f4a6d')) + ICO('m30_hs', 1540, 230, SHOE(200)) + ST('m30_st', 1160, 760, 'RECORDS GO SILENT', 80),
  (t, w, s) => { pop('m30_c', t, s + .02); pop('m30_d', t, w('name') - .3, .35, 30); ty('m30_f0', t, w('born') - .1, w('in 1905') + .1, '1905 · MELBOURNE'); ty('m30_f1', t, w('electrical') - .2, w('instrument') + .3, 'ENGINEER'); ty('m30_f2', t, w('poetry') - .3, w('horses') + .2, 'POETRY · HORSES');
    ty('m30_f3', t, w('in 1947') - .2, w('wife') + .1, '1947: LEFT WIFE'); pop('m30_bk', t, w('poetry') - .3, .35, 30); pop('m30_hs', t, w('horses') - .3, .35, 30); stp('m30_st', t, w('silent'), -5); });
// 31 the T. Keane twist
scene(TX('m31_a', 90, 110, 96, 'The name in the ' + OR('suitcase')) + `<div class="abs paper" id="m31_tg" style="left:90px;top:270px;padding:20px 36px;font-size:64px;font-weight:bold">T. KEANE</div>` +
  TILE('m31_w', 700, 260, 360, 420, I.person(170), "Webb's sister") + SVG(LINE('m31l', 'M1060 470 H1240', '#ff6b3d', 8)) + LBL('m31_ml', 1080, 410, 'MARRIED', 28, 'color:#ff6b3d') + TILE('m31_k', 1240, 260, 420, 420, I.person(170), 'Thomas Keane') +
  TX('m31_b', 700, 760, 104, OR('Brother-in-law')) + CAP('m31_cap', 700, 900, 'RESEARCHERS: "VERY LIKELY" THE SOURCE OF THE NAME'),
  (t, w, s) => { glt('m31_a', t, s + .02); pop('m31_tg', t, s + .2, .3, 20); pop('m31_w', t, w('sister') - .3, .35, 30); drawP('m31l', t, w('married') - .2, .5); pop('m31_ml', t, w('married'), .3, 10); pop('m31_k', t, w('thomas') - .3, .35, 30);
    glt('m31_b', t, w('brother') - .3); pop('m31_cap', t, w('likely') - .2, .3, 10); });
// 32 what is still unknown
scene(TX('m32_a', 90, 110, 96, 'A name isn\'t an ' + OR('ending')) + P('m32_p', 90, 260, 860, 300, `<div class="lbl26" style="position:absolute;left:36px;top:24px">IDENTITY · CARL WEBB?</div><div class="abs anton" style="left:36px;top:80px;font-size:64px">Police confirmation:</div>`) + ST('m32_st', 160, 440, 'NOT OFFICIAL', 76) +
  ['Why Adelaide?', 'How did he die?', 'What did Jestyn know?'].map((x, i) => ROW('m32_r' + i, x, 1050, 280 + i * 140, true, 64)).join('') + CAP('m32_cap', 90, 600, 'AS OF LATE 2026'),
  (t, w, s) => { glt('m32_a', t, s + .02); pop('m32_p', t, w('police') - .4, .35, 30); stp('m32_st', t, w('confirmed') - .1, -5); pop('m32_cap', t, w('2026') - .2, .3, 10); tk('m32_r0', t, w('adelaide'), true); tk('m32_r1', t, w('died'), true); tk('m32_r2', t, w('jestyn'), true); });
// 33 twist
scene(ICO('m33_s', 90, 150, I.scrap(760, 'm33s')) + ICO('m33_b', 1360, 140, I.bust(420, 'm33b')) + STK('m33_c', 120, 520, 70, 'The code') + STK('m33_k', 520, 520, 70, 'The book') + TX('m33_h', 120, 650, 76, 'A few ' + OR('hairs')) +
  TX('m33_a', 120, 790, 110, 'He has a name now.') + TX('m33_b2', 120, 920, 110, OR("It isn't finished.")),
  (t, w, s) => { ON(['m33_s']); $('m33_s').style.transform = `scale(${1 + .02 * Math.sin(t)})`; pop('m33_c', t, w('code') - .3, .3, 20); strike('m33_ck', t, w('code') + .2); pop('m33_k', t, w('poems') - .4, .3, 20); strike('m33_kk', t, w('poems')); glt('m33_h', t, w('hairs') - .3);
    pop('m33_b', t, w('plaster') - .4, .35, 30); $('m33bh').setAttribute('opacity', p(t, w('hairs'), .3)); glt('m33_a', t, w('name') - .4); glt('m33_b2', t, w('still') - .3); sfx('m33_b2', { t: w('still'), fx: 'thump' }); });
// 34 CTA
scene(TX('m34_a', 90, 120, 100, 'What do ' + OR('you') + ' think?') + [[I.radar(200, 'm34r'), 'Spy'], [HEART(200, '#c23b3b'), 'Lover'], [I.qmark(190), 'Disappeared']].map(([ic, lb], i) => TILE('m34_t' + i, 90 + i * 600, 280, 540, 440, ic, lb)).join('') +
  CHIPR('m34_c', 90, 800, 'Tell me in the comments', '#ff6b3d', 60) + CAP('m34_cap', 90, 930, 'SOURCES IN THE DESCRIPTION'),
  (t, w, s) => { glt('m34_a', t, s + .02); pop('m34_t0', t, w('spy') - .2, .35, 30); pop('m34_t1', t, w('lover') - .2, .35, 30); pop('m34_t2', t, w('disappear') - .2, .35, 30); pop('m34_c', t, w('comments') - .5, .3, 20); pop('m34_cap', t, w('sources') - .2, .3, 10); });
