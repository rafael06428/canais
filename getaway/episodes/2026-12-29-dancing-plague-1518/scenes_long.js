// ===== Dancing Plague of Strasbourg (1518) · scenes, one per narration block (all drawn by code; records are RECONSTRUCTIONS, figures are generic)
const DQ = (id, x, y, txt, col = '#e6f1f6', fs = 44) => CHIPR(id, x, y, txt, col, fs);
const CROWD = (pre, n, x0, y0, dx, w, cols) => [...Array(n)].map((_, i) => ICO(pre + i, x0 + i * dx, y0 + (i % 2) * 30, I.dpd(w, pre + 'd' + i, cols[i % cols.length], false, i % 3 !== 1))).join('');
const DCOL = ['#16324a', '#3a2a5a', '#5a3a1c', '#1f4a3a', '#4a2030'];
const danceAll = (pre, n, t, amp = 1) => { for (let i = 0; i < n; i++) DPDANCE(pre + 'd' + i, t, i * 1.3, amp, 1.8 + (i % 3) * .3); };
// 0 cold open: dancers in the street, from frame 0
scene(DPSTREET() + CROWD('a0c', 5, 160, 560, 330, 150, DCOL) + CH('a0_h', 96, 110, '// Strasbourg · summer 1518') +
  TX('a0_t', 96, 190, 130, 'They ' + OR('cannot stop')) + BIGN('a0_n', 1150, 170, 'DANCERS (ONE CHRONICLE)', '#ff6b3d', 140, 660) + ST('a0_st', 980, 520, 'DANCED TO DEATH?', 84),
  (t, w, s) => { ONN(['a0c0', 'a0c1', 'a0c2', 'a0c3', 'a0c4', 'a0_t']); danceAll('a0c', 5, t); pop('a0_h', t, s + .05); pop('a0_n', t, w('four') - .5); cnt('a0_nn', t, w('four') - .3, .8, 0, 400); stp('a0_st', t, w('died') - .1, -5); });
// 1 the legend vs the papers
scene(CH('a1_h', 96, 110, '// The legend') + BIGN('a1_n', 96, 190, 'DEATHS PER DAY (THE LEGEND)', '#ff3b47', 170, 760) + TX('a1_t', 96, 520, 110, 'Hundreds ' + OR('dead?')) +
  ICO('a1_l', 1000, 230, I.ledger(800, 'a1l', [['JULY 1518', '#5a4a36'], ['DANCING ✓', '#2f7a4a'], ['MUSIC BAN ✓', '#2f7a4a'], ['SHRINE TRIPS ✓', '#2f7a4a'], ['DEATHS  ?', '#b3262f']])) + ST('a1_st', 1180, 780, 'SOMETHING MISSING', 70),
  (t, w, s) => { pop('a1_h', t, s + .05); pop('a1_n', t, s + .1); cnt('a1_nn', t, s + .2, .9, 0, 15); glt('a1_t', t, w('hundreds') - .2); pop('a1_l', t, w('historians') - .5, .4, 50);
    [0, 1, 2, 3, 4].forEach(i => SET('a1lr' + i, 'opacity', t > w('papers') - .3 + i * .35 ? 1 : 0)); stp('a1_st', t, w('missing') - .1, -4); });
// 2 the case file checklist
scene(CH('a2_h', 96, 110, '// Case file · Strasbourg 1518') + ICO('a2_s', 1480, 260, I.rshoe(360, 'a2s')) + ICO('a2_d', 1560, 520, I.dpdrum(220)) +
  [['A woman dances, no music', 'music'], ['The cure: hire a band', 'band'], ['A ban on drums', 'drums'], ['Red shoes at a shrine', 'red'], ['400 dancers... or 50?', 'fifty'], ['A death toll never written', 'toll']].map(([x], i) => ROW('a2_r' + i, x, 110, 190 + i * 128, i >= 4, 58)).join(''),
  (t, w, s) => { pop('a2_h', t, s + .05); ['music', 'band', 'drums', 'red', 'fifty', 'toll'].forEach((x, i) => tk('a2_r' + i, t, w(x) + .1, i >= 4)); pop('a2_s', t, w('red') - .3); pop('a2_d', t, w('drums') - .3); });
// 3 Strasbourg, 14 July 1518: free imperial city; a woman steps out
scene(SVG(`<rect width="1920" height="1080" fill="#071827"/>`) + ICO('a3_sk', 420, 470, I.skyline(1500, 'a3k')) + CH('a3_h', 96, 110, '// 14 July 1518') + TX('a3_t', 96, 190, 120, OR('Strasbourg')) +
  DQ('a3_k0', 96, 360, 'TODAY: FRANCE', '#7fd6ff', 52) + DQ('a3_k1', 96, 460, '1518: HOLY ROMAN EMPIRE', '#d6b25a', 52) + [['RICH', 0], ['CROWDED', 1], ['WALLED', 2], ['HUNGRY', 3]].map(([x, i]) => DQ('a3_w' + i, 96 + i * 260, 590, x, i === 3 ? '#ff3b47' : '#e6f1f6', 44)).join('') +
  ICO('a3_d', 1500, 120, I.dpd(150, 'a3d', '#4a2030')),
  (t, w, s) => { pop('a3_h', t, s + .05); glt('a3_t', t, s + .1); pop('a3_sk', t, s + .2, .6, 60); pop('a3_k0', t, w('france') - .3, .3, 20); pop('a3_k1', t, w('holy') - .3, .3, 20);
    ['rich', 'crowded', 'walled', 'hungry'].forEach((x, i) => pop('a3_w' + i, t, w(x) - .2, .3, 20)); pop('a3_d', t, w('woman') - .3); if (t > w('dance') - .2) DPDANCE('a3d', t, 0, p(t, w('dance') - .2, 1)); });
