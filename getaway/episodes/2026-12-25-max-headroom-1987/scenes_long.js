// ===== Chicago TV signal hijacking, 22 Nov 1987 · scenes, one per narration block (all drawn by code; RECONSTRUCTION)
const ON = ids => ids.forEach(i => { $(i).style.opacity = 1; $(i).style.transform = ''; });
const fn = v => Math.round(v) + '';
const SET = (id, a, v) => { const e = $(id); if (e) e.setAttribute(a, v); };
const TVP = (id, x, y, w, ch, pid) => ICO(id, x, y, I.tv(w, PIR(w, pid), ch, pid + 't'));
const TVN = (id, x, y, w, ch, nid) => ICO(id, x, y, I.tv(w, I.noise(w * 500 / 690, w * 472 / 690, nid, 12), ch, nid + 't'));
const TVI = (id, x, y, w, ch, inner, tid) => ICO(id, x, y, I.tv(w, inner, ch, tid));
const BOLT = (id, a, b, col = '#ff6b3d', sw = 10) => LINE(id, `M${a[0]} ${a[1]} Q${(a[0] + b[0]) / 2} ${Math.min(a[1], b[1]) - 120} ${b[0]} ${b[1]}`, col, sw, '');
const wvs = (id, t, a) => { for (let k = 0; k < 4; k++) { const e = $(id + k); if (e) e.style.opacity = t < a ? 0 : (.25 + .75 * ((Math.floor((t - a) * 6) + 4 - k) % 4 === 0 ? 1 : .35)); } };
// 0 cold open: the ridged sheet + mask on screen from frame 0
scene(TVP('h0_tv', 90, 150, 900, '9', 'h0p') + CH('h0_c', 1080, 80, '// Sunday · 22 Nov 1987 · Chicago') + CAP('h0_cap', 96, 960, 'RECONSTRUCTION, DRAWN BY CODE · NOT THE REAL BROADCAST') +
  TILE('h0_t0', 1080, 150, 360, 300, I.ridges(220, 160, 'h0r2'), 'Ridged metal') + TILE('h0_t1', 1480, 150, 360, 300, `<svg width="200" height="120" viewBox="0 0 200 120"><rect x="10" y="30" width="180" height="60" rx="26" fill="#0b0f13" stroke="#e6f1f6" stroke-width="5"/></svg>`, 'Sunglasses') +
  PL('h0_n', 1080, 500, 760, 230, 'ON AIR, SECONDS (APPROX.)', '0', '#ff6b3d', 130) + ST('h0_st', 1120, 800, 'NEVER IDENTIFIED', 74),
  (t, w, s) => { ON(['h0_tv', 'h0_cap']); pirT('h0p', t); $('h0_tv').style.transform = `scale(${1 + .03 * Math.min(1, t / 8)})`; rgb('h0_tv', (Math.floor(t * 3) % 7 === 0) ? 6 : 0); pop('h0_c', t, .1);
    pop('h0_t0', t, w('ridged') - .2, .3, 20); ridge('h0r2', t); pop('h0_t1', t, w('sunglasses') - .3, .3, 20); pop('h0_n', t, w('half') - .3, .35, 30); cnt('h0_nn', t, w('half'), 1, 0, 30, fn); stp('h0_st', t, w('nobody') - .1, -5); });
// 1 the night: two stations, two hijackings, two hours
scene(ICO('h1_c', 90, 300, I.cal(300, 'NOV', '22')) + TX('h1_y', 440, 330, 150, OR('1987')) + CH('h1_h', 96, 150, '// Sunday night') + TVP('h1_a', 90, 650, 340, '9', 'h1p') + TVP('h1_b', 470, 650, 340, '11', 'h1q') +
  PL('h1_n', 1000, 160, 430, 230, 'HIJACKINGS', '0', '#ff6b3d', 130) + PL('h1_m', 1470, 160, 430, 230, 'HOURS APART', '0', '#e6f1f6', 130) + ROW('h1_r0', 'FCC investigated', 1000, 470, false, 56) + ROW('h1_r1', 'FBI studied the tape', 1000, 590, false, 56) + ROW('h1_r2', 'Pirate identified', 1000, 710, true, 56) +
  TX('h1_q', 1000, 860, 60, 'How do you ' + OR('steal a TV channel?')),
  (t, w, s) => { pop('h1_h', t, s + .02); pop('h1_c', t, w('november') - .3, .35, 30); glt('h1_y', t, w('nineteen') - .2); pop('h1_a', t, w('two') - .3, .35, 30); pop('h1_b', t, w('two', 1) - .3, .35, 30); pirT('h1p', t); pirT('h1q', t + .7);
    pop('h1_n', t, w('hijackings') - .4, .35, 30); cnt('h1_nn', t, w('hijackings') - .3, .4, 0, 2, fn); pop('h1_m', t, w('hours') - .4, .35, 30); cnt('h1_mn', t, w('hours') - .3, .4, 0, 2, fn);
    tk('h1_r0', t, w('fcc')); tk('h1_r1', t, w('fbi')); tk('h1_r2', t, w('never'), true); glt('h1_q', t, w('steal') - .3); });
// 2 chapters
scene(TX('h2_a', 90, 120, 100, 'The ' + OR('file')) + ['The first break-in', 'The second one, with sound', 'How the signal was stolen', 'The investigation', 'The theories', 'Why it can never go to court'].map((x, i) => ROW('h2_r' + i, x, 90, 270 + i * 112, i === 5, 56)).join('') +
  ICO('h2_f', 1300, 230, I.folder(420)) + ICO('h2_v', 1370, 640, I.vhs(380, 'NOV 22 1987')),
  (t, w, s) => { glt('h2_a', t, s + .02); pop('h2_f', t, w('file') - .3, .35, 30); tk('h2_r0', t, w('first')); tk('h2_r1', t, w('second')); tk('h2_r2', t, w('signal')); tk('h2_r3', t, w('investigation')); tk('h2_r4', t, w('theories')); tk('h2_r5', t, w('court'), true); pop('h2_v', t, w('investigation') - .3, .35, 30); });