// 4 Frau Troffea: no music, husband begs, collapses, starts again
scene(DPSTREET() + ICO('a4_d', 300, 420, I.dpd(190, 'a4d', '#4a2030')) + ICO('a4_m', 760, 500, I.man(150, '#7fd6ff')) + LBL('a4_ml', 690, 840, 'HER HUSBAND') +
  CH('a4_h', 96, 110, '// 4 of 6 chronicle accounts name her') + TX('a4_t', 96, 180, 120, 'Frau ' + OR('Troffea')) + ROW('a4_r0', 'Music', 1180, 230, true, 64) + ROW('a4_r1', 'Festival', 1180, 360, true, 64) + ROW('a4_r2', 'Reason', 1180, 490, true, 64) +
  ST('a4_st', 1150, 680, 'NEXT MORNING: AGAIN', 64),
  (t, w, s) => { pop('a4_h', t, s + .05); glt('a4_t', t, w('troffea') - .5); pop('a4_d', t, s + .1); const down = t > w('collapses') && t < w('next'); if (!down) DPDANCE('a4d', t, 0, 1); else { $('a4d').style.transform = 'rotate(80deg) translate(120px,-40px)'; }
    tk('a4_r0', t, w('music'), true); tk('a4_r1', t, w('festival'), true); tk('a4_r2', t, w('reason'), true); pop('a4_m', t, w('husband') - .3); pop('a4_ml', t, w('husband')); osc('a4_m', t, w('begs'), 8, 2.4, 90); stp('a4_st', t, w('next') - .1, -4); });
// 5 4-6 days; sent to the shrine near Saverne; others start
scene(DPMAP('a5m') + CH('a5_h', 96, 110, '// Strasbourg → Saverne · about 30 miles') + LBL('a5_ls', DPM.str[0] + 30, DPM.str[1] - 70, 'STRASBOURG') + LBL('a5_lv', DPM.sav[0] - 120, DPM.sav[1] + 40, 'SAVERNE') +
  ICO('a5_sh', DPM.sav[0] - 150, DPM.sav[1] - 330, I.shrine(300, 'a5s')) + BIGN('a5_n', 1000, 650, 'DAYS DANCING (THE ACCOUNTS)', '#ff6b3d', 120, 520) + ICO('a5_w', 820, 330, I.wagon(260, 'a5w')) + ST('a5_st', 960, 160, 'OTHERS HAVE STARTED', 70),
  (t, w, s) => { pop('a5_h', t, s + .05); pop('a5_ls', t, s + .1); pop('a5_n', t, s + .15); $('a5_nn').textContent = t > w('four') - .1 ? '4–6' : '0'; drawP('a5mr', t, w('wagon') - .3, 2.2); pop('a5_w', t, w('wagon') - .3);
    const k = eo(p(t, w('wagon'), 2.2)); $('a5_w').style.transform = `translateX(${-k * 300}px)`; SET('a5ww0', 'transform', `rotate(${-k * 720} 100 170)`); SET('a5ww1', 'transform', `rotate(${-k * 720} 270 170)`);
    pop('a5_lv', t, w('saverne') - .2); pop('a5_sh', t, w('vitus') - .4); stp('a5_st', t, w('others') - .1, -4); });
// 6 30 in a week, 400 by August, or ~50 at once
scene(DPSTREET() + CROWD('a6c', 6, 120, 600, 290, 120, DCOL) + CH('a6_h', 96, 110, '// How many?') + BIGN('a6_n0', 96, 180, 'WITHIN A WEEK', '#7fd6ff', 120, 520) + BIGN('a6_n1', 680, 180, 'BY AUGUST · FAMILY CHRONICLE', '#ff6b3d', 120, 620) +
  BIGN('a6_n2', 1360, 180, 'AT ONCE · EARLIER COUNT', '#d6b25a', 120, 460) + ST('a6_st', 1200, 520, 'A CRISIS', 90),
  (t, w, s) => { pop('a6_h', t, s + .05); pop('a6_n0', t, s + .1); cnt('a6_n0n', t, w('thirty') - .3, .5, 0, 30); for (let i = 0; i < 6; i++) { const a = i < 2 ? s + .2 : i < 4 ? w('young') - .2 : w('strangers') - .2; pop('a6c' + i, t, a); if (t > a) DPDANCE('a6cd' + i, t, i, 1, 2); }
    pop('a6_n1', t, w('august') - .3); cnt('a6_n1n', t, w('four') - .3, .6, 0, 400); pop('a6_n2', t, w('earlier') - .3); cnt('a6_n2n', t, w('fifty') - .3, .5, 0, 50); stp('a6_st', t, w('crisis') - .1, -5); });