// 3 9:14 pm, WGN channel 9, sports, black
scene(CLK('h3_k', 90, 130) + CH('h3_c', 96, 250, '// Channel 9 · the nine o\'clock news') + TVI('h3_tv', 90, 330, 760, '9', `<div style="width:100%;height:100%;background:#0d2233;display:flex;align-items:center;justify-content:center">${I.desk(480)}</div><div id="h3bk" style="position:absolute;left:0;top:0;width:100%;height:100%;background:#000;opacity:0"></div>`, 'h3t') +
  TILE('h3_t0', 1000, 330, 400, 330, I.ball(200), 'Bears highlights') + TILE('h3_t1', 1440, 330, 400, 330, I.person(150), 'Dan Roan', 'SPORTS ANCHOR') + ST('h3_st', 1080, 760, 'SCREEN: BLACK', 86),
  (t, w, s) => { pop('h3_k', t, s + .02); $('h3_kt').textContent = '9:14 PM'; pop('h3_c', t, w('wgn') - .3); pop('h3_tv', t, s + .1, .35, 30); pop('h3_t0', t, w('bears') - .4, .35, 30); pop('h3_t1', t, w('dan') - .3, .35, 30);
    $('h3bk').style.opacity = t > w('black') - .1 ? 1 : 0; stp('h3_st', t, w('black'), -5); sfx('h3_tv', { t: w('black') - .1, fx: 'glitch' }); });
// 4 the masked figure (generic drawing; not the character)
scene(TVP('h4_tv', 90, 140, 860, '9', 'h4p') + TX('h4_a', 1040, 150, 92, 'A ' + OR('masked') + ' figure') + CHIPR('h4_k', 1040, 290, 'Dressed as a famous 80s TV host', '#7fd6ff', 46) + CAP('h4_cap', 1040, 380, 'GENERIC DRAWING · NOT THE CHARACTER') +
  ROW('h4_r0', 'Sways and nods', 1040, 480, false, 56) + ROW('h4_r1', 'Rotating metal backdrop', 1040, 600, false, 56) + ROW('h4_r2', 'Speech', 1040, 720, true, 56) + ICO('h4_w', 1500, 690, I.waves(300, 'h4w')),
  (t, w, s) => { ON(['h4_tv']); pirT('h4p', t, t < s + .4 ? 1 : 0); rgb('h4_tv', t < s + .5 ? 8 : 0); glt('h4_a', t, w('figure') - .3); pop('h4_k', t, w('dressed') - .3, .3, 20); pop('h4_cap', t, w('computer'), .3, 0);
    tk('h4_r0', t, w('sways')); tk('h4_r1', t, w('rotating')); tk('h4_r2', t, w('speech'), true); pop('h4_w', t, w('droning') - .3, .3, 20); wvs('h4w', t, w('buzz') - .3); sfx('h4_w', { t: w('buzz') - .2, fx: 'rattle', d: 1 }); });
// 5 engineers switch the STL frequency
scene(ICO('h5_cn', 90, 280, I.console(820, 'h5c')) + CH('h5_h', 96, 150, '// WGN engineering') + TX('h5_a', 1000, 150, 86, 'Switch the ' + OR('frequency')) +
  P('h5_f', 1000, 300, 820, 220, `<div class="lbl26" style="position:absolute;left:36px;top:24px">STUDIO → TRANSMITTER LINK</div><div class="abs anton" id="h5_fa" style="left:36px;top:70px;font-size:110px;color:#9dbccd">CH A</div><div class="abs anton" id="h5_fb" style="left:330px;top:70px;font-size:110px;color:#ff6b3d">→ CH B</div>`) +
  ST('h5_st', 1050, 570, 'LOCK LOST', 90) + PL('h5_n', 1000, 760, 820, 230, 'INTRUSION (ACCOUNTS VARY)', '17–30 s', '#e6f1f6', 120),
  (t, w, s) => { pop('h5_h', t, s + .02); pop('h5_cn', t, w('engineers') - .4, .35, 30); SET('h5cl', 'opacity', Math.floor(t * 3) % 2 ? 1 : .25); glt('h5_a', t, w('switches') - .3); pop('h5_f', t, w('frequency') - .4, .35, 30); $('h5_fb').style.opacity = t > w('transmitter') ? 1 : 0; sfx('h5_fb', { t: w('transmitter'), fx: 'tick' });
    stp('h5_st', t, w('lock') - .1, -6); pop('h5_n', t, w('lasts') - .3, .35, 30); });
// 6 Dan Roan's line
scene(TVI('h6_tv', 90, 200, 720, '9', `<div style="width:100%;height:100%;background:#0d2233;display:flex;align-items:center;justify-content:center">${I.desk(440)}</div>`, 'h6t') + QUOTEP('h6_q', 880, 170, 960, 420, 'DAN ROAN · WGN SPORTS · ON AIR', 62) +
  CHIPR('h6_k', 880, 660, '"The computer took off and went wild"', '#7fd6ff', 46) + CAP('h6_cap', 880, 760, 'AS REPORTED · WORDING VARIES SLIGHTLY BY SOURCE') + ICO('h6_b', 1500, 800, I.ball(200)),
  (t, w, s) => { pop('h6_tv', t, s + .05, .35, 30); pop('h6_q', t, w('famous') - .4, .35, 30); ty('h6_qt', t, w('well'), w('so') + .6, '“Well, if you\'re wondering what\'s happened, so am I.”'); pop('h6_k', t, w('jokes') - .3, .3, 20); pop('h6_cap', t, w('jokes'), .3, 0); pop('h6_b', t, w('football') - .4, .35, 30); });
// 7 inside job? nobody in the building
scene(ICO('h7_o', 90, 320, I.office(420)) + TX('h7_a', 90, 140, 92, 'An ' + OR('inside job?')) + ['Studio A', 'Control room', 'Edit bay', 'Roof'].map((x, i) => ROW('h7_r' + i, x, 640, 300 + i * 115, true, 56)).join('') +
  ST('h7_st', 1260, 360, 'NOBODY THERE', 84) + TX('h7_b', 960, 800, 84, 'The night is ' + OR('not over.')),
  (t, w, s) => { glt('h7_a', t, w('inside') - .3); pop('h7_o', t, w('building') - .4, .35, 30); ['checking', 'rooms', 'nobody', 'there'].forEach((k, i) => tk('h7_r' + i, t, w('checking') + i * .45, true)); stp('h7_st', t, w('nobody') - .1, -5); glt('h7_b', t, w('night') - .3); });
// 8 11:15 pm, WTTW, the lighthouse story, then the mask with sound
scene(CLK('h8_k', 90, 130) + CH('h8_c', 96, 250, '// Channel 11 · public TV') + TVI('h8_tv', 90, 320, 760, '11', `<div style="width:100%;height:100%;background:#0d2233;display:flex;align-items:center;justify-content:center">${I.lhouse(130)}</div><div id="h8pp" style="position:absolute;left:0;top:0;opacity:0">${PIR(760, 'h8p')}</div>`, 'h8t') +
  TILE('h8_t0', 1000, 320, 400, 330, I.lhouse(110), 'Old sci-fi rerun') + TILE('h8_t1', 1440, 320, 400, 330, I.waves(220, 'h8w'), 'This time: sound') + TX('h8_a', 1000, 740, 80, 'Same mask. ' + OR('Same metal.')),
  (t, w, s) => { pop('h8_k', t, s + .02); $('h8_kt').textContent = '11:15 PM'; pop('h8_c', t, w('wttw') - .3); pop('h8_tv', t, s + .1, .35, 30); pop('h8_t0', t, w('doctor') - .3, .35, 30);
    const j = w('jumps') - .1; $('h8pp').style.opacity = t > j ? 1 : 0; pirT('h8p', t); rgb('h8_tv', t > j && t < j + .5 ? 10 : 0); sfx('h8_tv', { t: j, fx: 'glitch' }); glt('h8_a', t, w('same') - .3); pop('h8_t1', t, w('sound') - .4, .35, 30); wvs('h8w', t, w('sound') - .3); });
// 9 the rant: ~90 seconds, nerds, Clutch Cargo
scene(TVP('h9_tv', 90, 220, 720, '11', 'h9p') + PL('h9_n', 880, 150, 520, 230, 'SECONDS (ABOUT)', '0', '#ff6b3d', 130) + LOG('h9_l', 880, 430, 960, ['> sportscaster: "liberal"', '> the old slogan', '> ...nerds...', '> a cartoon theme'], 'WHAT HE RANTS ABOUT') +
  CAP('h9_cap', 880, 960, 'DISTORTED AUDIO · SUMMARY, NOT A TRANSCRIPT'),
  (t, w, s) => { ON(['h9_tv']); pirT('h9p', t); osc('h9_tv', t, s, 4, 6); pop('h9_n', t, w('ninety') - .4, .35, 30); cnt('h9_nn', t, w('ninety') - .3, .8, 0, 90, fn); pop('h9_l', t, w('nonsense') - .4, .35, 30);
    [w('swirsky'), w('slogan'), w('nerds'), w('hums')].forEach((a, i) => { $('h9_lr' + i).style.opacity = t > a - .2 ? 1 : 0; sfx('h9_lr' + i, { t: a - .2, fx: 'tick' }); }); pop('h9_cap', t, w('clutch'), .3, 0); });
// 10 soda can, glove, the crude ending (not shown), back to the show
scene(TILE('h10_t0', 90, 170, 420, 380, I.can(120), 'A soda can', 'NO BRAND SHOWN') + TILE('h10_t1', 550, 170, 420, 380, I.glove(160), 'A rubber glove') + TILE('h10_t2', 1010, 170, 420, 380, I.swatter(150), 'A flyswatter') +
  CHIPR('h10_k', 90, 610, '"Catch the wave"', '#7fd6ff', 60) + CAP('h10_cap', 90, 720, 'A SODA SLOGAN OF THE TIME') + ST('h10_st', 720, 640, 'NOT SHOWN', 80) + TVI('h10_tv', 1480, 560, 380, '11', `<div style="width:100%;height:100%;background:#0d2233;display:flex;align-items:center;justify-content:center">${I.lhouse(70)}</div>`, 'h10t') + LBL('h10_b', 1480, 920, 'BACK TO THE SHOW', 30, 'color:#ff6b3d'),
  (t, w, s) => { pop('h10_t0', t, w('soda') - .3, .35, 30); pop('h10_k', t, w('catch') - .3, .3, 20); pop('h10_cap', t, w('wave'), .3, 0); pop('h10_t1', t, w('glove') - .3, .35, 30); osc('h10_t1', t, w('waves'), 8, 3, 90); pop('h10_t2', t, w('flyswatter') - .3, .35, 30);
    stp('h10_st', t, w('crude'), -6); pop('h10_tv', t, w('cuts') - .3, .35, 30); rgb('h10_tv', t > w('cuts') - .3 && t < w('cuts') + .2 ? 10 : 0); pop('h10_b', t, w('nothing') - .3, .3, 10); });