// 7 the doctors: natural disease, overheated blood -> more dancing
scene(CH('a7_h', 96, 110, '// The city\'s physicians') + ICO('a7_d', 110, 220, I.dpdoc(250)) + ROW('a7_r0', 'Demons', 520, 220, true, 64) + ROW('a7_r1', 'A curse', 520, 350, true, 64) +
  DQ('a7_k', 520, 500, 'NATURAL DISEASE: "OVERHEATED BLOOD"', '#ff6b3d', 50) + TX('a7_t', 520, 640, 140, 'Cure: ' + OR('more dancing')) + ICO('a7_sun', 1580, 140, I.dpsun(240)),
  (t, w, s) => { pop('a7_h', t, s + .05); pop('a7_d', t, s + .1); tk('a7_r0', t, w('demons'), true); tk('a7_r1', t, w('curse'), true); pop('a7_k', t, w('natural') - .3, .3, 20); pop('a7_sun', t, w('overheated') - .4); spin('a7_sun', t, w('overheated'), 30); glt('a7_t', t, w('more') - .2); });
// 8 the four humors
scene(CH('a8_h', 96, 110, '// Medicine in 1518 · the four humors') + [['BLOOD', '#d9343f'], ['PHLEGM', '#7fd6ff'], ['YELLOW BILE', '#ffd36b'], ['BLACK BILE', '#3a3a4a']].map(([x, c], i) =>
  P('a8_q' + i, 110 + i * 440, 200, 400, 330, `<div style="position:absolute;left:120px;top:40px;width:160px;height:160px;border-radius:50%;background:${c};border:6px solid #e6f1f6"></div><div class="anton" style="position:absolute;left:0;right:0;top:230px;text-align:center;font-size:${x.length > 7 ? 54 : 64}px">${x}</div>`)).join('') +
  DQ('a8_k', 110, 600, 'TOO MUCH HEAT IN THE BLOOD = FEVER, MADNESS', '#ff6b3d', 52) + TX('a8_t', 110, 760, 110, 'Burn it off: ' + OR('simply logic')),
  (t, w, s) => { pop('a8_h', t, s + .05); ['blood', 'phlegm', 'yellow', 'black'].forEach((x, i) => pop('a8_q' + i, t, w(x) - .3, .35, 30)); pop('a8_k', t, w('heat') - .3, .3, 20); glt('a8_t', t, w('burn') - .2); });
// 9 stages in the horse market and the grain market, guild halls, musicians
scene(SVG(`<rect width="1920" height="1080" fill="#071827"/><rect x="0" y="820" width="1920" height="260" fill="#1a2c3a"/>`) + CH('a9_h', 96, 110, '// A later chronicle says') + DQ('a9_k0', 96, 190, 'HORSE MARKET', '#d6b25a', 56) + DQ('a9_k1', 560, 190, 'GRAIN MARKET', '#d6b25a', 56) + DQ('a9_k2', 1020, 190, 'GUILD HALLS', '#7fd6ff', 56) +
  ICO('a9_s', 560, 640, I.stage(800, 'a9s')) + CROWD('a9c', 3, 680, 330, 220, 120, DCOL) + ICO('a9_dr', 110, 560, I.dpdrum(230)) + ICO('a9_fl', 1450, 640, I.flute(380)) + LBL('a9_ml', 110, 820, 'PAID MUSICIANS') + ST('a9_st', 1420, 330, 'DAY AND NIGHT', 64),
  (t, w, s) => { pop('a9_h', t, s + .05); pop('a9_k0', t, w('horse') - .3, .3, 20); pop('a9_k1', t, w('grain') - .3, .3, 20); pop('a9_s', t, w('stages') - .4, .4, 60); pop('a9_k2', t, w('guild') - .3, .3, 20);
    [0, 1, 2].forEach(i => { pop('a9c' + i, t, w('stages') + .2 + i * .2); DPDANCE('a9cd' + i, t, i, 1, 2.4); }); pop('a9_dr', t, w('drums') - .3); shake('a9_dr', t, w('drums'), 3, 6); pop('a9_fl', t, w('pipes') - .3); pop('a9_ml', t, w('musicians')); stp('a9_st', t, w('day') - .1, -4); });
// 10 strong people hold them up; more people join
scene(DPSTREET() + ICO('a10_d', 520, 420, I.dpd(180, 'a10d', '#4a2030')) + ICO('a10_h0', 330, 470, I.dpd(170, 'a10e', '#1f4a3a', false, false)) + ICO('a10_h1', 720, 470, I.dpd(170, 'a10f', '#1f4a3a', false, false)) +
  LBL('a10_l', 300, 900, 'HIRED: STRONG, HEALTHY DANCERS') + CH('a10_h', 96, 110, '// The plan: wear it out of them') + BIGN('a10_n', 1180, 200, 'DANCERS', '#ff3b47', 150, 600) + ST('a10_st', 1180, 560, 'MORE JOINED', 90),
  (t, w, s) => { pop('a10_h', t, s + .05); ONN(['a10_d']); DPDANCE('a10d', t, 0, 1.2); pop('a10_h0', t, w('strong') - .3); pop('a10_h1', t, w('healthy') - .3); DPDANCE('a10e', t, 1, .5); DPDANCE('a10f', t, 2, .5); pop('a10_l', t, w('hired'));
    pop('a10_n', t, w('instead') - .4); cnt('a10_nn', t, w('instead') - .2, 2.5, 30, 120); stp('a10_st', t, w('joined') - .1, -5); });