// 11 nobody can stop it: Sears Tower, no engineer, master control
scene(ICO('h11_sk', 110, 160, I.sky(840, 'step', 'h11s')) + LBL('h11_l', 70, 1010, 'TALLEST IN AMERICA (1987)', 28, 'color:#7fd6ff') + ICO('h11_cn', 640, 200, I.console(620, 'h11c')) + ST('h11_st', 700, 640, 'NO ENGINEER ON THE TOWER', 66) +
  QUOTEP('h11_q', 1290, 180, 560, 460, 'PAUL RIZZO · AIR DIRECTOR', 52) + TX('h11_a', 640, 820, 84, 'Nobody can ' + OR('stop it.')),
  (t, w, s) => { pop('h11_sk', t, w('sears') - .4, .35, 30); SET('h11sa', 'opacity', Math.floor(t * 2) % 2 ? 1 : .2); pop('h11_l', t, w('tallest') - .2, .3, 10); stp('h11_st', t, w('engineer') - .1, -4); pop('h11_cn', t, w('master') - .4, .35, 30); SET('h11cl', 'opacity', Math.floor(t * 4) % 2 ? 1 : .2);
    pop('h11_q', t, w('rizzo') - .3, .35, 30); ty('h11_qt', t, w('rizzo') + .3, w('stressed') + .5, 'Staff got more and more stressed: they could not do anything.'); glt('h11_a', t, w('nobody') - .3); });
// 12 phones, newspapers, the real question: how
scene(ICO('h12_p0', 90, 300, I.rotary(260, 'h12a')) + ICO('h12_p1', 380, 300, I.rotary(260, 'h12b')) + CHIPR('h12_k', 90, 620, '"I wanted to bust the TV set"', '#7fd6ff', 44) + CAP('h12_cap', 90, 720, 'A VIEWER, AS REPORTED') + ICO('h12_n', 760, 250, I.news(400)) +
  TX('h12_a', 1250, 230, 110, 'Not ' + OR('who.')) + TX('h12_b', 1250, 380, 170, OR('How.')) + STK('h12_c', 1250, 660, 72, 'A computer hack') + ST('h12_st', 1300, 800, 'IT WAS NOT', 86),
  (t, w, s) => { pop('h12_p0', t, w('phones') - .3, .35, 30); shake('h12_p0', t, w('phones'), 1.2, 6); pop('h12_p1', t, w('stations') - .3, .35, 30); shake('h12_p1', t, w('stations'), 1.2, 6); pop('h12_k', t, w('viewer') - .3, .3, 20); pop('h12_cap', t, w('bust'), .3, 0);
    pop('h12_n', t, w('newspapers') - .4, .35, 30); glt('h12_a', t, w('who') - .3); glt('h12_b', t, w('how') - .3); pop('h12_c', t, w('computer') - .3, .3, 20); strike('h12_ck', t, w('not') - .1); stp('h12_st', t, w('not'), -6); });
// 13 how TV worked in 1987: studio → microwave link → tower
scene(SVG(BOLT('h13_ln', [560, 760], [1400, 330])) + ICO('h13_d', 120, 560, I.desk(440)) + LBL('h13_dl', 120, 900, 'STUDIO', 32) + ICO('h13_ds', 420, 450, I.dish(200)) + ICO('h13_sk', 1420, 90, I.sky(880, 'tap', 'h13s')) + ICO('h13_dt', 1250, 230, I.dish(170)) +
  TX('h13_a', 90, 120, 86, 'Studio ' + OR('→ microwave →') + ' tower') + CHIPR('h13_k', 620, 880, 'Studio transmitter link (STL)', '#ff6b3d', 52) + CAP('h13_cap', 620, 990, 'SCHEMATIC, NOT TO SCALE'),
  (t, w, s) => { glt('h13_a', t, w('here') - .3); pop('h13_d', t, w('studio') - .4, .35, 30); pop('h13_dl', t, w('studio'), .3, 10); pop('h13_sk', t, w('skyscraper') - .4, .35, 30); SET('h13sa', 'opacity', Math.floor(t * 2) % 2 ? 1 : .2); pop('h13_ds', t, w('microwave') - .4, .35, 30); pop('h13_dt', t, w('tower') - .3, .35, 30);
    drawP('h13_ln', t, w('carries'), 1.2); sfx('h13_ln', { t: w('carries'), fx: 'whoosh' }); pop('h13_k', t, w('engineers') - .3, .3, 20); pop('h13_cap', t, w('link'), .3, 0); });
// 14 Hancock and Sears; the dish trusts the strongest signal
scene(ICO('h14_a', 90, 220, I.sky(780, 'tap', 'h14a')) + LBL('h14_al', 60, 1010, 'WGN · HANCOCK', 28) + ICO('h14_b', 520, 220, I.sky(780, 'step', 'h14b')) + LBL('h14_bl', 470, 1010, 'WTTW · SEARS', 28) +
  P('h14_p', 1000, 160, 840, 640, `<div class="lbl26" style="position:absolute;left:36px;top:26px;color:#ff6b3d">THE RECEIVER ON THE TOWER</div><div id="h14_r" style="position:absolute;left:40px;top:90px"></div>`) + BAR('h14_b0', 1150, 560, 120, 200, '#7fd6ff') + BAR('h14_b1', 1450, 410, 120, 350, '#ff6b3d') +
  LBL('h14_l0', 1110, 780, 'STATION', 30) + LBL('h14_l1', 1420, 780, 'SECOND', 30, 'color:#ff6b3d') + ST('h14_st', 1180, 860, 'LOCKS ON THE STRONGER', 62),
  (t, w, s) => { pop('h14_a', t, w('hancock') - .4, .35, 30); pop('h14_al', t, w('hancock'), .3, 10); pop('h14_b', t, w('sears') - .4, .35, 30); pop('h14_bl', t, w('sears'), .3, 10); SET('h14aa', 'opacity', Math.floor(t * 2) % 2 ? 1 : .2); SET('h14ba', 'opacity', Math.floor(t * 2 + 1) % 2 ? 1 : .2);
    pop('h14_p', t, w('dish') - .4, .35, 30); grow('h14_b0', t, w('frequency') - .2, .5); pop('h14_l0', t, w('frequency'), .3, 10); grow('h14_b1', t, w('second') - .1, .6); pop('h14_l1', t, w('second') + .3, .3, 10); stp('h14_st', t, w('locks') - .1, -4); });
// 15 capture effect: no password, a dish and a clear view; louder than the station
scene(TX('h15_a', 90, 120, 110, 'The ' + OR('capture effect')) + ROW('h15_r0', 'A password', 90, 300, true, 58) + ROW('h15_r1', 'A computer', 90, 420, true, 58) + ROW('h15_r2', 'A microwave transmitter', 90, 540, false, 58) + ROW('h15_r3', 'A dish', 90, 660, false, 58) + ROW('h15_r4', 'A clear view of the tower', 90, 780, false, 58) +
  ICO('h15_d', 1180, 300, I.dish(300)) + ICO('h15_w', 1460, 330, I.waves(320, 'h15w')) + TX('h15_b', 1100, 760, 92, 'Just ' + OR('be louder.')),
  (t, w, s) => { glt('h15_a', t, w('capture') - .3); tk('h15_r0', t, w('password'), true); tk('h15_r1', t, w('computer'), true); tk('h15_r2', t, w('microwave')); tk('h15_r3', t, w('dish')); tk('h15_r4', t, w('clear')); pop('h15_d', t, w('dish') - .4, .35, 30); pop('h15_w', t, w('louder') - .6, .3, 20); wvs('h15w', t, w('louder') - .5); glt('h15_b', t, w('louder') - .3); });
// 16 serious gear: $10,000 / $25,000
scene(TX('h16_a', 90, 120, 92, 'Not a ' + OR('kitchen radio')) + TILE('h16_t0', 90, 280, 520, 380, I.dish(240), 'Serious equipment') + PL('h16_n', 680, 280, 560, 240, 'GEAR, NEW (MARCUS)', '$0', '#ff6b3d', 130) + PL('h16_m', 1300, 280, 560, 240, 'ANOTHER ESTIMATE', '$0', '#e6f1f6', 130) +
  P('h16_p', 680, 590, 1180, 220, `<div class="lbl26" style="position:absolute;left:36px;top:26px">MICHAEL MARCUS</div><div class="abs anton" style="left:36px;top:80px;font-size:72px">FCC official who led the investigation</div>`) + CAP('h16_cap', 680, 850, 'ESTIMATES REPORTED BY MOTHERBOARD (2013) AND MENTAL FLOSS'),
  (t, w, s) => { glt('h16_a', t, w('kitchen') - .3); pop('h16_t0', t, w('equipment') - .4, .35, 30); pop('h16_p', t, w('marcus') - .4, .35, 30); pop('h16_n', t, w('ten') - .4, .35, 30); cnt('h16_nn', t, w('ten') - .3, .8, 0, 10000, v => '$' + Math.round(v).toLocaleString('en-US'));
    pop('h16_m', t, w('another') - .3, .35, 30); cnt('h16_mn', t, w('twenty') - .3, .8, 0, 25000, v => '$' + Math.round(v).toLocaleString('en-US')); pop('h16_cap', t, w('estimate') + .2, .3, 0); });
// 17 two endings: WGN moves in seconds, WTTW nobody watching
scene(P('h17_l', 90, 160, 840, 640, `<div class="lbl26" style="position:absolute;left:36px;top:26px">WGN · CHANNEL 9</div><div class="abs anton" style="left:36px;top:90px;font-size:88px">Engineer on duty</div>`) + ICO('h17_lc', 200, 370, I.console(460, 'h17c')) + ST('h17_s0', 240, 690, 'SECONDS', 80) +
  P('h17_r', 990, 160, 840, 640, `<div class="lbl26" style="position:absolute;left:36px;top:26px">WTTW · CHANNEL 11</div><div class="abs anton" style="left:36px;top:90px;font-size:88px">Nobody at the tower</div>`) + TVP('h17_tv', 1260, 360, 320, '11', 'h17p') + ST('h17_s1', 1090, 690, 'UNTIL HE STOPPED', 70) +
  TX('h17_a', 90, 880, 72, 'Not a better hack: ' + OR('nobody watching the door.')),
  (t, w, s) => { pop('h17_l', t, w('wgn') - .4, .35, 30); pop('h17_lc', t, w('engineer') - .3, .35, 30); SET('h17cl', 'opacity', Math.floor(t * 3) % 2 ? 1 : .25); stp('h17_s0', t, w('seconds') - .1, -5); pop('h17_r', t, w('wttw') - .4, .35, 30); pop('h17_tv', t, w('nobody') - .3, .35, 30); pirT('h17p', t);
    stp('h17_s1', t, w('stopped') - .1, -4); glt('h17_a', t, w('better') - .3); });
// 18 Captain Midnight, April 1986
scene(ICO('h18_c', 90, 300, I.cal(280, 'APR', '27')) + TX('h18_y', 410, 330, 140, OR('1986')) + CH('h18_h', 96, 150, '// 19 months earlier · Florida') + ICO('h18_s', 420, 560, I.sat(380)) + ICO('h18_d', 140, 640, I.dish(240)) + SVG(BOLT('h18_ln', [330, 700], [560, 600], '#7fd6ff', 8)) +
  TVI('h18_tv', 1000, 160, 820, 'HBO', `<div style="width:100%;height:100%;background:#2b2f8f;display:flex;flex-direction:column;align-items:flex-start;justify-content:center;padding:30px;box-sizing:border-box;font-family:'DejaVu Sans Mono';color:#e6f1f6;font-size:40px;line-height:1.35;white-space:pre-line" id="h18_m"></div>`, 'h18t') + CAP('h18_cap', 1000, 920, 'MESSAGE AS REPORTED · RECONSTRUCTION'),
  (t, w, s) => { pop('h18_h', t, w('nineteen') - .3); pop('h18_c', t, w('april') - .3, .35, 30); glt('h18_y', t, w('april') + .1); pop('h18_s', t, w('satellite') - .3, .35, 30); pop('h18_d', t, w('dealer') - .3, .35, 30); drawP('h18_ln', t, w('jammed'), .8); pop('h18_tv', t, w('hbo') - .3, .35, 30);
    ty('h18_m', t, w('good'), w('way') + .3, 'GOOD EVENING HBO\nFROM CAPTAIN MIDNIGHT\n$12.95/MONTH ?\nNO WAY !'); pop('h18_cap', t, w('way'), .3, 0); });