// 11 picture the scene: heat, blank faces, families pleading
scene(SVG(`<rect width="1920" height="1080" fill="#1a0f12"/>`) + ICO('a11_sun', 1600, 90, I.dpsun(260)) + CROWD('a11c', 4, 200, 520, 300, 140, DCOL) + CH('a11_h', 96, 110, '// July 1518 · picture it') +
  [['HEAT', 'heat'], ['SWEAT', 'sweat'], ['BLANK FACES', 'blank'], ['NO ANSWER', 'answer']].map(([x], i) => DQ('a11_k' + i, 96 + i * 360, 200, x, i === 3 ? '#ff3b47' : '#ffd36b', 50)).join('') + QUOTEP('a11_q', 1000, 820, 860, 180, 'THE FAMILIES', 54),
  (t, w, s) => { pop('a11_h', t, s + .05); pop('a11_sun', t, s + .1); spin('a11_sun', t, s, 10); ONN(['a11c0', 'a11c1', 'a11c2', 'a11c3']); danceAll('a11c', 4, t, .8); ['heat', 'sweat', 'blank', 'answer'].forEach((x, i) => pop('a11_k' + i, t, w(x) - .3, .3, 20));
    pop('a11_q', t, w('families') - .3); ty('a11_qt', t, w('begging') - .2, w('anything') + .2, '"DO SOMETHING. ANYTHING."'); });
// 12 the council changes its mind; Brant's order; ban until September
scene(CH('a12_h', 96, 110, '// The council changes its mind') + ICO('a12_s', 1080, 760, I.stage(700, 'a12s')) + ST('a12_x', 1250, 780, 'TORN DOWN', 80) +
  DOC('a12_d', 96, 200, 900, 640, 'PUBLIC ORDER · 1518', 'RECONSTRUCTION', [['ISSUED BY:', 'a12_f0', 2], ['DANCING:', 'a12_f1', 4], ['MUSIC:', 'a12_f2', 6], ['UNTIL:', 'a12_f3', 6]]) + ICO('a12_b', 1180, 200, I.book(300, 'SHIP OF', 'FOOLS', '#3a2a5a')) + LBL('a12_bl', 1100, 620, 'BRANT WROTE THE SHIP OF FOOLS'),
  (t, w, s) => { pop('a12_h', t, s + .05); pop('a12_s', t, s + .1); stp('a12_x', t, w('stages') + .2, -6); $('a12_s').style.opacity = 1 - .7 * p(t, w('stages') + .3, .5); pop('a12_d', t, w('order') - .4);
    ty('a12_f0', t, w('sebastian') - .1, w('brant') + .4, 'SEBASTIAN BRANT'); pop('a12_b', t, w('ship') - .5); pop('a12_bl', t, w('fools')); ty('a12_f1', t, w('dancing') - .1, w('dancing') + .4, 'BANNED'); ty('a12_f2', t, w('music') - .1, w('music') + .4, 'BANNED'); ty('a12_f3', t, w('september') - .3, w('september') + .3, 'SEPTEMBER'); });
// 13 the exception: stringed instruments only; no drums, no tambourines
scene(CH('a13_h', 96, 110, '// One exception') + ICO('a13_f', 140, 200, I.fiddle(240)) + DQ('a13_k0', 440, 260, '✓ WEDDINGS', '#2fbf71', 56) + DQ('a13_k1', 440, 380, "✓ A NEW PRIEST'S FIRST MASS", '#2fbf71', 56) +
  ICO('a13_d', 1100, 520, I.dpdrum(260)) + ICO('a13_t', 1450, 540, I.tamb(240)) + ST('a13_x0', 1110, 620, 'NO', 110) + ST('a13_x1', 1470, 620, 'NO', 110) + TX('a13_tt', 110, 820, 110, 'The ' + OR('beat') + ' was dangerous'),
  (t, w, s) => { pop('a13_h', t, s + .05); pop('a13_f', t, w('stringed') - .4); pop('a13_k0', t, w('weddings') - .3, .3, 20); pop('a13_k1', t, w('mass') - .5, .3, 20); pop('a13_d', t, w('drums') - .4); stp('a13_x0', t, w('drums') + .1, -8);
    pop('a13_t', t, w('tambourines') - .4); stp('a13_x1', t, w('tambourines') + .2, 6); glt('a13_tt', t, w('beat') - .3); });
// 14 Saint Vitus: a saint who could punish with dance
scene(SVG(`<rect width="1920" height="1080" fill="#0a1424"/>`) + CH('a14_h', 96, 110, '// What people in the region believed') + ICO('a14_s', 1340, 180, I.saint(300, 'a14s')) +
  ROW('a14_r', 'Overheated blood', 110, 220, true, 64) + TX('a14_t', 110, 360, 130, 'A ' + OR('saint')) + DQ('a14_k', 110, 540, 'ST. VITUS · 4TH-CENTURY MARTYR', '#ffd36b', 52) + QUOTEP('a14_q', 110, 660, 1100, 260, 'THE BELIEF', 58),
  (t, w, s) => { pop('a14_h', t, s + .05); tk('a14_r', t, w('overheated') + .1, true); glt('a14_t', t, w('saint') - .3); pop('a14_s', t, w('saint') - .2, .5, 60); pop('a14_k', t, w('martyr') - .4, .3, 20);
    SET('a14sh', 'opacity', (.6 + .4 * Math.sin(t * 3)).toFixed(2)); pop('a14_q', t, w('if') - .3); ty('a14_qt', t, w('if') - .1, w('lift') + .2, 'IF VITUS SENT THE CURSE, ONLY VITUS COULD LIFT IT.'); });