// 19 that pirate was found: MacDougall, guilty plea, fine, probation, felony law
scene(DOC('h19_d', 90, 160, 860, 560, 'U.S. v. MACDOUGALL', '1986', [['CHARGE', 'h19_f0'], ['PLEA', 'h19_f1'], ['FINE', 'h19_f2'], ['PROBATION', 'h19_f3']]) + ST('h19_st', 470, 610, 'GUILTY PLEA', 70) + CAP('h19_cap', 96, 760, 'RECONSTRUCTION · SOURCE: CONTEMPORARY REPORTS') +
  ICO('h19_g', 1100, 180, I.gavel(300)) + PL('h19_n', 1450, 170, 400, 230, 'FINE', '$0', '#ff6b3d', 110) + CHIPR('h19_k', 1060, 520, 'Congress: satellite hijacking = felony', '#7fd6ff', 46) + TX('h19_a', 1060, 700, 76, 'This ' + OR('could be solved.')),
  (t, w, s) => { pop('h19_d', t, w('found') - .3, .35, 30); ty('h19_f0', t, w('operating') - .2, w('license'), 'Unlicensed uplink'); ty('h19_f1', t, w('pleaded') - .2, w('guilty') + .3, 'Guilty'); ty('h19_f2', t, w('five') - .2, w('fine'), '$5,000'); ty('h19_f3', t, w('year') - .2, w('probation'), '1 year');
    stp('h19_st', t, w('guilty') + .1, -6); pop('h19_cap', t, w('tip'), .3, 0); pop('h19_g', t, w('pleaded') - .4, .35, 30); pop('h19_n', t, w('five') - .4, .35, 30); cnt('h19_nn', t, w('five') - .3, .7, 0, 5000, v => '$' + Math.round(v).toLocaleString('en-US')); pop('h19_k', t, w('congress') - .3, .3, 20); glt('h19_a', t, w('solved') - .4); });
// 20 FCC criminal investigation, FBI prints, penalty, line of sight to two towers
scene(ICO('h20_f', 90, 180, I.folder(340)) + MO('h20_fl', 120, 470, 34, 'CRIMINAL INVESTIGATION') + ICO('h20_v', 90, 560, I.vhs(330, 'PIRATE TAPE')) + ['h20_x0', 'h20_x1', 'h20_x2'].map((id, i) => `<div class="abs" id="${id}" style="left:${470 + i * 70}px;top:${590 + i * 30}px">${I.paper(130, 3)}</div>`).join('') +
  PL('h20_n', 1000, 160, 840, 230, 'MAXIMUM FINE (FCC OFFICIAL)', '$0', '#ff6b3d', 130) + PL('h20_m', 1000, 420, 840, 230, 'PRISON, UP TO', '0 YEAR', '#e6f1f6', 130) + CHIPR('h20_k', 1000, 720, 'Target: line of sight to 2 towers', '#7fd6ff', 44),
  (t, w, s) => { pop('h20_f', t, w('fcc') - .3, .35, 30); pop('h20_fl', t, w('criminal'), .3, 10); pop('h20_v', t, w('videotape') - .4, .35, 30); ['h20_x0', 'h20_x1', 'h20_x2'].forEach((id, i) => pop(id, t, w('prints') - .3 + i * .15, .3, 20));
    pop('h20_n', t, w('penalty') - .3, .35, 30); cnt('h20_nn', t, w('hundred') - .4, .8, 0, 100000, v => '$' + Math.round(v).toLocaleString('en-US')); pop('h20_m', t, w('prison') - .4, .35, 30); $('h20_mn').textContent = t > w('prison') - .2 ? '1 YEAR' : '0 YEARS'; pop('h20_k', t, w('line') - .4, .3, 20); });
// 21 the physical clue: the backdrop, 8 feet, roll-down door, a tip that went nowhere
scene(ICO('h21_r', 90, 170, I.ridges(820, 600, 'h21r')) + MO('h21_m', 110, 800, 30, '← ABOUT 8 FT WIDE (MARCUS) →', 'color:#ff6b3d') + TX('h21_a', 1000, 140, 92, 'The best ' + OR('clue')) + TILE('h21_t0', 1000, 290, 400, 360, I.rolldoor(220), 'A warehouse door?') +
  TILE('h21_t1', 1440, 290, 400, 360, I.office(200), 'A tip: a company') + ST('h21_st', 1100, 730, 'WENT NOWHERE', 84),
  (t, w, s) => { pop('h21_r', t, w('backdrop') - .4, .35, 30); ridge('h21r', t, 30); glt('h21_a', t, w('clue') - .3); pop('h21_m', t, w('eight') - .3, .3, 10); pop('h21_t0', t, w('roll') - .3, .35, 30); pop('h21_t1', t, w('tip') - .3, .35, 30); stp('h21_st', t, w('nowhere') - .1, -5); });