// 15 the wagons roll to Saverne; the city pays
scene(DPMAP('a15m') + CH('a15_h', 96, 110, '// About 3 days · to the shrine above Saverne') + ICO('a15_sh', DPM.sav[0] - 150, DPM.sav[1] - 330, I.shrine(300, 'a15s')) + LBL('a15_lv', DPM.sav[0] - 120, DPM.sav[1] + 40, 'SAVERNE') + LBL('a15_ls', DPM.str[0] + 30, DPM.str[1] - 70, 'STRASBOURG') +
  [0, 1, 2].map(i => ICO('a15_w' + i, 1180, 560 + i * 120, I.wagon(220, 'a15w' + i))).join('') + DQ('a15_k', 960, 900, 'THE CITY PAYS THE COSTS', '#ffd36b', 50),
  (t, w, s) => { pop('a15_h', t, s + .05); pop('a15_sh', t, s + .1); pop('a15_lv', t, s + .1); pop('a15_ls', t, s + .2); drawP('a15mr', t, s + .3, 2); pop('a15_k', t, w('pays') - .3, .3, 20);
    [0, 1, 2].forEach(i => { const a = w('wagon') - .2 + i * .6; pop('a15_w' + i, t, a); const k = Math.max(0, t - a); $('a15_w' + i).style.transform += ` translateX(${-k * 90}px)`; SET('a15w' + i + 'w0', 'transform', `rotate(${-k * 200} 100 170)`); SET('a15w' + i + 'w1', 'transform', `rotate(${-k * 200} 270 170)`); }); });
// 16 at the shrine: crosses, red shoes, holy oil, holy water
scene(SVG(`<rect width="1920" height="1080" fill="#0a1424"/>`) + CH('a16_h', 96, 110, '// At the shrine · as the chronicles describe it') + ICO('a16_s', 110, 220, I.saint(220, 'a16s')) + ICO('a16_c', 420, 300, I.dpcross(150)) +
  ICO('a16_r', 760, 380, I.rshoe(700, 'a16r')) + ICO('a16_o', 1580, 160, I.oil(200)) + DQ('a16_k0', 760, 200, 'RED SHOES', '#ff3b47', 70) + DQ('a16_k1', 760, 820, 'CROSSES IN HOLY OIL · TOP AND SOLE', '#ffd36b', 46) + LBL('a16_l', 110, 700, 'SMALL CROSSES IN THEIR HANDS'),
  (t, w, s) => { pop('a16_h', t, s + .05); pop('a16_s', t, s + .1); pop('a16_c', t, w('crosses') - .3); pop('a16_l', t, w('hands') - .2); pop('a16_r', t, w('red') - .4, .4, 60); pop('a16_k0', t, w('red') - .2, .3, 20);
    $('a16rx').style.opacity = p(t, w('oil') - .3, .4); pop('a16_o', t, w('oil') - .5); pop('a16_k1', t, w('sole') - .3, .3, 20); SET('a16rg', 'opacity', (.12 + .12 * Math.sin(t * 4)).toFixed(2)); });
// 17 it stops: by September, calm
scene(DPSTREET() + ICO('a17_d', 760, 420, I.dpd(200, 'a17d', '#4a2030', true)) + CH('a17_h', 96, 110, '// September 1518') + TX('a17_t', 96, 190, 140, 'It ' + OR('stops')) + ICO('a17_cal', 1380, 200, I.cal(340, 'SEPT', '1518', '#7fd6ff')) +
  ST('a17_st', 1240, 700, 'NOBODY KNOWS WHY', 70),
  (t, w, s) => { pop('a17_h', t, s + .05); ONN(['a17_d']); DPDANCE('a17d', t, 0, Math.max(0, 1 - p(t, s, w('stops') - s + .6))); glt('a17_t', t, w('stops') - .3); pop('a17_cal', t, w('september') - .4); stp('a17_st', t, w('nobody') - .1, -4); });
// 18 the context: hunger, bread prices, disease
scene(CH('a18_h', 96, 110, '// What Strasbourg had just lived through') + ICO('a18_br', 120, 230, I.bread(260)) + P('a18_g', 120, 420, 760, 440, `<div class="lbl26" style="position:absolute;left:30px;top:20px">BREAD PRICE (ILLUSTRATIVE, NOT DATA)</div>` + [0, 1, 2, 3].map(i => `<div class="abs" id="a18_b${i}" style="left:${70 + i * 170}px;bottom:40px;width:110px;height:${80 + i * 80}px;background:${i === 3 ? '#ff3b47' : '#ff6b3d'};transform-origin:50% 100%"></div>`).join('')) +
  ROW('a18_r', 'Bad harvests, for years', 960, 230, false, 58) + [['SMALLPOX', 'smallpox'], ['LEPROSY', 'leprosy'], ['SYPHILIS (NEW)', 'syphilis']].map(([x], i) => DQ('a18_k' + i, 960, 420 + i * 130, x, '#ff3b47', 60)).join(''),
  (t, w, s) => { pop('a18_h', t, s + .05); pop('a18_br', t, w('bread') - .4); pop('a18_g', t, w('harvests') - .3); [0, 1, 2, 3].forEach(i => { $('a18_b' + i).style.transform = `scaleY(${eo(p(t, w('harvests') + i * .3, .5))})`; }); tk('a18_r', t, w('harvests'));
    ['smallpox', 'leprosy', 'syphilis'].forEach((x, i) => pop('a18_k' + i, t, w(x) - .3, .3, 20)); });
// 19 not the first time: 1374 along the Rhine
scene(DPMAP('a19m') + CH('a19_h', 96, 110, '// Not the first time') + BIGN('a19_n', 140, 170, 'A WAVE OF DANCING ALONG THE RHINE', '#7fd6ff', 140, 820) +
  [[1300, 300], [1250, 700], [1380, 850], [1100, 360], [1000, 780]].map(([x, y], i) => `<div class="abs" id="a19_p${i}" style="left:${x - 30}px;top:${y - 30}px;width:60px;height:60px;border-radius:50%;border:8px solid #ff6b3d"></div>`).join('') +
  DQ('a19_k', 140, 520, 'HISTORIAN JOHN WALLER: SAME CORNER OF EUROPE', '#ffd36b', 42) + LBL('a19_ls', DPM.str[0] + 30, DPM.str[1] - 70, 'STRASBOURG'),
  (t, w, s) => { pop('a19_h', t, s + .05); pop('a19_n', t, s + .1); $('a19_nn').textContent = t > w('thirteen') - .2 ? '1374' : '----'; [0, 1, 2, 3, 4].forEach(i => pop('a19_p' + i, t, w('towns') - .4 + i * .25, .3, 10)); pop('a19_k', t, w('waller') - .3, .3, 20); pop('a19_ls', t, w('corner') - .3); });
// 20 earlier outbreaks: visions, priests, a punishment
scene(SVG(`<rect width="1920" height="1080" fill="#0a1424"/>`) + CROWD('a20c', 4, 120, 560, 260, 130, DCOL) + CH('a20_h', 96, 110, '// What the chroniclers described') +
  DQ('a20_k0', 1150, 200, 'DAYS OF DANCING', '#e6f1f6', 56) + DQ('a20_k1', 1150, 320, 'TERRIBLE VISIONS', '#ff3b47', 56) + DQ('a20_k2', 1150, 440, 'BEGGING PRIESTS', '#ffd36b', 56) + ROW('a20_r', 'A party', 1150, 600, true, 64) + ST('a20_st', 1120, 780, 'A PUNISHMENT', 84),
  (t, w, s) => { pop('a20_h', t, s + .05); ONN(['a20c0', 'a20c1', 'a20c2', 'a20c3']); danceAll('a20c', 4, t, .9); pop('a20_k0', t, w('days') - .3, .3, 20); pop('a20_k1', t, w('visions') - .4, .3, 20); pop('a20_k2', t, w('priests') - .3, .3, 20);
    tk('a20_r', t, w('party'), true); stp('a20_st', t, w('punishment') - .1, -4); });
// 21 the ergot theory and why it fails
scene(CH('a21_h', 96, 110, '// Theory 1 · ergot') + ICO('a21_ry', 130, 220, I.rye(220, 'a21r')) + LBL('a21_l', 110, 780, 'MOLD ON DAMP RYE') + DQ('a21_k', 560, 210, 'PROPOSED IN THE 1950s', '#7fd6ff', 50) +
  ROW('a21_r0', 'Spasms, hallucinations', 560, 330, false, 58) + ROW('a21_r1', 'Chokes blood to hands and feet', 560, 460, true, 58) + TX('a21_t0', 560, 620, 110, 'Poisoned: ' + OR('convulse')) + TX('a21_t1', 560, 760, 110, 'Not: ' + OR('dance for days')) + ST('a21_st', 1360, 340, 'DOESN\'T FIT', 84),
  (t, w, s) => { pop('a21_h', t, s + .05); pop('a21_ry', t, s + .1); pop('a21_l', t, w('rye') - .2); [0, 1, 2].forEach(i => SET('a21re' + i, 'opacity', p(t, w('mold') - .2 + i * .2, .3))); pop('a21_k', t, w('swedish') - .3, .3, 20); tk('a21_r0', t, w('spasms')); tk('a21_r1', t, w('chokes'), true);
    glt('a21_t0', t, w('convulse') - .3); glt('a21_t1', t, w('do') - .2); stp('a21_st', t, w('days') + .1, -5); });