// 22 two researchers: tape on cardboard?
scene(TILE('h22_t0', 90, 220, 520, 480, I.ridges(380, 280, 'h22r'), 'What it looks like') + ARW('h22_ar', 640, 460, 790, 460, '#ff6b3d') + TILE('h22_t1', 820, 220, 520, 480, I.tapecard(300), 'Tape on cardboard?') + CH('h22_c', 96, 120, '// Two amateur researchers, frame by frame') +
  CAP('h22_cap', 820, 740, 'THEIR CONCLUSION, NOT PROVEN') + STK('h22_s0', 1400, 280, 70, 'A building') + TX('h22_s1', 1400, 420, 110, OR('A prop.')),
  (t, w, s) => { pop('h22_c', t, w('two') - .3); pop('h22_t0', t, w('tape') - .4, .35, 30); ridge('h22r', t); draw('h22_ar', t, w('different') - .3); pop('h22_t1', t, w('cardboard') - .4, .35, 30); pop('h22_cap', t, w('believe'), .3, 0);
    pop('h22_s0', t, w('building') - .3, .3, 20); strike('h22_s0k', t, w('prop') - .5); glt('h22_s1', t, w('prop') - .3); });
// 23 why the trail went cold
scene(TX('h23_a', 90, 120, 100, 'Why the trail ' + OR('went cold')) + ROW('h23_r0', 'Door-to-door search', 90, 300, true, 58) + ROW('h23_r1', 'Anyone hurt', 90, 420, true, 58) + ROW('h23_r2', 'Property damaged', 90, 540, true, 58) + ROW('h23_r3', 'Staff for a 90-second prank', 90, 660, true, 58) +
  QUOTEP('h23_q', 1100, 300, 740, 320, 'MICHAEL MARCUS · FCC (RETIRED)', 64) + ICO('h23_m', 1300, 680, I.masked(240, 'h23m')),
  (t, w, s) => { glt('h23_a', t, w('cold') - .3); tk('h23_r0', t, w('knocking'), true); tk('h23_r1', t, w('hurt'), true); tk('h23_r2', t, w('damaged'), true); tk('h23_r3', t, w('limited'), true); pop('h23_q', t, w('later') - .3, .35, 30); ty('h23_qt', t, w('one') - .1, w('away') + .4, '“The one that got away.”'); pop('h23_m', t, w('away') - .2, .35, 30); sway('h23m', t); });
// 24 theory 1: inside job; no hard evidence; denial
scene(TX('h24_a', 90, 120, 100, 'Theory 1: ' + OR('an insider')) + TILE('h24_t0', 90, 290, 430, 360, I.office(200), 'Jokes aimed at WGN') + TILE('h24_t1', 560, 290, 430, 360, I.paper(150, 4), 'Layoffs months before') + TILE('h24_t2', 1030, 290, 430, 360, I.person(160), 'The sportscaster', 'DENIED ANY INVOLVEMENT') +
  ST('h24_st', 700, 780, 'NO HARD EVIDENCE', 74) + CAP('h24_cap', 96, 720, 'NOBODY HAS BEEN NAMED OR CHARGED'),
  (t, w, s) => { glt('h24_a', t, w('inside') - .3); pop('h24_t0', t, w('jokes') - .3, .35, 30); pop('h24_t1', t, w('laid') - .3, .35, 30); stp('h24_st', t, w('evidence') - .1, -5); pop('h24_t2', t, w('sportscaster', 1) - .3, .35, 30); pop('h24_cap', t, w('denied'), .3, 0); });
// 25 theory 2: hacker scene, 2010 anonymous claim, no proof, dropped
scene(TX('h25_a', 90, 120, 100, 'Theory 2: ' + OR('the hacker scene')) + ICO('h25_s', 90, 300, I.screen(420)) + P('h25_p', 620, 290, 1220, 380, `<div class="lbl26" style="position:absolute;left:36px;top:26px">ONLINE POST · 2010 · ANONYMOUS</div><div class="abs mono" id="h25_pt" style="left:36px;top:100px;font-size:52px;letter-spacing:2px;line-height:1.4;white-space:pre-line"></div>`) +
  ROW('h25_r0', 'Proof', 620, 720, true, 58) + ROW('h25_r1', 'Theory dropped', 1100, 720, false, 58) + ST('h25_st', 700, 860, 'NEVER PROVEN', 80),
  (t, w, s) => { glt('h25_a', t, w('hacker') - .3); pop('h25_s', t, w('underground') - .4, .35, 30); pop('h25_p', t, w('twenty') - .4, .35, 30); ty('h25_pt', t, w('claimed') - .2, w('only') + .3, '"I know who did it."\nTwo brothers. Initials only.'); tk('h25_r0', t, w('proof'), true); tk('h25_r1', t, w('dropping')); stp('h25_st', t, w('proven') - .1, -5); });
// 26 statute of limitations: 5 years, ran out 1992
scene(ICO('h26_c0', 90, 300, I.cal(300, 'NOV', '1987', '#7fd6ff')) + ARW('h26_ar', 420, 470, 600, 470, '#ff6b3d') + ICO('h26_c1', 620, 300, I.cal(300, 'NOV', '1992')) + PL('h26_n', 1000, 160, 840, 230, 'STATUTE OF LIMITATIONS', '0 YEARS', '#ff6b3d', 130) +
  ICO('h26_g', 1100, 460, I.gavel(260)) + ST('h26_st', 1360, 500, 'EXPIRED', 90) + TX('h26_a', 90, 820, 84, 'Free for ' + OR('more than 30 years.')),
  (t, w, s) => { pop('h26_c0', t, w('court') - .4, .35, 30); pop('h26_n', t, w('statute') - .4, .35, 30); cnt('h26_nn', t, w('five') - .3, .6, 0, 5, v => Math.round(v) + ' YEARS'); draw('h26_ar', t, w('ran') - .3); pop('h26_c1', t, w('ninety') - .4, .35, 30);
    pop('h26_g', t, w('ran') - .2, .35, 30); stp('h26_st', t, w('out') + .1, -6); glt('h26_a', t, w('free') - .3); });