// 22 Waller: mass psychogenic illness
scene(CH('a22_h', 96, 110, '// Theory 2 · historian John Waller') + TX('a22_t', 96, 190, 104, 'Mass ' + OR('psychogenic') + ' illness') +
  [['STRESS', 'stress'], ['BELIEF IN A CURSE', 'believed'], ['TRANCE', 'trance'], ['SPREAD', 'spread']].map(([x], i) => TILE('a22_t' + i, 96 + i * 450, 380, 410, 260, `<div class="anton" style="font-size:${x.length > 8 ? 48 : 70}px;color:${i === 3 ? '#ff6b3d' : '#7fd6ff'};line-height:1.05;text-align:center">${x}</div>`, 'Step ' + (i + 1))).join('') +
  [0, 1, 2].map(i => `<div class="abs anton" id="a22_a${i}" style="left:${484 + i * 450}px;top:470px;font-size:80px;color:#9dbccd">→</div>`).join('') + ST('a22_st', 600, 760, 'STILL A THEORY', 84),
  (t, w, s) => { pop('a22_h', t, s + .05); glt('a22_t', t, s + .1); ['stress', 'believed', 'trance', 'spread'].forEach((x, i) => { pop('a22_t' + i, t, w(x) - .4, .35, 30); if (i) pop('a22_a' + (i - 1), t, w(x) - .5, .2, 0); }); stp('a22_st', t, w('still') - .1, -4); });
// 23 Paracelsus: she did it to embarrass her husband
scene(CH('a23_h', 96, 110, '// Years later · the physician Paracelsus') + ICO('a23_d', 120, 220, I.dpdoc(240, '#1f4a3a')) + ICO('a23_q', 420, 560, I.quill(220)) + QUOTEP('a23_p', 640, 200, 1180, 360, 'HIS CLAIM, AS REPORTED', 62) +
  ICO('a23_w', 760, 620, I.dpd(140, 'a23w', '#4a2030')) + ICO('a23_m', 1060, 680, I.man(120, '#7fd6ff')) + ST('a23_st', 1300, 700, 'NO AGREEMENT', 76),
  (t, w, s) => { pop('a23_h', t, s + .05); pop('a23_d', t, s + .1); pop('a23_q', t, w('wrote') - .3); pop('a23_p', t, w('claimed') - .4); ty('a23_pt', t, w('claimed') - .1, w('husband') + .3, 'SHE STARTED DANCING TO ANNOY AND EMBARRASS HER HUSBAND.');
    pop('a23_w', t, w('annoy') - .3); DPDANCE('a23w', t, 0, 1); pop('a23_m', t, w('husband') - .3); osc('a23_m', t, w('husband'), 6, 3, 90); stp('a23_st', t, w('agree') - .1, -4); });
// 24 the dead: the legend's numbers
scene(SVG(`<rect width="1920" height="1080" fill="#14080b"/>`) + CH('a24_h', 96, 110, '// The part everyone remembers') + BIGN('a24_n', 96, 190, 'DEATHS A DAY · POPULAR RETELLINGS', '#ff3b47', 170, 860) +
  [['STROKES', 'strokes'], ['HEART ATTACKS', 'heart'], ['EXHAUSTION', 'exhaustion']].map(([x], i) => DQ('a24_k' + i, 1060, 220 + i * 130, x, '#e6f1f6', 56)).join('') + TX('a24_t', 96, 640, 120, 'Into the ' + OR('hundreds?')),
  (t, w, s) => { pop('a24_h', t, s + .05); pop('a24_n', t, w('dead') - .4); cnt('a24_nn', t, w('fifteen') - .3, .6, 0, 15); ['strokes', 'heart', 'exhaustion'].forEach((x, i) => pop('a24_k' + i, t, w(x) - .3, .3, 20)); glt('a24_t', t, w('hundreds') - .4); });
// 25 the archives: the records survive
scene(CH('a25_h', 96, 110, '// The archives') + ICO('a25_l', 100, 190, I.ledger(900, 'a25l', [['COUNCIL MEETINGS', '#5a4a36'], ['ORDERS', '#5a4a36'], ['MUSIC BAN', '#5a4a36'], ['SHRINE TRIP BILLS', '#5a4a36']])) +
  TX('a25_t', 1100, 220, 110, 'They ' + OR('survive')) + LBL('a25_lb', 1100, 400, 'TRANSCRIBED LINE BY LINE') + ICO('a25_q', 1300, 520, I.quill(260)),
  (t, w, s) => { pop('a25_h', t, s + .05); pop('a25_l', t, s + .1); ['meetings', 'orders', 'ban', 'bills'].forEach((x, i) => SET('a25lr' + i, 'opacity', t > w(x) - .2 ? 1 : 0)); glt('a25_t', t, w('survive') - .3); pop('a25_lb', t, w('transcribed') - .3); pop('a25_q', t, w('line') - .3); });
// 26 not a single death
scene(CH('a26_h', 96, 110, '// The 1518 records') + ROW('a26_r0', 'The dancing', 110, 200, false, 64) + ROW('a26_r1', 'The cure', 110, 330, false, 64) + ROW('a26_r2', 'The ban', 110, 460, false, 64) + ROW('a26_r3', 'The pilgrimage', 110, 590, false, 64) +
  BIGN('a26_n', 1100, 200, 'DEATHS MENTIONED', '#ff3b47', 220, 700) + DQ('a26_k', 1100, 600, "BRANT'S ACCOUNT: NO DEATHS EITHER", '#ffd36b', 44) + TX('a26_t', 110, 780, 100, 'The deaths: ' + OR('written later')),
  (t, w, s) => { pop('a26_h', t, s + .05); tk('a26_r0', t, w('dancing')); tk('a26_r1', t, w('cure')); tk('a26_r2', t, w('ban')); tk('a26_r3', t, w('pilgrimage')); pop('a26_n', t, w('single') - .5); $('a26_nn').textContent = t > w('death') ? '0' : '?';
    if (t > w('death')) shake('a26_n', t, w('death'), .5, 14); pop('a26_k', t, w('neither') - .2, .3, 20); glt('a26_t', t, w('later') - .3); });