// 27 2009: analog to digital
scene(TVN('h27_tv', 90, 220, 640, '?', 'h27n') + ARW('h27_ar', 760, 500, 930, 500, '#ff6b3d') + ICO('h27_d', 960, 300, I.digi(420)) + ICO('h27_l', 1450, 320, I.lock(220)) + CH('h27_c', 96, 120, '// June 2009 · the digital switch') +
  ROW('h27_r0', 'Encoded signals', 960, 640, false, 56) + ROW('h27_r1', 'Better-protected links', 960, 760, false, 56) + ROW('h27_r2', 'A lone pirate shouting over it', 960, 880, true, 52),
  (t, w, s) => { pop('h27_c', t, w('two') - .3); pop('h27_tv', t, w('analog') - .4, .35, 30); staticT('h27n', t); draw('h27_ar', t, w('digital') - .3); pop('h27_d', t, w('digital') - .2, .35, 30); pop('h27_l', t, w('protected') - .3, .35, 30); tk('h27_r0', t, w('encoded')); tk('h27_r1', t, w('protected')); tk('h27_r2', t, w('shout'), true); });
// 28 what the record says
scene(TX('h28_a', 90, 120, 100, 'What the ' + OR('record') + ' says') + ['2 stations, 1 night', 'A stronger microwave signal', 'Not a computer', 'One station fought back in seconds', 'The other could not', 'Case closed without a name'].map((x, i) => ROW('h28_r' + i, x, 90, 270 + i * 115, i === 2 || i === 4 || i === 5, 56)).join('') +
  TVP('h28_tv', 1200, 300, 640, '11', 'h28p'),
  (t, w, s) => { glt('h28_a', t, w('record') - .3); tk('h28_r0', t, w('two')); tk('h28_r1', t, w('stronger')); tk('h28_r2', t, w('computer'), true); tk('h28_r3', t, w('fought')); tk('h28_r4', t, w('other'), true); tk('h28_r5', t, w('closed'), true); pop('h28_tv', t, w('stations') - .3, .35, 30); pirT('h28p', t); });
// 29 still unknown
scene(TX('h29_a', 90, 120, 100, 'Still ' + OR('unknown')) + [[I.masked(170, 'h29m'), 'Who wore the mask'], [I.swatter(110), 'Who held the swatter'], [I.dish(170), 'Where the transmitter was'], [I.cal(150, 'NOV', '22'), 'Why that night'], [I.screen(190), 'Still out there?']].map(([ic, lb], i) => TILE('h29_t' + i, 90 + (i % 3) * 600, 280 + Math.floor(i / 3) * 380, 560, 340, ic, lb)).join('') +
  ICO('h29_q', 1380, 690, I.qmark(260)),
  (t, w, s) => { glt('h29_a', t, w('unknown') - .3); ['mask', 'flyswatter', 'transmitter', 'night', 'still'].forEach((k, i) => pop('h29_t' + i, t, w(k, k === 'still' ? 1 : 0) - .4, .35, 30)); sway('h29m', t); pop('h29_q', t, w('watching') - .3, .35, 30); });
// 30 the most famous TV hijacking; millions watched; no name
scene(TVP('h30_tv', 90, 200, 820, '9', 'h30p') + TX('h30_a', 1000, 150, 84, 'The most famous') + TX('h30_b', 1000, 250, 84, OR('TV hijacking in America')) + PL('h30_n', 1000, 400, 840, 230, 'VIEWS ONLINE', 'MILLIONS', '#e6f1f6', 120) +
  ROW('h30_r0', 'Every frame analyzed', 1000, 690, false, 56) + ROW('h30_r1', 'A name', 1000, 810, true, 56),
  (t, w, s) => { pop('h30_tv', t, s + .05, .35, 30); pirT('h30p', t); glt('h30_a', t, w('famous') - .3); glt('h30_b', t, w('hijacking') - .3); pop('h30_n', t, w('millions') - .4, .35, 30); tk('h30_r0', t, w('frame')); tk('h30_r1', t, w('name'), true); });
// 31 twist
scene(STK('h31_l0', 90, 150, 72, '"The most famous TV hack"') + CH('h31_c', 96, 270, '// The record') + [[I.dish(200), 'A dish'], [I.masked(170, 'h31m'), 'A mask'], [I.waves(240, 'h31w'), 'A stronger signal']].map(([ic, lb], i) => TILE('h31_t' + i, 90 + i * 600, 340, 560, 400, ic, lb)).join('') +
  TX('h31_a', 90, 800, 96, 'It out-shouted a TV station, ' + OR('then vanished.')),
  (t, w, s) => { pop('h31_l0', t, s + .05, .3, 20); strike('h31_l0k', t, w('hack', 1) - .2); pop('h31_c', t, w('someone') - .3); pop('h31_t0', t, w('dish') - .3, .35, 30); pop('h31_t1', t, w('mask') - .3, .35, 30); sway('h31m', t); pop('h31_t2', t, w('stronger') - .3, .35, 30); wvs('h31w', t, w('stronger') - .2);
    glt('h31_a', t, w('out') - .3); $('h31_a').style.opacity = t > w('disappeared') - .2 ? 1 : $('h31_a').style.opacity; sfx('h31_a', { t: w('disappeared'), fx: 'thump' }); });
// 32 CTA
scene(TX('h32_a', 90, 120, 100, 'Who was ' + OR('behind the mask?')) + [[I.office(220), 'An angry insider'], [I.screen(240), 'A hacker with a grudge'], [I.qmark(190), 'Someone else']].map(([ic, lb], i) => TILE('h32_t' + i, 90 + i * 600, 280, 540, 440, ic, lb)).join('') +
  CHIPR('h32_c', 90, 800, 'Tell me in the comments', '#ff6b3d', 60) + CAP('h32_cap', 90, 930, 'SOURCES IN THE DESCRIPTION'),
  (t, w, s) => { glt('h32_a', t, s + .02); pop('h32_t0', t, w('insider') - .3, .35, 30); pop('h32_t1', t, w('hacker') - .3, .35, 30); pop('h32_t2', t, w('comments') - .9, .35, 30); pop('h32_c', t, w('comments') - .5, .3, 20); pop('h32_cap', t, w('sources') - .2, .3, 10); });