// 27 not proof nobody died; but the number isn't there
scene(SVG(`<rect width="1920" height="1080" fill="#1a0f12"/>`) + ICO('a27_sun', 1600, 100, I.dpsun(220)) + CH('a27_h', 96, 110, '// To be fair') + ROW('a27_r0', 'Proof nobody died', 110, 200, true, 64) +
  DQ('a27_k', 110, 340, 'DAYS OF DANCING IN HEAT = DANGEROUS', '#ffd36b', 52) + P("a27_p", 110, 500, 1300, 300, `<div class="lbl26" style="position:absolute;left:36px;top:24px">"15 A DAY"</div><div class="abs anton" style="left:36px;top:80px;font-size:100px;color:#ff3b47;white-space:nowrap">NOT IN THE 1518 RECORDS</div>`),
  (t, w, s) => { pop('a27_h', t, s + .05); pop('a27_sun', t, s + .1); spin('a27_sun', t, s, 12); tk('a27_r0', t, w('prove') + .1, true); pop('a27_k', t, w('dangerous') - .4, .3, 20); pop('a27_p', t, w('famous') - .2); });
// 28 even the woman may be invented
scene(DPSTREET() + ICO('a28_d', 220, 420, I.dpd(200, 'a28d', '#4a2030')) + CH('a28_h', 96, 110, '// Frau Troffea?') + BIGN('a28_n', 760, 190, 'OF 6 CHRONICLE ACCOUNTS DON\'T NAME HER', '#ffd36b', 150, 1060) +
  QUOTEP('a28_q', 760, 520, 1060, 260, 'AT LEAST ONE HISTORIAN OF THE REGION', 60) + ST('a28_st', 900, 840, 'A BETTER STORY?', 76),
  (t, w, s) => { pop('a28_h', t, s + .05); ONN(['a28_d']); DPDANCE('a28d', t, 0, 1); $('a28_d').style.opacity = 1 - .75 * p(t, w('existed') - .3, 1); pop('a28_n', t, w('two') - .4); cnt('a28_nn', t, w('two') - .2, .3, 0, 2);
    pop('a28_q', t, w('historian') - .3); ty('a28_qt', t, w('doubts') - .2, w('existed') + .3, 'DOUBTS SHE EVER EXISTED.'); stp('a28_st', t, w('better') - .1, -4); });
// 29 where the case stands
scene(CH('a29_h', 96, 110, '// Where the case stands') + ROW('a29_r0', 'The dancing happened', 110, 200, false, 60) + ROW('a29_r1', 'Musicians, then a drum ban, then a saint', 110, 330, false, 60) + ROW('a29_r2', 'Why it started: unknown', 110, 460, true, 60) +
  ROW('a29_r3', 'Deaths written down at the time', 110, 590, true, 60) + ICO('a29_s', 1480, 640, I.rshoe(380, 'a29s')),
  (t, w, s) => { pop('a29_h', t, s + .05); tk('a29_r0', t, w('happened')); tk('a29_r1', t, w('saint')); tk('a29_r2', t, w('sure'), true); tk('a29_r3', t, w('wrote'), true); pop('a29_s', t, w('famous') - .3); });
// 30 the twist
scene(SVG(`<rect width="1920" height="1080" fill="#06131f"/>`) + CROWD('a30c', 5, 160, 640, 330, 110, DCOL) + TX('a30_a', 140, 180, 120, 'Famous because they') + TX('a30_b', 140, 320, 150, OR('danced to death.')) +
  TX('a30_c', 140, 520, 96, 'The records only say: ' + OR('they danced.'), 'color:#7fd6ff'),
  (t, w, s) => { ONN(['a30c0', 'a30c1', 'a30c2', 'a30c3', 'a30c4']); danceAll('a30c', 5, t, .7); glt('a30_a', t, s + .05); glt('a30_b', t, w('death') - .5); glt('a30_c', t, w('records') - .3); });
// 31 CTA
scene(CH('a31_h', 96, 110, '// Your verdict') + [['POISON', 'poison', '#7fd6ff'], ['FEAR', 'fear', '#ff6b3d'], ['SOMETHING ELSE', 'something', '#ffd36b']].map(([x, k, c], i) => TILE('a31_t' + i, 96 + i * 600, 220, 560, 360, `<div class="anton" style="font-size:${x.length > 8 ? 70 : 110}px;color:${c};line-height:1">${x}</div>`, '?')).join('') +
  TX('a31_t', 96, 680, 100, 'Tell me in the ' + OR('comments')) + LBL('a31_s', 96, 860, 'SOURCES IN THE DESCRIPTION'),
  (t, w, s) => { pop('a31_h', t, s + .05); ['poison', 'fear', 'something'].forEach((x, i) => pop('a31_t' + i, t, w(x) - .3, .35, 30)); glt('a31_t', t, w('comments') - .4); pop('a31_s', t, w('sources') - .2); });
